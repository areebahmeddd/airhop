// The wallet's error type and the pure rules that read a failure: what the
// mint said, whether it said anything, and what a transaction row stores.
// Callers outside wallet-service import WalletError through it, which
// re-exports this class: suites that replace that module replace the class
// too, and `instanceof` must see the one they throw.

import {
  HttpResponseError,
  isMintOperationError,
  NetworkError,
  StaleKeysetError,
  UnknownKeysetError,
} from "@cashu/cashu-ts";
import { t, type CatalogKey, type TranslationVars } from "@i18n";
import {
  translateStored,
  txFailure,
  txFailureVerbatim,
  type TxFailure,
} from "@utils/message-text";

export type WalletErrorCode =
  // The encrypted proof store could not be opened (Keychain/Keystore refused).
  | "locked"
  // The mint could not be reached. The offline path may still be available.
  | "offline"
  // Tor is on and this platform would send the mint request in the clear.
  | "tor-blocked"
  // Not enough spendable balance at any single mint for this amount.
  | "insufficient"
  // The exact amount cannot be made from the proofs held, offline.
  | "inexact"
  // No mint is configured, or the named mint is unknown.
  | "no-mint"
  // An incoming payment named a mint this wallet does not hold. A refusal, not
  // a failure: retrying cannot fix it.
  | "untrusted-mint"
  // The mint does not support a NUT this operation needs.
  | "unsupported"
  // The mint accepted the request and rejected it on its own terms.
  | "mint-error"
  // The token string did not decode.
  | "invalid-token"
  // What was pasted to pay is not a Lightning invoice.
  | "invalid-invoice"
  // The token is not what it claims: a DLEQ witness that fails, a unit its
  // coins do not have, coins locked to someone else. Do not credit it.
  | "forged-token"
  // The mint says these proofs are already spent.
  | "already-spent"
  // A melt is PAID but its NUT-08 change is not unblinded yet. Not a failure:
  // `reconcile` recovers the unused reserve. Neither "refused" nor "success"
  // would be true, hence its own code.
  | "change-pending";

// Airhop's words for a failure, kept as a key because a transaction row that
// stores them outlives the language they were written in. A plain string is a
// mint's or the platform's own text, stored as it came.
interface FailureCopy {
  key: CatalogKey;
  vars?: TranslationVars;
}

export class WalletError extends Error {
  readonly code: WalletErrorCode;
  readonly detail?: string;
  // The mint may have acted and never said. The money is committed until
  // `reconcile` finds out, so a caller must not pay again another way.
  readonly inDoubt: boolean;
  readonly copy?: FailureCopy;
  // The mint's NUT-00 error code, when it sent one.
  readonly mintCode?: number;

  constructor(
    code: WalletErrorCode,
    message: string | FailureCopy,
    detail?: string,
    opts: { inDoubt?: boolean; mintCode?: number } = {},
  ) {
    super(
      typeof message === "string"
        ? message
        : translateStored(message.key, message.vars),
    );
    this.name = "WalletError";
    this.code = code;
    this.detail = detail;
    this.inDoubt = opts.inDoubt === true;
    this.mintCode = opts.mintCode;
    if (typeof message !== "string") this.copy = message;
  }
}

// What a transaction row stores for this failure.
export function failureOf(err: WalletError): TxFailure {
  return err.copy === undefined
    ? txFailureVerbatim(err.message)
    : txFailure(err.copy.key, err.copy.vars);
}

// Whether the mint itself answered with a NUT error, the only failure that
// says what the mint did with the request. A 5xx, a 429, a proxy's error page
// or a dropped connection says nothing: the mint may have acted and the answer
// been lost on the way, so a recovery step meeting one leaves its stored
// outputs for the next pass. cashu-ts wraps a 12xxx answer in
// `StaleKeysetError`, with the mint's answer as `cause`.
export function isMintRefusal(err: unknown): boolean {
  return isMintOperationError(
    err instanceof StaleKeysetError ? err.cause : err,
  );
}

// Whether a failure after a swap or melt was sent proves the mint did nothing.
// Only a mint refusal does, and not "already spent" (see `isAlreadySpentError`)
// or "pending" (see `isPendingRefusal`). Anything else, including an error
// raised here after the mint's answer arrived, leaves open that the mint
// signed outputs only the stored preview can recover.
export function isDefiniteRefusal(err: unknown): boolean {
  if (!isMintRefusal(err) || isPendingRefusal(err)) return false;
  return !isAlreadySpentError(asWalletError(err, "mint-error"));
}

// The NUT error codes the wallet branches on (the registry in cashu/nuts
// error_codes.md, which cashu-ts v5 exports as `MintErrorCode`).
const NUT_PROOFS_ALREADY_SPENT = 11001;
const NUT_PROOFS_PENDING = 11002;
const NUT_OUTPUTS_ALREADY_SIGNED = 11003;
const NUT_OUTPUTS_PENDING = 11004;
const NUT_QUOTE_PENDING = 20005;
const NUT_PENDING_CODES = new Set([
  NUT_PROOFS_PENDING,
  NUT_OUTPUTS_PENDING,
  NUT_QUOTE_PENDING,
]);

// The inputs, outputs or quote are tied up in an operation the mint has not
// finished, possibly our own: cashu-ts's NUT-19 retry of a request a gateway
// timed out meets exactly this while the first attempt is still paying. Mints
// that send a generic code say it in words.
export function isPendingRefusal(err: unknown): boolean {
  if (!isMintOperationError(err)) return false;
  return NUT_PENDING_CODES.has(err.code) || /pending/i.test(err.message);
}

// 11003: an output reuses a counter this phrase has already had signed (a
// restore that missed a keyset or unit, the phrase in use on another phone).
// Nothing moved, and the inputs are good. The cure is to catch the counters up
// and try again, never to refuse the coins or settle a nutzap.
export function isReusedCounter(err: unknown): boolean {
  return (
    asWalletError(err, "mint-error").mintCode === NUT_OUTPUTS_ALREADY_SIGNED
  );
}

// The other way a mint without NUT-09 says so: a plain 404 from the endpoint.
// Any other failure of a restore is not that answer, and is retried.
export function isRestoreMissing(err: unknown): boolean {
  return (
    err instanceof HttpResponseError &&
    !isMintOperationError(err) &&
    err.status === 404
  );
}

// cashu-ts retries lost requests on NUT-19 mints, so "already spent" may be our
// own earlier attempt succeeding. It means "the mint has taken these inputs",
// never "the operation failed", so callers must ask the mint which.
//
// By code where sent: 11003 (outputs already signed) also says "already" but
// means a reused counter, and reading it as spent drops inputs the mint never
// took. The text is the fallback for mints that send no code.
export function isAlreadySpentError(err: WalletError): boolean {
  if (err.mintCode === NUT_PROOFS_ALREADY_SPENT) return true;
  if (err.mintCode === NUT_OUTPUTS_ALREADY_SIGNED) return false;
  const text = err.detail ?? err.message;
  if (/already signed|signed before|blinded/i.test(text)) return false;
  return /spent|already|TOKEN_ALREADY/i.test(text);
}

// Whether a failure is the radio rather than the mint, read from the whole
// cause chain. An operation meeting an unseen keyset id refreshes first, and a
// failed refresh surfaces as `UnknownKeysetError: ... mint refresh failed` with
// the transport error as `cause`, and the top line never says network. The
// receive path branches on this, and misreading a dead zone as a mint refusal
// refuses a good token that should have been stored offline.
function isNetworkFailure(err: unknown): boolean {
  // Bounded so a cycle in `cause` cannot hang the error path.
  let current: unknown = err;
  for (let depth = 0; current != null && depth < 8; depth += 1) {
    // The mint answered, so its wording ("payment timeout") says nothing about
    // the transport.
    if (isMintOperationError(current)) return false;
    // cashu-ts wraps every transport failure in it: a refused connection, a
    // dropped socket, its own request timeout.
    if (current instanceof NetworkError) return true;
    // Several keysets' keys failing to load arrive as one error per keyset.
    if (Array.isArray(current)) return current.some(isNetworkFailure);
    current = current instanceof Error ? current.cause : undefined;
  }
  return false;
}

// Whether a failure before any swap left says nothing about the coins: the
// radio, a rate limit or a server error (an HTTP failure that is not a NUT
// error), or a keyset the mint was never successfully asked about. Coins are
// refused for good only on a NUT error or a local check the mint's own keys
// disprove. After anything else they wait for the next try.
export function isMintSilent(err: unknown): boolean {
  let current: unknown = err;
  // Bounded so a cycle in `cause` cannot hang the error path.
  for (let depth = 0; current != null && depth < 8; depth += 1) {
    if (isMintOperationError(current)) return false;
    if (current instanceof WalletError) {
      return current.code === "offline" || current.code === "tor-blocked";
    }
    if (current instanceof HttpResponseError) return true;
    if (current instanceof UnknownKeysetError && !current.refreshed) {
      return true;
    }
    const cause = current instanceof Error ? current.cause : undefined;
    // Several keysets' keys failing to load arrive as one error per keyset.
    if (Array.isArray(cause)) return cause.some(isMintSilent);
    current = cause;
  }
  return isNetworkFailure(err);
}

export function asWalletError(
  err: unknown,
  fallback: WalletErrorCode,
): WalletError {
  if (err instanceof WalletError) return err;
  // The mint's 12xxx answer, wrapped in cashu-ts's instruction to its caller.
  // The copy stays clear of the words `isAlreadySpentError` looks for.
  if (err instanceof StaleKeysetError) {
    return new WalletError(
      "mint-error",
      { key: "wallet.svc.keyset_rotated" },
      t("wallet.svc.keyset_rotated_body"),
    );
  }
  if (isMintOperationError(err)) {
    // No detail: `String(err)` is the same text again behind a class name.
    return new WalletError("mint-error", err.message, undefined, {
      mintCode: err.code,
    });
  }
  const message = err instanceof Error ? err.message : String(err);
  // The platform's own text ("Network request failed") would follow ours in
  // whatever language the OS speaks, adding nothing.
  if (isNetworkFailure(err)) {
    return new WalletError("offline", { key: "wallet.svc.mint_unreachable" });
  }
  // A server error, a rate limit or a proxy's page in the mint's place. The
  // body can be a whole HTML page, so it is not shown. The status says enough.
  if (
    err instanceof HttpResponseError &&
    (err.status >= 500 || err.status === 429)
  ) {
    return new WalletError(fallback, {
      key: "wallet.svc.mint_http_error",
      vars: { status: err.status },
    });
  }
  return new WalletError(fallback, message);
}
