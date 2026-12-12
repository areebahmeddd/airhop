// Wallet service: the single place that talks to Cashu mints, so the rules that
// protect real money live here rather than in each screen. A screen that
// open-codes "pick proofs, serialize, delete them" loses the value on any crash
// between the delete and the delivery.
//
// Guarantees:
//  1. Proofs are never deleted to send. They are reserved against a transaction
//     id and dropped only once delivery is confirmed (`reclaimSend` recovers).
//  2. Nothing counts as verified until the mint has signed for it, and a token
//     whose DLEQ check fails is refused. Offline, only coins whose DLEQ proves
//     the mint signed them are credited, marked unverified, capped per account,
//     spent last and redeemed first when online.
//  3. No mint call goes over the clear net while Tor is on (iOS: Arti wraps
//     only WebSockets, not fetch).
//  4. A (mint, unit) pair is one account; units never mix.
//
// Offline is the normal case: `getWallet` builds from cached keysets, so fees,
// selection and DLEQ work with the radio off. Only swap, mint and melt need the
// network.

import {
  HttpResponseError,
  isMintOperationError,
  MeltChangeError,
  Mint,
  NetworkError,
  OutputData,
  setGlobalRequestOptions,
  StaleKeysetError,
  UnknownKeysetError,
  Wallet,
  type CounterSource,
  type GetInfoResponse,
  type KeyChainCache,
  type MeltQuoteBolt11Response,
  type MintPreview,
  type MintQuoteBolt11Response,
  type Proof,
  type ProofLike,
  type SendResponse,
  type SerializedOutputData,
  type SwapPreview,
} from "@cashu/cashu-ts";
import {
  deleteSecret,
  KEYCHAIN_ITEMS,
  readSecret,
  writeSecret,
} from "@core/crypto/keychain";
import { PRIVATE_MESSAGE_MAX_CONTENT_BYTES } from "@core/mesh/wire/noise-payload";
import type { NostrClient } from "@core/nostr/nostr-client";
import {
  bareToken,
  buildToken,
  coinLock,
  decodeToken,
  feeForProofs,
  mintsOfUnresolvedTokens,
  readToken,
  selectProofsForAmount,
  toProofLike,
  toStoredProof,
  verifyTokenOffline,
  type DleqResult,
  type TokenInfo,
  type TokenRead,
} from "@core/payments/cashu";
import {
  acceptsUnit,
  fetchNutzapInfo,
  publishNutzap,
  publishNutzapInfo,
  subscribeNutzaps,
  type NutzapInfo,
  type ReceivedNutzap,
} from "@core/payments/nutzap";
import { bareInvoice } from "@core/payments/scan";
import type { StoredProof } from "@core/payments/stored-proof";
import {
  rebuildSwapPreview,
  storeSwapPreview,
  swapPreviewKeepCount,
  swapPreviewOutputs,
  type StoredSwapPreview,
} from "@core/payments/swap-preview";
import {
  generateRecoveryPhrase,
  isValidRecoveryPhrase,
  loadStoredPhrase,
  normalizeRecoveryPhrase,
  recoveryPhraseToSeed,
  storePhrase,
} from "@core/payments/wallet-seed";
import { stripIsolates, t, type CatalogKey, type TranslationVars } from "@i18n";
import { secp256k1 } from "@noble/curves/secp256k1.js";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { useBlockedStore } from "@store/blocked-store";
import { useSettingsStore } from "@store/settings-store";
import {
  accountKey,
  bootstrapWalletStorage,
  isWalletStorageReady,
  normalizeMintUrl,
  parseAccountKey,
  rehydrateAfterReset,
  selectKeysetRefs,
  useWalletStore,
  whenWalletHydrated,
  type StoredMint,
  type WalletTx,
} from "@store/wallet-store";
import { amountParts, formatUnitAmount, unitLabel } from "@utils/format";
import {
  translateStored,
  txFailure,
  txFailureVerbatim,
  type TxFailure,
} from "@utils/message-text";
import { nostrId } from "@utils/username";
import { utf8ByteLength } from "@utils/utf8-budget";
import { Platform } from "react-native";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";

import { internetOff, torClaimed } from "./network-gate";

// ---- Network limits ----

// Every mint request is bounded well under cashu-ts's five-minute default. A
// mint that accepts the connection and never answers (captive portal, cell
// handover, overloaded mint) would otherwise hold the confirm button spinning,
// and the reconcile pass, which walks mints one at a time and which every later
// caller joins, with it. 20s is generous for a slow round trip and inside a
// user's patience.
const MINT_REQUEST_TIMEOUT_MS = 20_000;

// A bolt11 melt legitimately takes longer while Lightning routes. Aborting does
// not cancel the payment, it only leaves us unsure whether it settled (the state
// `reconcile` cleans up), so melts get a longer but still bounded ceiling.
const MELT_REQUEST_TIMEOUT_MS = 180_000;

setGlobalRequestOptions({ requestTimeout: MINT_REQUEST_TIMEOUT_MS });

// A per-call timeout would take precedence over the global, but `completeMelt`
// accepts none (`Mint.melt` takes only a custom request function), so the
// global is widened for the melt instead. Safe: the AbortController is built
// at issue time, so restoring cannot shorten a call in flight, and concurrent
// calls merely get a longer timeout.
async function withMeltTimeout<T>(run: () => Promise<T>): Promise<T> {
  setGlobalRequestOptions({ requestTimeout: MELT_REQUEST_TIMEOUT_MS });
  try {
    return await run();
  } finally {
    setGlobalRequestOptions({ requestTimeout: MINT_REQUEST_TIMEOUT_MS });
  }
}

// ---- Errors ----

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
function failureOf(err: WalletError): TxFailure {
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
function isMintRefusal(err: unknown): boolean {
  return isMintOperationError(
    err instanceof StaleKeysetError ? err.cause : err,
  );
}

// Whether a failure after a swap or melt was sent proves the mint did nothing.
// Only a mint refusal does, and not "already spent" (see `isAlreadySpentError`)
// or "pending" (see `isPendingRefusal`). Anything else, including an error
// raised here after the mint's answer arrived, leaves open that the mint
// signed outputs only the stored preview can recover.
function isDefiniteRefusal(err: unknown): boolean {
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
function isPendingRefusal(err: unknown): boolean {
  if (!isMintOperationError(err)) return false;
  return NUT_PENDING_CODES.has(err.code) || /pending/i.test(err.message);
}

// 11003: an output reuses a counter this phrase has already had signed (a
// restore that missed a keyset or unit, the phrase in use on another phone).
// Nothing moved, and the inputs are good; the cure is to catch the counters up
// and try again, never to refuse the coins or settle a nutzap.
function isReusedCounter(err: unknown): boolean {
  return (
    asWalletError(err, "mint-error").mintCode === NUT_OUTPUTS_ALREADY_SIGNED
  );
}

// A mint without NUT-09 says so in /v1/info. An empty list says nothing, so
// the restore is tried.
function advertisesNoRestore(mintUrl: string): boolean {
  const nuts = storedMint(mintUrl)?.supportedNuts;
  return nuts !== undefined && nuts.length > 0 && !nuts.includes(9);
}

// The other way a mint without NUT-09 says so: a plain 404 from the endpoint.
// Any other failure of a restore is not that answer, and is retried.
function isRestoreMissing(err: unknown): boolean {
  return (
    err instanceof HttpResponseError &&
    !isMintOperationError(err) &&
    err.status === 404
  );
}

// cashu-ts retries lost requests on NUT-19 mints, so "already spent" may be our
// own earlier attempt succeeding. It means "the mint has taken these inputs",
// never "the operation failed"; callers must ask the mint which.
//
// By code where sent: 11003 (outputs already signed) also says "already" but
// means a reused counter, and reading it as spent drops inputs the mint never
// took. The text is the fallback for mints that send no code.
function isAlreadySpentError(err: WalletError): boolean {
  if (err.mintCode === NUT_PROOFS_ALREADY_SPENT) return true;
  if (err.mintCode === NUT_OUTPUTS_ALREADY_SIGNED) return false;
  const text = err.detail ?? err.message;
  if (/already signed|signed before|blinded/i.test(text)) return false;
  return /spent|already|TOKEN_ALREADY/i.test(text);
}

// Whether a failure is the radio rather than the mint, read from the whole
// cause chain. An operation meeting an unseen keyset id refreshes first, and a
// failed refresh surfaces as `UnknownKeysetError: ... mint refresh failed` with
// the transport error as `cause`; the top line never says network. The receive
// path branches on this, and misreading a dead zone as a mint refusal refuses a
// good token that should have been stored offline.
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
// disprove; after anything else they wait for the next try.
function isMintSilent(err: unknown): boolean {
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

function asWalletError(err: unknown, fallback: WalletErrorCode): WalletError {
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
  // body can be a whole HTML page, so it is not shown; the status says enough.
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

// ---- Network policy ----

// Refuse a mint call that would leak this device's IP while the user believes
// they are on Tor. iOS routes only the Nostr WebSocket through Arti, so a plain
// fetch would go in the clear and tell the mint exactly who is swapping which
// proofs. Android's OkHttp client carries the proxy, so the request is tunneled
// or fails closed, and refusing there would take the wallet away to prevent a
// leak that cannot happen.
//
// The same gate as `network-gate.ts`, which counts Tor as claimed while it is
// wanted as well as while it runs: overshooting costs a call the user can
// allow, undershooting costs anonymity they think they have.
function assertMintNetworkAllowed(): void {
  const block = mintNetworkBlock();
  // Internet off means Bluetooth only. "offline" so a receive stores the token
  // unconfirmed, as with no signal.
  if (block === "internet-off") {
    throw new WalletError(
      "offline",
      { key: "wallet.svc.internet_off" },
      t("wallet.svc.internet_off_body", {
        setting: t("settings.network.internet"),
      }),
    );
  }
  if (block === "tor") {
    throw new WalletError(
      "tor-blocked",
      { key: "wallet.svc.tor_ios" },
      t("wallet.svc.tor_ios_body", {
        setting: t("settings.conn.mint_clearnet"),
      }),
    );
  }
}

// Why a mint call would be refused right now, or null when it would go out, so
// the screen can gray an action out and say why before it is tapped.
export function mintNetworkBlock(): "internet-off" | "tor" | null {
  if (internetOff()) return "internet-off";
  if (Platform.OS !== "ios" || !torClaimed()) return null;
  // The one explicit escape hatch.
  return useSettingsStore.getState().allowMintOverClearnet ? null : "tor";
}

// ---- Recovery phrase (NUT-13 deterministic secrets) ----

// Seed from the recovery phrase, created with the wallet rather than at opt-in.
// Null before bootstrap, or when the keychain refused the phrase (random
// secrets). It alone decides whether new proofs are recoverable; wallets are
// rebuilt when it flips.
let activeSeed: Uint8Array | null = null;

// Not the same as `backupEnabled`, which records that the user has seen the
// words. Recoverability checks want this one.
function isSeedActive(): boolean {
  return activeSeed !== null;
}

// NUT-13 secrets derive from (seed, keyset id, counter); a reused counter is a
// duplicate the mint rejects, so the cursor is persisted and only moves forward.
// A crash before the encrypted write can lose a bump: the next swap is refused
// (11003), its handler catches the cursor up, and the inputs are untouched.
const counterSource: CounterSource = {
  reserve(keysetId: string, n: number) {
    return Promise.resolve(
      useWalletStore.getState().reserveCounters(keysetId, n),
    );
  },
  advanceToAtLeast(keysetId: string, minNext: number) {
    useWalletStore.getState().advanceCounter(keysetId, minNext);
    return Promise.resolve();
  },
  snapshot() {
    return Promise.resolve({ ...useWalletStore.getState().counters });
  },
};

// ---- Wallet instances ----

// One Wallet per (mint, unit), reused for the process lifetime because building
// one online costs a round trip. Keysets are re-fetched by a `forceRefresh`
// rebuild (`refreshAccount`, restore) or by cashu-ts itself on a rotation.
const wallets = new Map<string, Wallet>();

// Wallets capture the seed at construction, so a seed change must drop them or
// cached wallets keep minting random secrets outside the phrase.
function invalidateWallets(): void {
  wallets.clear();
}

function walletOptions(unit: string): {
  unit: string;
  bip39seed?: Uint8Array;
  secretsPolicy?: "deterministic" | "random";
  counterSource?: CounterSource;
} {
  if (activeSeed === null) return { unit, secretsPolicy: "random" };
  return {
    unit,
    bip39seed: activeSeed,
    secretsPolicy: "deterministic",
    counterSource,
  };
}

// How long a cached keyset is trusted online. Mints rotate rarely; a day keeps
// fees and keys current without a round trip per send.
const KEYSET_TTL_MS = 24 * 60 * 60 * 1000;

function storedMint(mintUrl: string): StoredMint | undefined {
  return useWalletStore.getState().mints[normalizeMintUrl(mintUrl)];
}

// Build a Wallet whose keyset repairs reach disk. On evidence of a rotation (a
// proof naming an unseen keyset, or the mint rejecting one the snapshot calls
// active) cashu-ts refreshes its in-memory snapshot and throws. Unpersisted, the
// next cold start reloads the stale cache, finds it inside `KEYSET_TTL_MS`, and
// until it refreshes again `verifyTokenOffline` has no key for the new keyset, so
// a good token is stored unverified in a dead zone. `keychainUpdated` is a local
// emitter (free on a mint that never rotates) that fires only for refreshes the
// library makes itself; explicit `loadMint` and `ensureOperableKeysets` calls
// persist at their call sites.
function newWallet(url: string, unit: string): Wallet {
  const wallet = new Wallet(new Mint(url), walletOptions(unit));
  const epoch = walletEpoch;
  wallet.on.keychainUpdated(() => {
    // An operation in flight across a panic wipe must not write the deleted
    // snapshot back.
    if (walletEpoch !== epoch || !isWalletStorageReady()) return;
    persistMintSnapshot(url, unit, wallet);
  });
  return wallet;
}

// `offline: true` never touches the network (cached keysets or "offline").
// Otherwise the cache is preferred and refreshed only when missing or stale.
async function getWallet(
  mintUrl: string,
  unit: string,
  // `create` lists the mint if it is not listed yet: restore names mints a
  // fresh install has never seen.
  opts: { offline?: boolean; forceRefresh?: boolean; create?: boolean } = {},
): Promise<Wallet> {
  const url = normalizeMintUrl(mintUrl);
  const key = accountKey(url, unit);
  const cached = wallets.get(key);
  if (cached && !opts.forceRefresh) return cached;

  const record = storedMint(url);
  const cacheFresh =
    record?.keysetCache !== undefined &&
    record.infoResponse !== undefined &&
    Date.now() - (record.keysetCacheAtMs ?? 0) < KEYSET_TTL_MS;

  const wallet = newWallet(url, unit);

  if (!opts.forceRefresh && cacheFresh) {
    try {
      wallet.loadMintFromCache(
        record.infoResponse as GetInfoResponse,
        record.keysetCache as KeyChainCache,
      );
      cacheWallet(key, wallet);
      return wallet;
    } catch {
      // Older cashu-ts cache or corrupt: re-fetch below.
    }
  }

  if (opts.offline === true) {
    // A stale cache still verifies DLEQ and prices fees for unrotated keysets.
    if (
      record?.keysetCache !== undefined &&
      record.infoResponse !== undefined
    ) {
      try {
        wallet.loadMintFromCache(
          record.infoResponse as GetInfoResponse,
          record.keysetCache as KeyChainCache,
        );
        cacheWallet(key, wallet);
        return wallet;
      } catch {
        // Unreadable, so as good as no cache.
      }
    }
    throw new WalletError(
      "offline",
      { key: "wallet.svc.keys_uncached" },
      t("wallet.svc.keys_uncached_body"),
    );
  }

  assertMintNetworkAllowed();
  const epoch = walletEpoch;
  try {
    await wallet.loadMint(opts.forceRefresh === true);
  } catch (err) {
    throw asWalletError(err, "offline");
  }
  // The snapshot re-adds the mint, so a wipe during the fetch must stop it.
  if (walletEpoch !== epoch) throw lockedError();
  persistMintSnapshot(url, unit, wallet, opts.create === true);
  cacheWallet(key, wallet);
  return wallet;
}

// Kept for the process only when the mint issues this unit. cashu-ts builds a
// wallet for any unit, warning only, and a token's label (a stranger's
// choice) must not leave one cached per label it cares to invent.
function cacheWallet(key: string, wallet: Wallet): void {
  try {
    if (wallet.keyChain.getKeysets().length > 0) wallets.set(key, wallet);
  } catch {
    // No keyset in this unit.
  }
}

// Persist what the mint told us so a cold start works offline: keys for DLEQ,
// fees for selection, units and NUTs for feature gating. Only addMint and a
// restore (`create`) make the record: an operation still in flight when its
// mint is removed must not put it back on the list for later passes to contact.
function persistMintSnapshot(
  mintUrl: string,
  unit: string,
  wallet: Wallet,
  create = false,
): void {
  if (!create && storedMint(mintUrl) === undefined) return;
  const store = useWalletStore.getState();
  let cache: KeyChainCache | undefined;
  let feePpkByKeysetId: Record<string, number> | undefined;
  let units: string[] | undefined;
  try {
    cache = wallet.keyChain.cache;
    feePpkByKeysetId = {};
    units = [];
    for (const keyset of cache.keysets) {
      feePpkByKeysetId[keyset.id] = keyset.input_fee_ppk ?? 0;
      if (!units.includes(keyset.unit)) units.push(keyset.unit);
    }
  } catch {
    // A wallet built from a partial cache may not expose one; keep what we have.
  }

  let info: GetInfoResponse | undefined;
  let name: string | undefined;
  let description: string | undefined;
  let supportedNuts: number[] | undefined;
  try {
    // The raw /v1/info response, which `loadMintFromCache` wants back.
    info = wallet.getMintInfo().cache;
    name = typeof info.name === "string" ? info.name.slice(0, 64) : undefined;
    description =
      typeof info.description === "string"
        ? info.description.slice(0, 200)
        : undefined;
    supportedNuts = Object.keys(info.nuts ?? {})
      .map((n) => Number.parseInt(n, 10))
      .filter((n) => Number.isFinite(n));
  } catch {
    // Mint info is optional for offline operation; keys are what matter.
  }

  store.addMint(mintUrl, {
    ...(name !== undefined ? { name } : {}),
    ...(description !== undefined ? { description } : {}),
    ...(units !== undefined && units.length > 0
      ? { units }
      : { units: [unit] }),
    ...(supportedNuts !== undefined ? { supportedNuts } : {}),
    ...(info !== undefined ? { infoResponse: info } : {}),
    ...(cache !== undefined
      ? { keysetCache: cache, keysetCacheAtMs: Date.now() }
      : {}),
    ...(feePpkByKeysetId !== undefined ? { feePpkByKeysetId } : {}),
    lastSeenMs: Date.now(),
  });
}

// Drop all in-memory wallet state after a panic wipe, so a fresh identity
// inherits nothing: keysets, throttles, in-flight marks (their transactions are
// gone), the seed and the nutzap key (both from the wiped keychain). Bumping
// the epoch stops in-flight work from writing back.
//
// A reconcile pass on the wire cannot be canceled, but dropping its handle
// stops later callers joining it. A kept seed would go on deriving proofs from a
// phrase the user can no longer see, and a kept P2PK key would put the previous
// identity's pubkey into the next kind 10019 after re-onboarding.
export function resetWalletService(): void {
  wallets.clear();
  reconcileInFlight = null;
  lastReconcileAtMs = 0;
  lastStateCheckAtMs.clear();
  swapsInFlight.clear();
  refreshesInFlight.clear();
  meltsInFlight.clear();
  keysetFetchedAtMs.clear();
  walletEpoch += 1;
  activeSeed = null;
  nutzapPrivKey = null;
  nutzapKeySeen = undefined;
}

// The wallet again after resetWalletService left the same storage in place (a
// device transfer that failed or was canceled): new coins derive from the
// recovery phrase again, not from random secrets nothing can restore.
export async function resumeWalletService(): Promise<void> {
  if (!isWalletStorageReady()) return;
  await loadBackupState();
  void peekNutzapKey();
}

// ---- Store readiness ----

// Open the encrypted proof store once at app start. False when the keystore is
// unavailable: the wallet stays locked rather than falling back to plaintext.
export async function initWalletService(): Promise<boolean> {
  try {
    await bootstrapWalletStorage();
  } catch {
    return false;
  }
  rehydrateAfterReset();
  // Hydration overwrites the store when it lands, discarding earlier writes,
  // and a failed read must not look like an empty wallet.
  await whenWalletHydrated();
  if (!isWalletStorageReady()) return false;
  // Before the first mint operation, or new proofs get random secrets outside
  // the recovery phrase.
  await loadBackupState();
  void peekNutzapKey();
  return true;
}

// ---- Backup lifecycle ----

// Load the recovery phrase and switch new proofs to deterministic secrets.
// Never throws: a phrase that cannot be used this session means random
// secrets, which the next refresh re-issues under the phrase.
async function loadBackupState(): Promise<void> {
  let stored;
  try {
    stored = await loadStoredPhrase();
  } catch {
    stored = null;
  }
  // Unreadable or no longer valid: the phrase and the flags describing it are
  // left exactly as they are. Only a confirmed absence may start a new one.
  if (stored === null || stored.state === "invalid") {
    activeSeed = null;
    invalidateWallets();
    return;
  }

  let phrase = stored.state === "valid" ? stored.phrase : null;

  // No phrase yet: make one now, not at opt-in. Random secrets can never be
  // re-derived, so NUT-09 restore would have nothing to ask the mint about, and
  // a default user would only learn that after losing the phone.
  // `backupEnabled` stays off: it means the user has seen the words, and the
  // Wallet screen's shield reads it.
  if (phrase === null) {
    // The keychain is the source of truth. A missing phrase with backup on
    // means a keychain reset or a device restore that dropped keychain items;
    // the old coins are unrecoverable, so stop saying they are covered. The
    // fresh seed covers only coins minted from here.
    if (useWalletStore.getState().backupEnabled) {
      useWalletStore.getState().setBackupEnabled(false);
    }
    try {
      const fresh = generateRecoveryPhrase();
      await storePhrase(fresh);
      phrase = fresh;
      // Derived marks and counters belong to the lost phrase.
      useWalletStore.getState().clearDerived();
      useWalletStore.getState().resetCounters();
    } catch {
      // Keychain refused the write: random secrets, working but unrecoverable.
      activeSeed = null;
      if (useWalletStore.getState().backupEnabled) {
        useWalletStore.getState().setBackupEnabled(false);
      }
      return;
    }
  }

  activeSeed = recoveryPhraseToSeed(phrase);
  invalidateWallets();
}

export interface BackupSetup {
  phrase: string;
  // The existing phrase was returned; a second one would orphan every coin
  // derived from the first.
  existed: boolean;
}

// One-way: deleting a phrase coins derive from is deleting the coins. Only the
// panic wipe removes it.
export async function enableWalletBackup(): Promise<BackupSetup> {
  assertUnlocked();
  const existing = await readUsablePhrase();
  if (existing !== null) {
    activeSeed = recoveryPhraseToSeed(existing);
    useWalletStore.getState().setBackupEnabled(true);
    invalidateWallets();
    return { phrase: existing, existed: true };
  }

  const phrase = generateRecoveryPhrase();
  await storePhrase(phrase);
  activeSeed = recoveryPhraseToSeed(phrase);
  useWalletStore.getState().resetCounters();
  useWalletStore.getState().setBackupEnabled(true);
  // Held proofs stay random until swapped; rebuilt wallets derive from here.
  invalidateWallets();
  return { phrase, existed: false };
}

// Null only when no phrase is stored.
export function getRecoveryPhrase(): Promise<string | null> {
  return readUsablePhrase();
}

// The stored phrase, null when there is none, and a throw for one that exists
// but cannot be used, so no caller mistakes it for "none" and writes a new one.
async function readUsablePhrase(): Promise<string | null> {
  let stored;
  try {
    stored = await loadStoredPhrase();
  } catch {
    stored = null;
  }
  if (stored?.state === "absent") return null;
  if (stored?.state === "valid") return stored.phrase;
  throw new WalletError(
    "locked",
    { key: "wallet.svc.phrase_unreadable" },
    t("wallet.svc.phrase_unreadable_body"),
  );
}

// Here rather than in the UI so the flag never claims more than a live seed.
export function markBackupVerified(): void {
  if (activeSeed === null) return;
  useWalletStore.getState().setBackupVerified(true);
}

export interface RestoreProgress {
  mintUrl: string;
  keysetId: string;
  // 1-based index of the keyset being scanned, and how many there are.
  step: number;
  total: number;
}

export interface RestoreResult {
  // Recovered, confirmed-unspent value per unit.
  recovered: Record<string, number>;
  proofCount: number;
  // Signed but spent, so "recovered nothing" reads as spent, not as a failure.
  alreadySpent: number;
  // Unspent but already in this wallet, so neither recovered nor credited.
  alreadyHeld: number;
  mintsScanned: string[];
  // Mints that could not be reached; their balance may still be out there.
  mintsFailed: { mintUrl: string; reason: string }[];
}

// Empty counters to scan past the last signature before a keyset is exhausted.
// Counters advance one per output, so 200 is ample headroom.
const RESTORE_GAP_LIMIT = 200;
const RESTORE_BATCH_SIZE = 100;

// NUT-09 restore: re-derive every keyset's secrets, in every unit the mint
// issues, and ask the mint which it signed. The mint answers from its own
// records, so this works on a fresh install. Two limits the UI must surface: a
// mint not named is never asked, and only coins whose secrets came from this
// phrase return (a receive never swapped carried the sender's secrets and is
// lost).
export async function restoreFromRecoveryPhrase(params: {
  phrase: string;
  mintUrls: string[];
  onProgress?: (progress: RestoreProgress) => void;
}): Promise<RestoreResult> {
  assertUnlocked();
  assertMintNetworkAllowed();

  const phrase = normalizeRecoveryPhrase(params.phrase);
  if (!isValidRecoveryPhrase(phrase)) {
    throw new WalletError(
      "invalid-token",
      { key: "wallet.svc.phrase_invalid" },
      t("wallet.svc.phrase_invalid_body"),
    );
  }
  if (params.mintUrls.length === 0) {
    throw new WalletError(
      "no-mint",
      { key: "wallet.svc.need_mint" },
      t("wallet.svc.need_mint_body"),
    );
  }

  const seed = recoveryPhraseToSeed(phrase);
  const epoch = walletEpoch;
  // Unreadable counts as different: the marks may belong to any phrase.
  const previous = await loadStoredPhrase().catch(() => null);
  // Never write a phrase into a keychain a wipe just cleared.
  assertSameWallet(epoch);

  // Switch before scanning so new outputs derive from the restored phrase.
  await storePhrase(phrase);
  assertSameWallet(epoch);
  // Coins held now derive from the replaced phrase: spendable, but uncovered
  // until a refresh re-issues them.
  const samePhrase = previous?.state === "valid" && previous.phrase === phrase;
  if (!samePhrase && previous?.state !== "absent") {
    useWalletStore.getState().clearDerived();
  }
  // The scan below sets the restored phrase's counters from what the mint
  // signed for it; the replaced phrase's would only push them past its reach.
  if (!samePhrase) useWalletStore.getState().resetCounters();
  activeSeed = seed;
  useWalletStore.getState().setBackupEnabled(true);
  // Restoring proves the user holds the phrase.
  useWalletStore.getState().setBackupVerified(true);
  invalidateWallets();

  const store = useWalletStore.getState();
  const recovered: Record<string, number> = {};
  // Per account, for the history: each mint's balance is its own.
  const credits = new Map<string, number>();
  const mintsScanned: string[] = [];
  const mintsFailed: { mintUrl: string; reason: string }[] = [];
  let proofCount = 0;
  let alreadySpent = 0;
  let alreadyHeld = 0;

  for (const rawUrl of params.mintUrls) {
    const url = normalizeMintUrl(rawUrl);
    try {
      // Once per unit: `getKeysets()` is unit-scoped, so a sat-only pass never
      // sees usd keysets and reports "recovered nothing", which reads as "spent"
      // rather than "not looked", and leaves their counters behind coins the
      // mint has signed. The forced refresh records every unit the mint
      // issues, even on a fresh install.
      await getWallet(url, "sat", { forceRefresh: true, create: true });
      const units = storedMint(url)?.units ?? ["sat"];

      for (const unit of units) {
        const wallet = await getWallet(url, unit);
        const keysets = wallet.keyChain.getKeysets();

        for (const [index, keyset] of keysets.entries()) {
          // Per keyset, not once: a restore runs long enough for Tor to be
          // switched on part way through.
          assertMintNetworkAllowed();
          params.onProgress?.({
            mintUrl: url,
            keysetId: keyset.id,
            step: index + 1,
            total: keysets.length,
          });

          // Not `withKeyset`: it builds a wallet defaulting to sat, which cannot
          // bind a keyset in another unit.
          const { proofs, lastCounterWithSignature } =
            await wallet.batchRestore(
              RESTORE_GAP_LIMIT,
              RESTORE_BATCH_SIZE,
              0,
              keyset.id,
            );

          // Past every signed counter, or the next swap is a duplicate.
          assertSameWallet(epoch);
          if (typeof lastCounterWithSignature === "number") {
            store.advanceCounter(keyset.id, lastCounterWithSignature + 1);
          }
          if (proofs.length === 0) continue;

          const grouped = await wallet.groupProofsByState(proofs);
          assertSameWallet(epoch);
          alreadySpent += grouped.spent.length;
          const live = [...grouped.unspent, ...grouped.pending];
          if (live.length === 0) continue;

          // Only what was not already here: restoring the phrase in use, to
          // check it, finds every coin the wallet holds.
          const credited = creditProofs(url, unit, live, { verified: true });
          proofCount += credited.added;
          alreadyHeld += live.length - credited.added;
          recovered[unit] = (recovered[unit] ?? 0) + credited.addedValue;
          const account = accountKey(url, unit);
          credits.set(
            account,
            (credits.get(account) ?? 0) + credited.addedValue,
          );
        }
      }
      mintsScanned.push(url);
    } catch (err) {
      if (walletReplaced(epoch)) throw lockedError();
      mintsFailed.push({
        mintUrl: url,
        reason: asWalletError(err, "mint-error").message,
      });
    }
  }

  for (const [account, amount] of credits) {
    if (amount <= 0) continue;
    const { mintUrl, unit } = parseAccountKey(account);
    recordTx({
      kind: "receive",
      status: "completed",
      amount,
      unit,
      mintUrl,
      memo: t("wallet.svc.restored"),
    });
  }

  return {
    recovered,
    proofCount,
    alreadySpent,
    alreadyHeld,
    mintsScanned,
    mintsFailed,
  };
}

// Move this phrase's counters at the account's active keysets (the only ones
// new outputs are made under) past every output the mint has signed for it,
// scanning from where they stand. Needed wherever the phrase may have run
// ahead of this phone: a mint added after a restore that did not name it, or
// the same phrase used on another phone. Otherwise the next swap re-derives an
// output the mint has signed and is refused (11003).
async function catchUpCounters(mintUrl: string, unit: string): Promise<void> {
  if (!isSeedActive() || advertisesNoRestore(mintUrl)) return;
  const epoch = walletEpoch;
  const wallet = await getWallet(mintUrl, unit);
  const keysetIds = wallet.keyChain
    .getKeysets()
    .filter((keyset) => keyset.isActive)
    .map((keyset) => keyset.id);
  for (const keysetId of keysetIds) {
    assertMintNetworkAllowed();
    const start = useWalletStore.getState().counters[keysetId] ?? 0;
    const { lastCounterWithSignature } = await wallet.batchRestore(
      RESTORE_GAP_LIMIT,
      RESTORE_BATCH_SIZE,
      start,
      keysetId,
    );
    assertSameWallet(epoch);
    if (typeof lastCounterWithSignature === "number") {
      useWalletStore
        .getState()
        .advanceCounter(keysetId, lastCounterWithSignature + 1);
    }
  }
}

function assertUnlocked(): void {
  if (!isWalletStorageReady()) throw lockedError();
}

function lockedError(): WalletError {
  return new WalletError(
    "locked",
    { key: "wallet.svc.storage_locked" },
    t("wallet.svc.storage_locked_body"),
  );
}

// Whether a panic wipe landed since the operation began. Checked after every
// await that precedes a write, or the old wallet's proofs and history return.
function walletReplaced(epoch: number): boolean {
  return walletEpoch !== epoch || !isWalletStorageReady();
}

function assertSameWallet(epoch: number): void {
  if (walletReplaced(epoch)) throw lockedError();
}

// ---- Mints ----

export interface AddMintResult {
  mint: StoredMint;
  units: string[];
}

// Unreachable or non-Cashu URLs are rejected up front rather than saved.
export async function addMint(rawUrl: string): Promise<AddMintResult> {
  assertUnlocked();
  const url = normalizeMintUrl(rawUrl);
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new WalletError("no-mint", { key: "wallet.svc.bad_url" });
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new WalletError("no-mint", { key: "wallet.svc.needs_https" });
  }
  // http only for loopback (a local Nutshell); elsewhere proofs go unauthenticated.
  const isLoopback =
    parsed.hostname === "localhost" ||
    parsed.hostname === "127.0.0.1" ||
    parsed.hostname === "::1";
  if (parsed.protocol === "http:" && !isLoopback) {
    throw new WalletError(
      "no-mint",
      { key: "wallet.svc.refuse_http" },
      t("wallet.svc.refuse_http_body"),
    );
  }

  assertMintNetworkAllowed();

  const wallet = newWallet(url, "sat");
  const epoch = walletEpoch;
  try {
    await wallet.loadMint(true);
  } catch (err) {
    throw asWalletError(err, "no-mint");
  }
  // A panic wipe during the fetch must not get the mint written back.
  if (walletEpoch !== epoch) throw lockedError();
  persistMintSnapshot(url, "sat", wallet, true);
  cacheWallet(accountKey(url, "sat"), wallet);

  const record = storedMint(url);
  if (!record)
    throw new WalletError("no-mint", { key: "wallet.svc.mint_not_saved" });
  const units = record.units ?? ["sat"];
  // Best effort: a mint that cannot be scanned now costs one refused swap
  // later, which catches up then.
  try {
    for (const unit of units) await catchUpCounters(url, unit);
  } catch (err) {
    if (err instanceof WalletError && err.code === "locked") throw err;
  }
  return { mint: storedMint(url) ?? record, units };
}

// Forget a mint and everything held at it, in every unit. Its pending rows
// close here rather than wait: settling one means asking the mint, which
// would contact a mint the user dropped and re-add it to the list. Their
// stored outputs go with them, so the confirm names them before this runs.
export function removeMint(mintUrl: string): void {
  const url = normalizeMintUrl(mintUrl);
  const store = useWalletStore.getState();
  for (const tx of store.history) {
    if (tx.status !== "pending" || normalizeMintUrl(tx.mintUrl) !== url) {
      continue;
    }
    store.updateTx(tx.id, {
      status: "failed",
      swapPreview: undefined,
      meltOutputs: undefined,
      mintOutputs: undefined,
      ...txFailure("wallet.svc.mint_removed"),
    });
  }
  store.removeMint(url);
  for (const key of [...wallets.keys()]) {
    if (parseAccountKey(key).mintUrl === url) wallets.delete(key);
  }
}

// What removing a mint gives up, per unit, and how many of its payments are
// still unsettled, for the confirm.
export function mintHoldings(mintUrl: string): {
  held: { unit: string; amount: number }[];
  pending: number;
} {
  const url = normalizeMintUrl(mintUrl);
  const state = useWalletStore.getState();
  const byUnit = new Map<string, number>();
  const add = (key: string, proofs: StoredProof[]): void => {
    const { mintUrl: owner, unit } = parseAccountKey(key);
    if (owner !== url) return;
    const value = proofs.reduce((sum, p) => sum + p.amount, 0);
    byUnit.set(unit, (byUnit.get(unit) ?? 0) + value);
  };
  for (const [key, proofs] of Object.entries(state.proofs)) add(key, proofs);
  for (const entry of Object.values(state.reserved)) {
    add(entry.account, entry.proofs);
  }
  return {
    held: [...byUnit]
      .filter(([, amount]) => amount > 0)
      .map(([unit, amount]) => ({ unit, amount })),
    pending: state.history.filter(
      (tx) => tx.status === "pending" && normalizeMintUrl(tx.mintUrl) === url,
    ).length,
  };
}

// ---- Recoverable swaps ----

// Inputs of unfinished swaps. They stay spendable (a dead zone still needs
// them), but only the swap's replay may ask the mint what became of them, so
// other balance checks leave them alone. A refresh that dropped them as spent
// would lower the balance, file a "spent proofs removed" receipt, then watch the
// replay put the same value back: each step correct, the history unreadable.
function secretsAwaitingSwapReplay(): Set<string> {
  const secrets = new Set<string>();
  for (const tx of useWalletStore.getState().history) {
    if (tx.status !== "pending" || tx.swapPreview === undefined) continue;
    const preview = rebuildSwapPreview(tx.swapPreview);
    if (preview === null) continue;
    for (const input of preview.inputs) secrets.add(input.secret);
  }
  return secrets;
}

function awaitsSwapReplay(proofs: ProofLike[]): boolean {
  const claimed = secretsAwaitingSwapReplay();
  return proofs.some((p) => claimed.has(p.secret));
}

// Prepare a swap so losing its answer is survivable. `wallet.receive` and
// `wallet.send` prepare, request and unblind in one call, so a lost response
// leaves the inputs spent and the blinding factors gone with the call frame;
// unlike a melt or deposit there is no quote to ask afterwards, and nothing on
// the device records the outputs existed. Order is the guarantee:
//   1. prepare   local: inputs and blinded outputs.
//   2. sign      local, exactly once. BIP-340 uses random aux data, so signing
//                at replay changes the body and misses the NUT-19 cache.
//   3. persist   the caller writes the transaction with `stored`.
//   4. complete  the only network step.
// Steps 3 and 4 are the caller's because only it knows what the transaction
// means. The live preview and its stored form are returned together so they
// cannot drift.
async function prepareRecoverableSwap(
  wallet: Wallet,
  prepare: () => Promise<SwapPreview>,
  privkey?: string,
): Promise<{ preview: SwapPreview; stored: StoredSwapPreview }> {
  const preview = await prepare();
  if (privkey !== undefined) {
    preview.inputs = wallet.signP2PKProofs(
      preview.inputs,
      privkey,
      swapPreviewOutputs(preview),
    );
  }
  return { preview, stored: storeSwapPreview(preview) };
}

// Swaps on the wire in this process, which `reconcile` skips. A stored preview
// means "the mint may have this" forever, not "the answer is overdue". A replay
// racing the original would not corrupt anything (same signatures, `addProofs`
// dedupes by secret) but puts two writers on one transaction. Memory only:
// after a crash the next launch must see them as replayable.
const swapsInFlight = new Set<string>();

// Melts on the wire, also skipped by `reconcile`: until the mint marks the
// quote PENDING it reads UNPAID, and a pass would release proofs the melt is
// about to spend. Memory only; a crash leaves `recoverMeltChange` to finish.
const meltsInFlight = new Set<string>();

async function completeSwapInFlight(
  wallet: Wallet,
  txId: string,
  preview: SwapPreview,
): Promise<SendResponse> {
  swapsInFlight.add(txId);
  try {
    return await wallet.completeSwap(preview);
  } finally {
    swapsInFlight.delete(txId);
  }
}

// A staged swap whose outputs the mint refused for their keyset (NUT-02 12xxx,
// raised by cashu-ts as `StaleKeysetError`): the keyset rotated after this
// phone cached the list, and a fee change is a rotation too. The swap is
// atomic, so nothing moved and the inputs are as good as before. The row goes
// rather than failing: the operation is run again, or its caller reports it.
function discardStagedSwap(txId: string): void {
  const store = useWalletStore.getState();
  store.releaseReserved(txId);
  store.removeTx(txId);
}

// With `repaired` cashu-ts has already fetched the current keysets, and its
// contract is that the caller prepares the operation again. Once: when the
// mint refuses the fresh keyset too, or cashu-ts would not refresh (it does so
// at most once a minute), the caller gets the refusal in the wallet's words.
async function retryPastStaleKeyset<T>(run: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await run();
    } catch (err) {
      if (!(err instanceof StaleKeysetError)) throw err;
      if (!err.repaired || attempt > 1) throw asWalletError(err, "mint-error");
    }
  }
}

// After an 11003, whose handler has discarded the staged row and caught the
// counters up: once more, with fresh outputs. A second clash means the scan
// could not reach past it, and is the caller's to report.
async function retryPastReusedCounter<T>(run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (err) {
    if (!isReusedCounter(err)) throw err;
    return run();
  }
}

// Best effort: if it fails, the retry meets the same clash and reports it.
async function catchUpAccount(mintUrl: string, unit: string): Promise<void> {
  try {
    await catchUpCounters(mintUrl, unit);
  } catch {
    // Unreachable, or no NUT-09: the counters stay where they are.
  }
}

// ---- Receive ----

export interface ReceiveResult {
  amount: number;
  unit: string;
  mintUrl: string;
  memo?: string;
  // "swapped"     redeemed at the mint; the value is now provably ours
  // "stored"      kept offline, unverified: genuine by DLEQ, but the mint has
  //               not confirmed it is unspent
  // "duplicate"   every proof was already in the wallet; nothing was credited
  // "own-pending" the coins are our own unsettled send; reclaim it instead
  // "claiming"    an earlier claim of these coins waits on the mint's answer
  outcome: "swapped" | "stored" | "duplicate" | "own-pending" | "claiming";
  // Why we did not swap, when outcome is "stored".
  offlineReason?: string;
  // The offline DLEQ check. "valid" only when every coin carries a witness
  // that verifies; "unchecked" when the sender left one out or this phone
  // lacks the mint's keys.
  dleq: "valid" | "unchecked";
}

type DleqVerdict = Pick<ReceiveResult, "dleq">;

function dleqVerdict(result: DleqResult): DleqVerdict {
  return { dleq: result.status === "valid" ? "valid" : "unchecked" };
}

// Throttle for keyset fetches triggered by chat tokens, keyed by mint alone:
// the unit label is the sender's to vary, and one fetch refreshes every unit.
const keysetFetchedAtMs = new Map<string, number>();
const KEYSET_FETCH_THROTTLE_MS = 5 * 60 * 1000;

// Held mints whose tokens in `text` need a newer keyset list to decode, once
// each. A mint the user has not added is left out: nothing may contact it.
// The unit binds only the wallet built for the fetch, so it is one the mint
// issues, never a stranger's label.
function heldMintsOfUnresolvedTokens(
  text: string,
): { mintUrl: string; unit: string }[] {
  const state = useWalletStore.getState();
  const held: { mintUrl: string; unit: string }[] = [];
  for (const mint of mintsOfUnresolvedTokens(text, selectKeysetRefs(state))) {
    const url = normalizeMintUrl(mint.mintUrl);
    const record = state.mints[url];
    if (record === undefined || held.some((m) => m.mintUrl === url)) continue;
    const units = record.units ?? [];
    const unit = units.includes(mint.unit) ? mint.unit : (units[0] ?? "sat");
    held.push({ mintUrl: url, unit });
  }
  return held;
}

// Fetch the mint's current keysets and decode again. Throws when the mint is
// out of reach, since "unreadable" would then be false.
async function readUnderFreshKeysets(
  raw: string,
  epoch: number,
): Promise<TokenRead | null> {
  const bare = bareToken(raw);
  const [mint] = bare === null ? [] : heldMintsOfUnresolvedTokens(bare);
  if (mint === undefined) return null;
  try {
    assertMintNetworkAllowed();
    await getWallet(mint.mintUrl, mint.unit, { forceRefresh: true });
  } catch (err) {
    const walletErr = asWalletError(err, "offline");
    if (walletErr.code !== "offline") throw walletErr;
    throw new WalletError(
      "offline",
      { key: "wallet.svc.keyset_unknown" },
      t("wallet.svc.keyset_unknown_body"),
    );
  }
  assertSameWallet(epoch);
  return readToken(raw, selectKeysetRefs(useWalletStore.getState()));
}

// Fetch keysets for chat tokens that show as text; the store update re-renders
// them as cards. Quiet on failure, throttled per mint.
export async function fetchKeysetsForTokenText(text: string): Promise<void> {
  if (!isWalletStorageReady()) return;
  for (const mint of heldMintsOfUnresolvedTokens(text)) {
    const last = keysetFetchedAtMs.get(mint.mintUrl) ?? 0;
    if (Date.now() - last < KEYSET_FETCH_THROTTLE_MS) continue;
    keysetFetchedAtMs.set(mint.mintUrl, Date.now());
    try {
      assertMintNetworkAllowed();
      await getWallet(mint.mintUrl, mint.unit, { forceRefresh: true });
    } catch {
      // Offline or refused: the token stays as text until the next try.
    }
  }
}

// Why a token that did not decode is refused. Only an unknown mint is
// fixable (add it), so it gets its own code.
function refusalFor(read: Exclude<TokenRead, { ok: true }>): WalletError {
  if (read.reason === "unit-mismatch") {
    return new WalletError(
      "forged-token",
      { key: "wallet.svc.unit_mismatch" },
      t("wallet.svc.unit_mismatch_body", {
        label: read.label,
        actual: read.actual,
      }),
    );
  }
  if (
    read.reason === "unresolved" &&
    useWalletStore.getState().mints[normalizeMintUrl(read.mintUrl)] ===
      undefined
  ) {
    return new WalletError(
      "no-mint",
      { key: "wallet.svc.unknown_mint" },
      t("wallet.svc.unknown_mint_body"),
    );
  }
  return new WalletError(
    "invalid-token",
    { key: "wallet.svc.unreadable_token" },
    t("wallet.svc.unreadable_token_body"),
  );
}

// Refuse coins this wallet cannot spend before anything is stored or sent.
// A coin locked to someone else is worth nothing here, and one locked to us
// (a nutzap delivered by DM after its relay publish failed) is spendable only
// by a swap that signs it, which needs the mint now. `signingKey` is set only
// then, and the key is read only when a coin is locked at all.
async function screenLocks(info: TokenInfo): Promise<{ signingKey?: string }> {
  const proofs = info.token.proofs;
  if (proofs.every((p) => coinLock(p) === "none")) return {};
  let privkey: string;
  try {
    privkey = await getNutzapPrivKeyHex();
  } catch {
    throw lockedError();
  }
  const locks = proofs.map((p) => coinLock(p, privkey));
  if (locks.includes("other")) {
    throw new WalletError(
      "forged-token",
      { key: "wallet.svc.locked_other" },
      t("wallet.svc.locked_other_body"),
    );
  }
  return locks.includes("ours") ? { signingKey: privkey } : {};
}

function lockedToUsOffline(): WalletError {
  return new WalletError(
    "offline",
    { key: "wallet.svc.locked_ours_offline" },
    t("wallet.svc.locked_ours_offline_body"),
  );
}

// Decode, verify DLEQ offline, swap at the mint, and store the raw proofs only
// when the mint is unreachable. A failed DLEQ is refused and never stored.
export function receiveToken(
  raw: string,
  opts: { counterparty?: string } = {},
): Promise<ReceiveResult> {
  return retryPastStaleKeyset(() =>
    retryPastReusedCounter(() => receiveTokenOnce(raw, opts)),
  );
}

async function receiveTokenOnce(
  raw: string,
  opts: { counterparty?: string },
): Promise<ReceiveResult> {
  assertUnlocked();
  const epoch = walletEpoch;

  let read = readToken(raw, selectKeysetRefs(useWalletStore.getState()));
  if (!read.ok && read.reason === "unresolved") {
    read = (await readUnderFreshKeysets(raw, epoch)) ?? read;
  }
  if (!read.ok) throw refusalFor(read);
  const info = read.info;

  const store = useWalletStore.getState();
  const url = normalizeMintUrl(info.mintUrl);
  const record = store.mints[url];

  // Only mints the user chose, or a stranger's token could enroll an unvetted
  // mint and leave this wallet holding its paper. Refusing consumes nothing:
  // add the mint and receive again. The nutzap path enforces the same rule.
  if (record === undefined) {
    throw new WalletError(
      "no-mint",
      { key: "wallet.svc.unknown_mint" },
      t("wallet.svc.unknown_mint_body"),
    );
  }

  const { signingKey } = await screenLocks(info);

  // With no network, DLEQ is the only defense against a forged token.
  const dleq = verifyTokenOffline(
    info.token,
    record?.keysetCache as KeyChainCache | undefined,
    info.unit,
  );
  if (dleq.status === "invalid") {
    throw dleq.code === "wrong-unit"
      ? new WalletError("forged-token", { key: "wallet.svc.unit_mismatch" })
      : new WalletError(
          "forged-token",
          { key: "wallet.svc.wrong_mint" },
          t("wallet.svc.wrong_mint_body"),
        );
  }
  const verdict = dleqVerdict(dleq);

  const existing = new Set(
    (store.proofs[accountKey(url, info.unit)] ?? []).map((p) => p.secret),
  );
  if (info.token.proofs.every((p) => existing.has(p.secret))) {
    return {
      amount: info.amount,
      unit: info.unit,
      mintUrl: url,
      memo: info.memo,
      outcome: "duplicate",
      ...verdict,
    };
  }

  // Our own unsettled send (reserved proofs). Redeeming would pay a swap fee
  // and file it as a receipt; reclaiming the send settles it directly.
  const reservedSecrets = new Set<string>();
  for (const entry of Object.values(store.reserved)) {
    for (const proof of entry.proofs) reservedSecrets.add(proof.secret);
  }
  if (
    reservedSecrets.size > 0 &&
    info.token.proofs.every((p) => reservedSecrets.has(p.secret))
  ) {
    return {
      amount: info.amount,
      unit: info.unit,
      mintUrl: url,
      memo: info.memo,
      outcome: "own-pending",
      ...verdict,
    };
  }

  // Already received and swapped, so the checks above miss it. Staging again
  // would open a pending row for a swap the mint must refuse.
  const firstSecret = info.token.proofs[0]?.secret;
  if (firstSecret !== undefined && store.claimedTokens.includes(firstSecret)) {
    return {
      amount: info.amount,
      unit: info.unit,
      mintUrl: url,
      memo: info.memo,
      outcome: "duplicate",
      ...verdict,
    };
  }

  // A claim still in doubt owns these coins until its replay learns what the
  // mint did. Swapping them again would leave that claim's receipt pending
  // for good, beside the real one, with nothing its replay could settle. A
  // tap on Claim again is the moment to ask, so the replay runs first and the
  // claim is decided afresh on its result.
  if (awaitsSwapReplay(info.token.proofs)) {
    await reconcile().catch(() => {
      // Unreachable: the earlier claim stays in doubt.
    });
    assertSameWallet(epoch);
    if (!awaitsSwapReplay(info.token.proofs)) {
      return receiveTokenOnce(raw, opts);
    }
    return {
      amount: info.amount,
      unit: info.unit,
      mintUrl: url,
      memo: info.memo,
      outcome: "claiming",
      ...verdict,
    };
  }

  // One claim of a token at a time. The chat card and the Receive screen can
  // both ask, and the slower swap would meet "already spent" and leave a
  // receive row that no coins of its own ever close.
  if (firstSecret !== undefined && tokenClaimsInFlight.has(firstSecret)) {
    return {
      amount: info.amount,
      unit: info.unit,
      mintUrl: url,
      memo: info.memo,
      outcome: "claiming",
      ...verdict,
    };
  }
  if (firstSecret !== undefined) tokenClaimsInFlight.add(firstSecret);

  // Swap so the proofs are provably unspent and unknown to the sender.
  const txId = newTxId();
  // Whether the mint could have seen the request.
  let staged = false;
  try {
    assertMintNetworkAllowed();
    const wallet = await getWallet(url, info.unit);
    // `requireDleq` checks DLEQ against freshly loaded keys, covering an
    // offline "unchecked" from missing cached keys.
    const { preview, stored } = await prepareRecoverableSwap(
      wallet,
      () =>
        wallet.prepareSwapToReceive(info.token, {
          requireDleq: info.hasDleq,
        }),
      signingKey,
    );
    assertSameWallet(epoch);
    // On disk before the request leaves, so a kill costs a delay, not money.
    store.addTx({
      id: txId,
      kind: "receive",
      status: "pending",
      amount: info.amount,
      unit: info.unit,
      mintUrl: url,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      memo: info.memo,
      counterparty: opts.counterparty,
      swapPreview: stored,
    });
    staged = true;

    const result = await completeSwapInFlight(wallet, txId, preview);
    assertSameWallet(epoch);
    creditProofs(url, info.unit, result.keep, { verified: true });
    markClaimed(info);
    // What landed, net of the mint's input fees, which is what the row and the
    // "+amount" both say.
    const received = result.keep.reduce((s, p) => s + p.amount.toNumber(), 0);
    store.updateTx(txId, {
      status: "completed",
      amount: received,
      fee: Math.max(0, info.amount - received),
      swapPreview: undefined,
    });
    return {
      amount: received,
      unit: info.unit,
      mintUrl: url,
      memo: info.memo,
      outcome: "swapped",
      ...verdict,
    };
  } catch (err) {
    if (walletReplaced(epoch)) throw lockedError();
    if (staged && err instanceof StaleKeysetError) {
      discardStagedSwap(txId);
      throw err;
    }
    const walletErr = asWalletError(err, "mint-error");
    if (staged && isReusedCounter(err)) {
      discardStagedSwap(txId);
      await catchUpAccount(url, info.unit);
      throw walletErr;
    }
    // The mint refused outright, so nothing moved: the claim is over, and
    // the token is as good or as bad as before.
    if (staged && isDefiniteRefusal(err)) {
      abandonStagedSwap(txId, failureOf(walletErr));
      throw walletErr;
    }
    // Otherwise never clear the preview here, not even on "already spent"
    // (possibly our own first attempt). Only `reconcile` can learn whether the
    // mint took the inputs.
    if (staged) store.updateTx(txId, failureOf(walletErr));
    if (walletErr.code === "mint-error" && isAlreadySpentError(walletErr)) {
      // Still reported as spent: nothing is credited yet, and the preview
      // stays for `reconcile` to settle.
      throw new WalletError(
        "already-spent",
        { key: "wallet.svc.already_spent" },
        t("wallet.svc.already_spent_body"),
      );
    }
    if (walletErr.code !== "offline" && walletErr.code !== "tor-blocked") {
      throw walletErr;
    }
    // Locked to us, the coins are safe where they are: nobody else can spend
    // them, and stored they could not be spent by us either, since only a
    // signing swap unlocks them. A staged request keeps its preview for
    // `reconcile`; otherwise the chat card still offers Claim. Blocked by Tor,
    // the user is online, so the refusal names the setting instead.
    if (signingKey !== undefined) {
      throw walletErr.code === "tor-blocked" ? walletErr : lockedToUsOffline();
    }
    // Taken without the mint only when every coin proves the mint signed it,
    // since a token with no DLEQ to check could be forged, and only up to the
    // cap. Otherwise the claim waits for the mint: the token stays in the chat
    // and a staged request keeps its preview for `reconcile`.
    const unchecked = verdict.dleq !== "valid";
    if (unchecked || overOfflineCap(url, info.unit, info.amount)) {
      if (walletErr.code === "tor-blocked") throw walletErr;
      throw unchecked ? uncheckedOfflineError() : offlineCapError(info.unit);
    }
    // The request may never have left, or only its answer was lost. Store
    // the proofs unverified and keep the preview on the same transaction; a
    // replay drops them as it credits the real outputs, so nothing counts
    // twice.
    return storeOffline(url, info, walletErr, verdict, {
      counterparty: opts.counterparty,
      ...(staged ? { txId } : {}),
    });
  } finally {
    if (firstSecret !== undefined) tokenClaimsInFlight.delete(firstSecret);
  }
}

// First secrets of the tokens being claimed right now.
const tokenClaimsInFlight = new Set<string>();

// The most ecash one account takes offline before its mint has confirmed it,
// in the account's unit, so a token spent twice and passed on costs at most
// this. Only bitcoin units: nothing here can price a mint's own currency.
const OFFLINE_UNVERIFIED_CAP: Readonly<Record<string, number>> = {
  sat: 10_000,
  msat: 10_000_000,
};

function overOfflineCap(
  mintUrl: string,
  unit: string,
  amount: number,
): boolean {
  const cap = OFFLINE_UNVERIFIED_CAP[unit];
  if (cap === undefined) return false;
  const held = (
    useWalletStore.getState().proofs[accountKey(mintUrl, unit)] ?? []
  )
    .filter((p) => p.verified !== true)
    .reduce((sum, p) => sum + p.amount, 0);
  return held + amount > cap;
}

function offlineCapError(unit: string): WalletError {
  return new WalletError(
    "offline",
    {
      key: "wallet.svc.offline_cap",
      vars: {
        limit: formatUnitAmount(OFFLINE_UNVERIFIED_CAP[unit] ?? 0, unit),
      },
    },
    t("wallet.svc.claim_online_body"),
  );
}

function uncheckedOfflineError(): WalletError {
  return new WalletError(
    "offline",
    { key: "wallet.svc.offline_unchecked" },
    t("wallet.svc.claim_online_body"),
  );
}

// Keep the token's own proofs unverified: the offline mesh case, redeemed first
// by `refreshAccount`. `txId` is the receive already opened for a staged swap,
// so the token keeps one receipt with its preview attached.
function storeOffline(
  mintUrl: string,
  info: TokenInfo,
  cause: WalletError,
  verdict: DleqVerdict,
  opts: { counterparty?: string; txId?: string } = {},
): ReceiveResult {
  // Removed while the claim waited on it: as with creditProofs, nothing is
  // filed under a mint the user dropped, and the token stays unclaimed.
  if (storedMint(mintUrl) === undefined) throw cause;
  const store = useWalletStore.getState();
  // The coins are filed under their receipt, which a refresh swaps (or
  // refuses) on its own.
  const receiptTxId = opts.txId ?? newTxId();
  const stored = info.token.proofs.map((p) => ({
    ...toStoredProof(p, { verified: false }),
    receiptTxId,
  }));
  const { added } = store.addProofs(mintUrl, info.unit, stored);
  markClaimed(info);
  if (added === 0) {
    return {
      amount: info.amount,
      unit: info.unit,
      mintUrl,
      memo: info.memo,
      outcome: "duplicate",
      ...verdict,
    };
  }
  if (opts.txId !== undefined) {
    store.updateTx(opts.txId, failureOf(cause));
  } else {
    store.addTx({
      id: receiptTxId,
      kind: "receive",
      status: "pending",
      amount: info.amount,
      unit: info.unit,
      mintUrl,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      memo: info.memo,
      counterparty: opts.counterparty,
    });
  }
  return {
    amount: info.amount,
    unit: info.unit,
    mintUrl,
    memo: info.memo,
    outcome: "stored",
    offlineReason: cause.message,
    ...verdict,
  };
}

// Lets a chat payment card show "Claimed". Keyed on the first proof's secret,
// which is unique to the token.
function markClaimed(info: TokenInfo): void {
  const first = info.token.proofs[0]?.secret;
  if (first !== undefined) useWalletStore.getState().markTokenClaimed(first);
}

// Credit proofs the mint just signed. They came from a `getWallet` wallet, so
// `isSeedActive()` now is whether they are derived. `addProofs` dedupes by
// secret, leaving already-held originals (as in a `keep` array) untouched.
// The mint record is not touched: every caller holds one, and its unit list
// is `persistMintSnapshot`'s, from the mint's own keysets.
function creditProofs(
  mintUrl: string,
  unit: string,
  proofs: Proof[],
  opts: { verified: boolean },
): { added: number; addedValue: number } {
  // An answer that lands after its mint was removed: the removal gave up what
  // was held there, and coins written now would bring the account back for
  // the next pass to contact.
  if (storedMint(mintUrl) === undefined) return { added: 0, addedValue: 0 };
  const store = useWalletStore.getState();
  const derived = isSeedActive();
  return store.addProofs(
    mintUrl,
    unit,
    proofs.map((p) => toStoredProof(p, { verified: opts.verified, derived })),
  );
}

// ---- Send ----

export interface SendQuote {
  mintUrl: string;
  unit: string;
  // What the recipient will be able to claim.
  amount: number;
  // Face value leaving the wallet (amount + fee when the sender covers it).
  spend: number;
  // Mint input fee the recipient would otherwise have paid.
  fee: number;
  // False when held denominations cannot make the amount. Needs explicit
  // consent: offline there is no change, so the excess is a gift.
  exact: boolean;
  // Age of the cached fee schedule this was priced from, so the UI can show
  // it; a mint that raised fees since will take more. Undefined when live.
  pricedFromCacheAgeMs?: number;
  proofs: StoredProof[];
  // Some of `proofs` the mint never confirmed, so the confirm says so.
  unverified: boolean;
}

export interface PreparedSend extends SendQuote {
  txId: string;
  token: string;
  // The same coins without their DLEQ proofs, when those carry the token past
  // one private message: what a bitchat phone can be sent.
  compactToken?: string;
}

// Whole days a send was priced from a fee schedule past `KEYSET_TTL_MS`, the
// age at which it is no longer trusted online, or null while fresh. Every
// screen that confirms a send says so: a mint that raised its input fee since
// takes more than the quote said.
export function staleFeeDays(
  pricedFromCacheAgeMs: number | undefined,
): number | null {
  if (pricedFromCacheAgeMs === undefined) return null;
  if (pricedFromCacheAgeMs < KEYSET_TTL_MS) return null;
  return Math.floor(pricedFromCacheAgeMs / KEYSET_TTL_MS);
}

// `keysetCacheAtMs` is stamped whenever keysets (and `input_fee_ppk`) refresh.
function feeCacheAgeMs(mintUrl: string): number | undefined {
  const at = storedMint(mintUrl)?.keysetCacheAtMs;
  if (at === undefined) return undefined;
  const age = Date.now() - at;
  return age > 0 ? age : undefined;
}

// Price a send without committing. NUT-02 charges the recipient an input fee
// on swap, so we select enough to cover it: "send 100" means "they get 100".
export async function quoteSend(params: {
  amount: number;
  mintUrl?: string;
  unit?: string;
}): Promise<SendQuote> {
  assertUnlocked();
  const unit = params.unit ?? "sat";
  const amount = Math.floor(params.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new WalletError("insufficient", {
      key: "wallet.svc.amount_positive",
    });
  }

  const account = pickAccount(amount, unit, params.mintUrl);
  const record = storedMint(account.mintUrl);

  // With keysets cached, defer to cashu-ts's selector and fee handling, which
  // get rotated keysets and mixed fee schedules right. Coins the mint signed
  // for us go first, so ecash it never confirmed is passed on only when they
  // cannot make the amount.
  try {
    const wallet = await getWallet(account.mintUrl, unit, { offline: true });
    const send = (pool: StoredProof[]): Proof[] =>
      wallet.sendOffline(amount, pool.map(toProofLike), {
        includeFees: true,
        exactMatch: true,
      }).send;
    const chosen = verifiedFirst(account.proofs, send);
    const selected = matchStored(account.proofs, chosen);
    const spend = selected.reduce((s, p) => s + p.amount, 0);
    // `matchStored` silently drops proofs it cannot map. Trusted blindly, that
    // quotes `exact: true` with a short or empty list and a negative fee, and
    // `prepareSend` reserves nothing, serializes a worthless token and reports
    // the payment sent; nothing downstream can tell. Throw into the catch,
    // which re-selects with our own selector: the same path as a cold cache,
    // so no new failure mode.
    if (selected.length !== chosen.length || spend < amount) {
      throw new Error(
        // Not user-facing: an invariant breach for the stack trace.
        `offline selection did not map back to stored proofs (matched ${String(selected.length)} of ${String(chosen.length)}, covering ${String(spend)} of ${String(amount)})`,
      );
    }
    return {
      mintUrl: account.mintUrl,
      unit,
      amount,
      spend,
      fee: spend - amount,
      exact: true,
      proofs: selected,
      pricedFromCacheAgeMs: feeCacheAgeMs(account.mintUrl),
      unverified: selected.some((p) => p.verified !== true),
    };
  } catch (err) {
    if (err instanceof WalletError && err.code === "locked") throw err;
    // No exact match or no cached keysets: our selector reports exactness.
    const selection = selectProofsForAmount(
      account.proofs,
      amount,
      record?.feePpkByKeysetId,
    );
    if (!selection) {
      throw new WalletError("insufficient", {
        key: "wallet.svc.insufficient_at_mint",
        vars: { mint: hostOf(account.mintUrl) },
      });
    }
    return {
      mintUrl: account.mintUrl,
      unit,
      amount,
      spend: selection.total,
      fee: selection.fee,
      exact: selection.exact,
      proofs: selection.selected,
      pricedFromCacheAgeMs: feeCacheAgeMs(account.mintUrl),
      unverified: selection.selected.some((p) => p.verified !== true),
    };
  }
}

// Reserve the proofs, serialize the token and open a pending transaction.
// Nothing is destroyed until `confirmSend`; the token is kept for re-sharing.
export async function prepareSend(params: {
  amount: number;
  mintUrl?: string;
  unit?: string;
  memo?: string;
  counterparty?: string;
  // The user accepted an inexact amount; otherwise it is refused.
  allowInexact?: boolean;
  // The most the user agreed to let leave, from the quote they were shown.
  // The send is priced again here, and a reconcile that re-denominated the
  // coins while the confirm was open can make the same amount cost more.
  maxSpend?: number;
}): Promise<PreparedSend> {
  const quote = await quoteSend(params);
  if (params.maxSpend !== undefined && quote.spend > params.maxSpend) {
    throw new WalletError(
      "inexact",
      {
        key: "wallet.svc.spend_changed",
        vars: {
          spend: amountParts(quote.spend, quote.unit).amount,
          unit: unitLabel(quote.unit),
        },
      },
      t("wallet.svc.spend_changed_body"),
    );
  }
  if (!quote.exact && params.allowInexact !== true) {
    throw new WalletError(
      "inexact",
      {
        key: "wallet.svc.inexact_title",
        vars: amountParts(params.amount, quote.unit),
      },
      t("wallet.svc.inexact_detail", {
        spend: amountParts(quote.spend, quote.unit).amount,
        unit: unitLabel(quote.unit),
        extra: amountParts(quote.spend - quote.amount, quote.unit).amount,
      }),
    );
  }

  const txId = newTxId();
  const token = buildToken(
    quote.mintUrl,
    quote.proofs,
    quote.unit,
    params.memo,
  );

  const store = useWalletStore.getState();
  // Another send may have claimed these coins since the quote; reserving
  // settles the race, and losing it is a retry.
  if (!store.reserveProofs(txId, quote.mintUrl, quote.unit, quote.proofs)) {
    throw new WalletError(
      "insufficient",
      { key: "wallet.svc.coins_raced" },
      t("wallet.svc.coins_raced_body"),
    );
  }
  store.addTx({
    id: txId,
    kind: "send",
    status: "pending",
    amount: quote.amount,
    fee: quote.fee,
    unit: quote.unit,
    mintUrl: quote.mintUrl,
    createdAtMs: Date.now(),
    updatedAtMs: Date.now(),
    memo: params.memo,
    counterparty: params.counterparty,
    token,
  });

  const compactToken =
    utf8ByteLength(token) > PRIVATE_MESSAGE_MAX_CONTENT_BYTES
      ? buildToken(quote.mintUrl, quote.proofs, quote.unit, params.memo, false)
      : undefined;
  return {
    ...quote,
    txId,
    token,
    ...(compactToken !== undefined && { compactToken }),
  };
}

export function confirmSend(txId: string): void {
  spendReserved(txId);
  useWalletStore.getState().updateTx(txId, { status: "completed" });
}

// Put the proofs back, offline if need be. They come back unverified: the
// token still exists, and whoever holds it can redeem it first, so they are
// only ours once swapped for fresh secrets. `settleReclaim` does that swap
// when the mint is reachable; otherwise the next refresh does.
export function reclaimSend(txId: string): boolean {
  const store = useWalletStore.getState();
  const account = store.reserved[txId]?.account;
  const restored = store.releaseReserved(txId);
  if (!restored || account === undefined) return false;
  const { mintUrl, unit } = parseAccountKey(account);
  store.markUnverified(
    mintUrl,
    unit,
    restored.map((p) => p.secret),
    txId,
  );
  store.updateTx(txId, { status: "reclaimed" });
  // The send is their receipt now, so one they came in under has none left.
  closeReceipts(receiptsOf(restored));
  return true;
}

// "secured": the coins were swapped, so the token handed out no longer works.
// "claimed": the recipient redeemed it first; the coins are dropped and the
// send counts as completed, since the money did arrive.
// "refused": the mint will not take the coins (they came from a token that
// was never good); they leave the balance, and the send keeps its token.
// "deferred": the mint could not be asked, or its answer is not in yet; a
// later refresh settles it.
export type ReclaimOutcome = "secured" | "claimed" | "refused" | "deferred";

// Finish a reclaim at the mint, as cashu.me does by receiving its own token.
// The reclaimed coins are one receipt, filed under the send, so the answer is
// about exactly them.
export async function settleReclaim(txId: string): Promise<ReclaimOutcome> {
  const tx = useWalletStore.getState().history.find((t) => t.id === txId);
  if (tx?.status !== "reclaimed") return "deferred";
  if (mintNetworkBlock() !== null) return "deferred";
  const epoch = walletEpoch;
  try {
    const held = (
      useWalletStore.getState().proofs[accountKey(tx.mintUrl, tx.unit)] ?? []
    ).filter((p) => p.receiptTxId === txId && p.verified !== true);
    if (held.length === 0) return "deferred";
    const wallet = await getWallet(tx.mintUrl, tx.unit);
    const grouped = await wallet.groupProofsByState(held.map(toProofLike));
    assertSameWallet(epoch);
    if (grouped.spent.length === held.length) {
      const store = useWalletStore.getState();
      store.removeProofs(
        tx.mintUrl,
        tx.unit,
        held.map((p) => p.secret),
      );
      store.updateTx(txId, { status: "completed" });
      return "claimed";
    }
    const result = await refreshAccount(tx.mintUrl, tx.unit, {
      receipt: txId,
    });
    switch (result.receipts[txId]) {
      case "swapped":
        return "secured";
      case "refused":
        return "refused";
      default:
        return "deferred";
    }
  } catch {
    return "deferred";
  }
}

// Keeps the reservation so the token can still be reclaimed or re-shared.
export function failSend(txId: string, reason: TxFailure): void {
  useWalletStore.getState().updateTx(txId, reason);
}

// The named mint, or one covering the amount alone: a token cannot combine
// proofs from two mints. Of those, the largest balance that still covers it
// after the mint's cached input fees (unknown fees count as none), as
// bitchat-ios picks, so one mint's fees never fail a send another could pay.
function pickAccount(
  amount: number,
  unit: string,
  preferredMint?: string,
): { mintUrl: string; proofs: StoredProof[] } {
  const state = useWalletStore.getState();
  const candidates = Object.entries(state.proofs)
    .filter(([key]) => key.endsWith(`|${unit}`))
    .map(([key, proofs]) => ({
      mintUrl: key.slice(0, key.length - unit.length - 1),
      proofs,
      balance: proofs.reduce((s, p) => s + p.amount, 0),
    }))
    .sort(
      (a, b) =>
        b.balance - a.balance ||
        (a.mintUrl < b.mintUrl ? -1 : a.mintUrl > b.mintUrl ? 1 : 0),
    );

  if (candidates.length === 0) {
    throw new WalletError(
      "no-mint",
      { key: "wallet.svc.no_ecash" },
      t("wallet.svc.no_ecash_body"),
    );
  }

  if (preferredMint) {
    const url = normalizeMintUrl(preferredMint);
    const hit = candidates.find((c) => c.mintUrl === url);
    if (!hit || hit.balance < amount) {
      throw new WalletError("insufficient", {
        key: "wallet.svc.insufficient_at_mint",
        vars: { mint: hostOf(url) },
      });
    }
    return hit;
  }

  const covering = candidates.filter((c) => c.balance >= amount);
  const afterFees = covering.find(
    (c) =>
      selectProofsForAmount(
        c.proofs,
        amount,
        storedMint(c.mintUrl)?.feePpkByKeysetId,
      ) !== null,
  );
  const picked = afterFees ?? covering.at(0);
  if (picked) return picked;

  const total = candidates.reduce((s, c) => s + c.balance, 0);
  if (total >= amount) {
    throw new WalletError(
      "insufficient",
      { key: "wallet.svc.split_across_mints" },
      t("wallet.svc.no_single_mint", amountParts(amount, unit)),
    );
  }
  throw new WalletError("insufficient", {
    key: "wallet.svc.have_tried_send",
    vars: {
      ...amountParts(amount, unit),
      total: amountParts(total, unit).amount,
    },
  });
}

// A selection from the verified coins alone when they can make it, else from
// all of them. `select` throws, or comes back short, when the pool cannot.
function verifiedFirst(
  proofs: StoredProof[],
  select: (pool: StoredProof[]) => Proof[],
): Proof[] {
  const verified = proofs.filter((p) => p.verified === true);
  if (verified.length > 0 && verified.length < proofs.length) {
    try {
      const chosen = select(verified);
      if (chosen.length > 0) return chosen;
    } catch {
      // Not enough among the verified: every coin is a candidate.
    }
  }
  return select(proofs);
}

// verifiedFirst for a selection that resolves later.
async function verifiedFirstAsync<T>(
  proofs: StoredProof[],
  select: (pool: StoredProof[]) => Promise<T>,
): Promise<T> {
  const verified = proofs.filter((p) => p.verified === true);
  if (verified.length > 0 && verified.length < proofs.length) {
    try {
      return await select(verified);
    } catch {
      // Not enough among the verified: every coin is a candidate.
    }
  }
  return select(proofs);
}

// By secret, so a reservation removes exactly the rows cashu-ts chose. Drops
// what it cannot find; callers check the count.
function matchStored(stored: StoredProof[], chosen: Proof[]): StoredProof[] {
  const bySecret = new Map(stored.map((p) => [p.secret, p]));
  const out: StoredProof[] = [];
  for (const proof of chosen) {
    const hit = bySecret.get(proof.secret);
    if (hit) out.push(hit);
  }
  return out;
}

// ---- Refresh / reconcile ----

// What a refresh did with one receipt's coins:
//   "swapped"  redeemed for fresh proofs: ours alone now.
//   "refused"  the mint refused them, or they cannot be redeemed at this mint
//              at all; they left the balance and the row keeps them as a token.
//   "pending"  the swap may have happened (its preview is `reconcile`'s), or
//              a send took the coins first.
//   "skipped"  not tried: worth no more than its fee, or past this refresh's
//              share of swaps.
export type ReceiptOutcome = "swapped" | "refused" | "pending" | "skipped";

export interface RefreshResult {
  // Received value of every swap this refresh completed.
  swapped: number;
  // Number of proofs the mint reported as already spent, now removed.
  spentRemoved: number;
  // Value still waiting on the mint afterwards.
  stillUnverified: number;
  // Swapped only to bring it under the recovery phrase, not because suspect.
  securedForBackup: number;
  // Face value of receipts refused and removed from the balance.
  refused: number;
  // Per receipt, keyed by the transaction that brought the coins in.
  receipts: Record<string, ReceiptOutcome>;
}

// Each receipt is a round trip. Eight is about what a pull-to-refresh on a
// slow link can spend before it feels stuck, and receipts rarely pile up that
// far; the rest wait for the next refresh.
const MAX_RECEIPT_SWAPS_PER_REFRESH = 8;

// Bring an account into a known-good state:
//   1. NUT-07 state check; anything spent is removed, never shown as balance.
//   2. Swap our own coins outside the recovery phrase, as one batch.
//   3. Swap each receipt's unverified coins on its own, oldest first, which
//      confirms them and cuts the sender's copy loose. A receipt is the unit
//      of refusal, as it is in CDK and Nutshell: one bad token cannot block
//      the others or the next refresh.
// `receipt` is always among those tried, so a caller settling one reclaim
// learns what happened to exactly its coins. `cachedKeys` skips the forced
// keyset fetch, for the unattended refresh `reconcile` runs.
//
// One refresh per account at a time: a second caller (a pull-to-refresh
// during the automatic one) joins it rather than losing the race for the same
// coins, and runs its own afterwards only if the one it joined never tried
// its receipt.
export async function refreshAccount(
  mintUrl: string,
  unit = "sat",
  opts: RefreshOptions = {},
): Promise<RefreshResult> {
  const key = accountKey(normalizeMintUrl(mintUrl), unit);
  for (;;) {
    const running = refreshesInFlight.get(key);
    if (running === undefined) break;
    const joined = await running;
    const tried =
      opts.receipt === undefined ? undefined : joined.receipts[opts.receipt];
    if (
      opts.receipt === undefined ||
      (tried !== undefined && tried !== "skipped")
    ) {
      return joined;
    }
  }
  const run = refreshAccountOnce(mintUrl, unit, opts).finally(() => {
    if (refreshesInFlight.get(key) === run) refreshesInFlight.delete(key);
  });
  refreshesInFlight.set(key, run);
  return run;
}

interface RefreshOptions {
  receipt?: string;
  cachedKeys?: boolean;
}

// Keyed by account. Memory only, like the other in-flight marks.
const refreshesInFlight = new Map<string, Promise<RefreshResult>>();

async function refreshAccountOnce(
  mintUrl: string,
  unit: string,
  opts: RefreshOptions,
): Promise<RefreshResult> {
  assertUnlocked();
  assertMintNetworkAllowed();

  const url = normalizeMintUrl(mintUrl);
  const store = useWalletStore.getState();
  const key = accountKey(url, unit);
  const epoch = walletEpoch;
  const claimed = secretsAwaitingSwapReplay();
  const held = (store.proofs[key] ?? []).filter((p) => !claimed.has(p.secret));
  const result: RefreshResult = {
    swapped: 0,
    spentRemoved: 0,
    stillUnverified: 0,
    securedForBackup: 0,
    refused: 0,
    receipts: {},
  };
  if (held.length === 0) return result;

  const wallet = await getWallet(url, unit, {
    forceRefresh: opts.cachedKeys !== true,
  });
  // Read again before each request: a refresh can run for minutes, and Tor
  // switched on meanwhile must stop the rest going out in the clear on iOS.
  // The throw ends the refresh, as an unreachable mint does.
  assertMintNetworkAllowed();

  // Map back to stored rows by secret, a proof's identity.
  let unspent: StoredProof[];
  let spent: StoredProof[];
  try {
    const bySecret = new Map(held.map((p) => [p.secret, p]));
    const grouped = await wallet.groupProofsByState(held.map(toProofLike));
    assertSameWallet(epoch);
    const pick = (list: ProofLike[]): StoredProof[] =>
      list
        .map((p) => bySecret.get(p.secret))
        .filter((p): p is StoredProof => p !== undefined);
    // "pending" means an in-flight melt at the mint, not spent. Keep those.
    unspent = [...pick(grouped.unspent), ...pick(grouped.pending)];
    spent = pick(grouped.spent);
  } catch (err) {
    throw asWalletError(err, "mint-error");
  }

  if (spent.length > 0) {
    store.removeProofs(
      url,
      unit,
      spent.map((p) => p.secret),
    );
    const landed = closeReceipts(receiptsOf(spent), "spent");
    // A reclaimed send whose recipient got there first is a payment that
    // landed, and the send row is its debit; only the rest is a loss.
    const lost = spent.filter(
      (p) => p.receiptTxId === undefined || !landed.has(p.receiptTxId),
    );
    if (lost.length > 0) {
      recordTx({
        kind: "swap",
        status: "failed",
        amount: lost.reduce((s, p) => s + p.amount, 0),
        unit,
        mintUrl: url,
        spentRemoved: true,
        ...txFailure("wallet.svc.mint_says_spent"),
      });
    }
  }

  result.spentRemoved = spent.length;

  // Our own coins, verified but outside the phrase: one batch so the fee is
  // charged once, and first, so backup coverage never waits on a stranger's
  // coins. A refusal only leaves them uncovered; they are still ours.
  if (isSeedActive()) {
    const underived = unspent.filter(
      (p) => p.verified === true && p.derived !== true,
    );
    if (underived.length > 0) {
      const outcome = await swapIntoFreshProofs(wallet, url, unit, underived);
      if (outcome.status === "swapped") {
        result.swapped += outcome.received;
        result.securedForBackup = underived.reduce((s, p) => s + p.amount, 0);
      }
    }
  }

  // Oldest first, and the one the caller is settling ahead of all of them.
  const groups = [
    ...groupByReceipt(unspent.filter((p) => p.verified !== true)),
  ].sort(
    ([a, coinsA], [b, coinsB]) =>
      Number(b === opts.receipt) - Number(a === opts.receipt) ||
      oldestOf(coinsA) - oldestOf(coinsB),
  );
  let attempted = 0;
  for (const [receipt, coins] of groups) {
    const face = coins.reduce((s, p) => s + p.amount, 0);
    // A receipt worth no more than its own fee cannot be swapped alone. Not
    // merged into another receipt, which would tie their fates together.
    if (
      attempted >= MAX_RECEIPT_SWAPS_PER_REFRESH ||
      face <= feeOf(wallet, coins)
    ) {
      result.receipts[receipt] = "skipped";
      continue;
    }
    attempted += 1;
    const outcome = await swapIntoFreshProofs(wallet, url, unit, coins);
    if (outcome.status === "swapped") {
      result.swapped += outcome.received;
      closeReceipts(new Set([receipt]));
    } else if (outcome.status === "refused") {
      refuseReceipt(url, unit, receipt, coins, outcome.reason);
      result.refused += face;
    }
    result.receipts[receipt] = outcome.status;
  }

  result.stillUnverified = (useWalletStore.getState().proofs[key] ?? []).reduce(
    (s, p) => (p.verified === true ? s : s + p.amount),
    0,
  );
  return result;
}

// Coins with no receipt form one group.
function groupByReceipt(coins: StoredProof[]): Map<string, StoredProof[]> {
  const groups = new Map<string, StoredProof[]>();
  for (const coin of coins) {
    const receipt = coin.receiptTxId ?? "";
    groups.set(receipt, [...(groups.get(receipt) ?? []), coin]);
  }
  return groups;
}

function oldestOf(coins: StoredProof[]): number {
  return Math.min(...coins.map((p) => p.receivedAtMs ?? 0));
}

// The mint's NUT-02 fee for spending `coins`, from the freshly loaded keysets.
// Zero when a keyset is unknown: the swap itself then decides.
function feeOf(wallet: Wallet, coins: StoredProof[]): number {
  try {
    return wallet.getFeesForProofs(coins).toNumber();
  } catch {
    return 0;
  }
}

type SwapOutcome =
  | { status: "swapped"; received: number }
  | { status: "refused"; reason: TxFailure }
  | { status: "pending" };

// One staged swap of held coins into fresh proofs of our own. Throws only
// when the mint is out of reach or gives no answer (or the wallet was wiped),
// which ends the refresh: nothing after it would fare better.
//   refused  `prepareSwapToReceive` refused them locally (a keyset, unit or
//            witness the freshly loaded keys disprove), or the mint refused
//            outright. Either way the inputs are untouched.
//   pending  the answer was lost or reads "already spent" (possibly our own
//            earlier attempt): the preview stays for `reconcile`. Or a send
//            reserved the coins first, or the mint refused the outputs'
//            keyset (see `discardStagedSwap`), and they wait for the next
//            refresh.
async function swapIntoFreshProofs(
  wallet: Wallet,
  url: string,
  unit: string,
  inputs: StoredProof[],
): Promise<SwapOutcome> {
  const store = useWalletStore.getState();
  const epoch = walletEpoch;
  const face = inputs.reduce((s, p) => s + p.amount, 0);
  const txId = newTxId();
  let staged = false;
  // Before the keys a prepare may fetch, and again before the swap.
  assertMintNetworkAllowed();
  try {
    // Proofs go in directly, not via a token: there is no mint claim to check.
    // Any witness present is still checked (cashu-ts's default).
    const { preview, stored } = await prepareRecoverableSwap(wallet, () =>
      wallet.prepareSwapToReceive(inputs.map(toProofLike)),
    );
    assertSameWallet(epoch);
    assertMintNetworkAllowed();
    // Reserved before the request leaves so a concurrent send cannot pick the
    // same coins and hand over a token this swap is about to spend.
    if (!store.reserveProofs(txId, url, unit, inputs)) {
      return { status: "pending" };
    }
    store.addTx({
      id: txId,
      kind: "swap",
      status: "pending",
      amount: face,
      unit,
      mintUrl: url,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      swapPreview: stored,
    });
    staged = true;

    const response = await completeSwapInFlight(wallet, txId, preview);
    assertSameWallet(epoch);
    store.dropReserved(txId);
    creditProofs(url, unit, response.keep, { verified: true });
    const received = response.keep.reduce((s, p) => s + p.amount.toNumber(), 0);
    store.updateTx(txId, {
      status: "completed",
      amount: received,
      fee: face - received,
      swapPreview: undefined,
    });
    return { status: "swapped", received };
  } catch (err) {
    if (walletReplaced(epoch)) throw lockedError();
    const walletErr = asWalletError(err, "mint-error");
    const unreachable =
      walletErr.code === "offline" || walletErr.code === "tor-blocked";
    if (!staged) {
      if (isMintSilent(err)) throw walletErr;
      return {
        status: "refused",
        reason: txFailure("wallet.svc.coins_unredeemable"),
      };
    }
    // Says nothing about the coins, and cashu-ts has usually refreshed the
    // keysets for the next pass already.
    if (err instanceof StaleKeysetError) {
      discardStagedSwap(txId);
      return { status: "pending" };
    }
    // Our outputs clashed, not their coins: the next refresh tries again.
    if (isReusedCounter(err)) {
      discardStagedSwap(txId);
      await catchUpAccount(url, unit);
      return { status: "pending" };
    }
    if (isDefiniteRefusal(err)) {
      abandonStagedSwap(txId, failureOf(walletErr));
      return {
        status: "refused",
        reason: txFailure("wallet.svc.coins_refused"),
      };
    }
    store.updateTx(txId, failureOf(walletErr));
    if (unreachable) throw walletErr;
    return { status: "pending" };
  }
}

// A refused receipt leaves the balance: nothing counts or selects its coins
// again, or calls its token taken in. They are not destroyed: the receipt's
// row keeps them as a token the user can hand back to whoever sent it. More
// conservative than CDK, which deletes a refused receive's proofs. A reclaimed
// send is the receipt of its own coins, so its row says so rather than
// suggesting they go back.
function refuseReceipt(
  url: string,
  unit: string,
  receipt: string,
  coins: StoredProof[],
  reason: TxFailure,
): void {
  const store = useWalletStore.getState();
  const secrets = coins.map((p) => p.secret);
  store.removeProofs(url, unit, secrets);
  store.unmarkTokensClaimed(secrets);
  const token = buildToken(url, coins, unit);
  const face = coins.reduce((s, p) => s + p.amount, 0);
  const row = store.history.find((tx) => tx.id === receipt);
  if (row === undefined) {
    recordTx({
      kind: "receive",
      status: "failed",
      amount: face,
      unit,
      mintUrl: url,
      ...reason,
      token,
    });
    return;
  }
  store.updateTx(receipt, {
    status: "failed",
    ...(row.kind === "send" ? txFailure("wallet.svc.reclaim_refused") : reason),
    token,
  });
}

function receiptsOf(coins: StoredProof[]): Set<string> {
  return new Set(
    coins.flatMap((p) => (p.receiptTxId !== undefined ? [p.receiptTxId] : [])),
  );
}

// Close offline receipts none of whose coins this wallet still holds: swapped
// (confirmed) or paid on, or all spent by someone else first. A row still
// holding a swap preview is `reconcile`'s. A reclaimed send whose coins were
// all spent is a payment the recipient redeemed before the reclaim reached the
// mint, so it reads completed, as `settleReclaim` records it when it can ask
// at once. Returns those sends.
function closeReceipts(
  receipts: Set<string>,
  outcome: "swapped" | "spent" = "swapped",
): Set<string> {
  const landed = new Set<string>();
  const state = useWalletStore.getState();
  const stillHeld = new Set<string>();
  const pools = [
    ...Object.values(state.proofs),
    ...Object.values(state.reserved).map((entry) => entry.proofs),
  ];
  for (const pool of pools) {
    for (const proof of pool) {
      if (proof.receiptTxId !== undefined) stillHeld.add(proof.receiptTxId);
    }
  }
  for (const tx of state.history) {
    if (!receipts.has(tx.id) || stillHeld.has(tx.id)) continue;
    if (
      tx.kind === "receive" &&
      tx.status === "pending" &&
      tx.swapPreview === undefined
    ) {
      state.updateTx(
        tx.id,
        outcome === "swapped"
          ? { status: "completed", error: undefined }
          : {
              status: "failed",
              ...txFailure("wallet.svc.already_spent_body"),
            },
      );
    } else if (
      outcome === "spent" &&
      tx.kind === "send" &&
      tx.status === "reclaimed"
    ) {
      state.updateTx(tx.id, { status: "completed" });
      landed.add(tx.id);
    }
  }
  return landed;
}

// The reserved coins went to a recipient or into the mint's hands. An offline
// receipt they came in under is closed once none of its coins is left, or its
// row would read unconfirmed for good: no swap of those coins will ever come.
function spendReserved(txId: string): void {
  const store = useWalletStore.getState();
  const receipts = receiptsOf(store.reserved[txId]?.proofs ?? []);
  store.dropReserved(txId);
  closeReceipts(receipts);
}

// Spending coins a concurrent send reserved would kill its token, so losing
// this race is a retry.
function reserveSwapInputs(
  txId: string,
  mintUrl: string,
  unit: string,
  inputs: StoredProof[],
): void {
  if (!useWalletStore.getState().reserveProofs(txId, mintUrl, unit, inputs)) {
    throw new WalletError(
      "insufficient",
      { key: "wallet.svc.coins_raced" },
      t("wallet.svc.coins_raced_body"),
    );
  }
}

// The mint refused outright, so the inputs are untouched and go back.
function abandonStagedSwap(txId: string, reason: TxFailure): void {
  const store = useWalletStore.getState();
  store.releaseReserved(txId);
  store.updateTx(txId, {
    status: "failed",
    swapPreview: undefined,
    ...reason,
  });
}

// One pass at a time: a pass walks every pending record serially, one round
// trip each, and can run for minutes, so overlapping passes double every round
// trip. Callers join the pass in flight, so an explicit refresh during an
// automatic pass still awaits a real answer.
let reconcileInFlight: Promise<void> | null = null;
let lastReconcileAtMs = 0;

// Bumped by `resetWalletService`. Long operations re-check it after each await
// so an orphaned pass cannot credit money back into a wiped wallet.
let walletEpoch = 0;

// Floor between automatic passes only; an explicit refresh is never throttled.
const RECONCILE_MIN_INTERVAL_MS = 60_000;

// Settle what a previous session, a lost response or a dead zone left hanging:
// paid deposits, unanswered melts and swaps, offline receipts, redeemed sends.
// Safe on resume and on reconnect: spends only by swapping our own coins for
// fresh ones, never credits without the mint, and never throws, since each
// step is best-effort so one dead mint does not block the rest.
export async function reconcile(): Promise<void> {
  if (reconcileInFlight !== null) return reconcileInFlight;
  const epoch = walletEpoch;
  reconcileInFlight = runReconcilePass().finally(() => {
    reconcileInFlight = null;
    // An orphaned pass must not re-arm the throttle a reset cleared.
    if (walletEpoch === epoch) lastReconcileAtMs = Date.now();
  });
  return reconcileInFlight;
}

// Fire-and-forget and throttled. Synchronous so a foreground handler cannot
// await minutes of round trips.
export function reconcileIfDue(): void {
  if (reconcileInFlight !== null) return;
  // A clock moved back counts as due, not as hours of waiting.
  const since = Date.now() - lastReconcileAtMs;
  if (since >= 0 && since < RECONCILE_MIN_INTERVAL_MS) return;
  void reconcile().catch(() => {
    // Offline, or a mint is down. The next trigger tries again.
  });
}

// What a reconcile pass re-checks between its steps. `wiped` guards a write
// after an await: a panic wipe since the pass began. `halted` guards the next
// request too, re-reading the mint network gate each time: a pass can run for
// minutes, and Tor switched on meanwhile must stop its remaining requests
// going out in the clear on iOS. A request already on the wire cannot be
// recalled; its answer is still written.
interface PassGuard {
  wiped: () => boolean;
  halted: () => boolean;
}

// Long: a safety net, not a refresh (what the user sees uses `refreshAccount`).
const STATE_CHECK_INTERVAL_MS = 30 * 60 * 1000;

// Not persisted: a fresh process re-checking once is right.
const lastStateCheckAtMs = new Map<string, number>();

// NUT-07 sweep for proofs spent at the mint with no pending record to follow
// (a swap whose response was lost leaves none), so the next send does not pick
// them and fail. One account per pass, least recently checked, so many mints
// cannot turn a background pass into a burst. Removal only, so it cannot lose
// value; "pending" and replay-claimed proofs are left alone. Storage readiness
// is re-checked because a wipe closes it mid-await.
async function dropSpentProofs(pass: PassGuard): Promise<void> {
  const claimed = secretsAwaitingSwapReplay();
  const accounts = Object.entries(useWalletStore.getState().proofs)
    .map(
      ([key, held]) =>
        [key, held.filter((p) => !claimed.has(p.secret))] as const,
    )
    .filter(([, held]) => held.length > 0);
  if (accounts.length === 0) return;

  const now = Date.now();
  const due = accounts
    .filter(
      ([key]) =>
        now - (lastStateCheckAtMs.get(key) ?? 0) >= STATE_CHECK_INTERVAL_MS,
    )
    .sort(
      ([a], [b]) =>
        (lastStateCheckAtMs.get(a) ?? 0) - (lastStateCheckAtMs.get(b) ?? 0),
    );
  const next = due[0];
  if (next === undefined) return;

  const [key, held] = next;
  lastStateCheckAtMs.set(key, now);
  const { mintUrl, unit } = parseAccountKey(key);
  try {
    if (pass.halted()) return;
    const wallet = await getWallet(mintUrl, unit);
    if (pass.halted()) return;
    const bySecret = new Map(held.map((p) => [p.secret, p]));
    const grouped = await wallet.groupProofsByState(held.map(toProofLike));
    if (pass.wiped()) return;
    const spent = grouped.spent
      .map((p) => bySecret.get(p.secret))
      .filter((p): p is StoredProof => p !== undefined);
    if (spent.length === 0) return;
    useWalletStore.getState().removeProofs(
      mintUrl,
      unit,
      spent.map((p) => p.secret),
    );
    closeReceipts(receiptsOf(spent), "spent");
  } catch {
    // Unreachable or no NUT-07: the next pass tries again.
  }
}

// Each replay costs up to two round trips (NUT-19, then NUT-09). Nothing is
// dropped: leftovers go first next pass, and passes run at most once a minute.
const MAX_SWAP_REPLAYS_PER_PASS = 4;

// Recover a swap whose answer never arrived. A melt or deposit can ask its
// quote; a swap cannot, so the preview persisted before the request left (the
// exact request plus the blinding factors) is the only way back:
//   NUT-19  resend the same request. A caching mint returns the same
//           signatures; one that never saw it processes it fresh, also correct.
//   NUT-09  on refusal, ask whether it signed these blinded messages; the
//           stored blinding factors unblind them, deterministic or not.
// Neither answering means the swap did not happen.
//
// Replay only while every input is still ours: an in-doubt token stays
// spendable and may have been handed on, and a mint that never saw the first
// request would process the replay fresh and kill the new holder's token.
// Otherwise NUT-09 alone asks whether the swap happened without making it.
async function replayLostSwap(tx: WalletTx, pass: PassGuard): Promise<void> {
  const store = useWalletStore.getState();
  const preview = rebuildSwapPreview(tx.swapPreview);
  if (preview === null) {
    // Unreadable preview: a partial replay would be a fresh spend. Release the
    // inputs; `dropSpentProofs` catches them if the mint spent them.
    store.releaseReserved(tx.id);
    store.updateTx(tx.id, {
      status: "failed",
      swapPreview: undefined,
      ...txFailure("wallet.svc.swap_unreadable"),
    });
    return;
  }

  const wallet = await getWallet(tx.mintUrl, tx.unit);
  if (pass.halted()) return;
  // Settled, or started again in this process, since the pass read history.
  const live = useWalletStore.getState().history.find((t) => t.id === tx.id);
  if (
    swapsInFlight.has(tx.id) ||
    live?.status !== "pending" ||
    live.swapPreview === undefined
  ) {
    return;
  }

  // A nutzap's inputs are locked to our key, so none can have been handed on.
  const replayable = tx.kind === "nutzap-in" || swapInputsHeld(tx, preview);
  // The replay met 11003: whatever NUT-09 finds may be an older swap's
  // outputs, re-derived from a reused counter, rather than this one's.
  let clashed = false;
  if (replayable) {
    try {
      const result = await wallet.completeSwap(preview);
      if (pass.wiped()) return;
      settleReplayedSwap(tx, preview, result.keep, result.send);
      return;
    } catch (err) {
      // Only the mint's own refusal moves on. No signal, a 5xx, a rate limit
      // or a proxy's page says nothing about the swap: the preview stays for
      // the next pass. Nor does "pending": the mint is still working on it.
      if (!isMintRefusal(err) || isPendingRefusal(err)) throw err;
      clashed = isReusedCounter(err);
    }
  }

  if (pass.halted()) return;
  let recovered: SendResponse = { keep: [], send: [] };
  if (!advertisesNoRestore(tx.mintUrl)) {
    try {
      recovered = await restoreSwapOutputs(wallet, preview);
    } catch (err) {
      // Refused, or no NUT-09 after all: nothing to restore. Anything else
      // is retried.
      if (!isMintRefusal(err) && !isRestoreMissing(err)) throw err;
    }
  }
  if (pass.wiped()) return;

  // Unspent inputs prove the swap never happened, whatever NUT-09 returned.
  const neverHappened =
    clashed && !(await anyInputSpent(wallet, preview.inputs));
  if (pass.wiped()) return;
  if (neverHappened) {
    await catchUpAccount(tx.mintUrl, tx.unit);
    if (pass.wiped()) return;
  }

  if (
    !neverHappened &&
    (recovered.keep.length > 0 || recovered.send.length > 0)
  ) {
    settleReplayedSwap(tx, preview, recovered.keep, recovered.send);
    return;
  }

  // A receive whose coins are stored here: the receive stands and only the
  // in-flight claim goes. A refresh swaps or refuses those coins as its own
  // receipt, which is where a refusal keeps the token for the user.
  if (
    tx.kind === "receive" &&
    tokenWasStored(preview.inputs.map((p) => p.secret))
  ) {
    store.updateTx(tx.id, { swapPreview: undefined, error: undefined });
    return;
  }

  // A nutzap the mint never signed for: nothing moved, so no row, and the
  // event is not tried again, unless only our outputs clashed.
  if (tx.kind === "nutzap-in" && tx.nutzapEventId !== undefined) {
    store.removeTx(tx.id);
    if (!neverHappened) {
      store.markNutzapSettled(
        tx.nutzapEventId,
        Math.floor(tx.createdAtMs / 1000),
      );
    }
    return;
  }

  // Never signed, so the swap did not complete. Inputs go back; their state is
  // for `dropSpentProofs`.
  store.releaseReserved(tx.id);
  store.updateTx(tx.id, {
    status: "failed",
    swapPreview: undefined,
    ...txFailure("wallet.svc.swap_lost"),
  });
}

// Every input is in the spendable pool or reserved to this swap.
function swapInputsHeld(tx: WalletTx, preview: SwapPreview): boolean {
  const state = useWalletStore.getState();
  const held = new Set(
    (state.proofs[accountKey(tx.mintUrl, tx.unit)] ?? []).map((p) => p.secret),
  );
  for (const proof of state.reserved[tx.id]?.proofs ?? []) {
    held.add(proof.secret);
  }
  return preview.inputs.every((input) => held.has(input.secret));
}

// NUT-07. A swap is atomic, so one spent input is the mint having taken them.
async function anyInputSpent(
  wallet: Wallet,
  inputs: ProofLike[],
): Promise<boolean> {
  const grouped = await wallet.groupProofsByState(inputs);
  return grouped.spent.length > 0;
}

// `markClaimed` keys on one of the token's secrets.
function tokenWasStored(secrets: string[]): boolean {
  const claimed = new Set(useWalletStore.getState().claimedTokens);
  return secrets.some((secret) => claimed.has(secret));
}

// NUT-09 for a preview's exact blinded messages: one request, not the gap-limit
// seed scan `batchRestore` does.
async function restoreSwapOutputs(
  wallet: Wallet,
  preview: SwapPreview,
): Promise<SendResponse> {
  const outputs = swapPreviewOutputs(preview);
  const keepCount = swapPreviewKeepCount(preview);
  // Each output names its keyset; `SwapPreview.keysetId` goes in cashu-ts 5.
  const keysetIds = [...new Set(outputs.map((o) => o.blindedMessage.id))];
  // Keys first: an inactive keyset arrives without them, and failing after the
  // restore would read as "no NUT-09" and discard the outputs.
  try {
    await wallet.ensureOperableKeysets(keysetIds);
  } catch (err) {
    if (isMintSilent(err)) {
      throw new WalletError("offline", { key: "wallet.svc.keyset_unknown" });
    }
    // The mint disowns the keyset the outputs name, so it signed none.
    return { keep: [], send: [] };
  }
  const response = await wallet.mint.restore({
    outputs: outputs.map((output) => output.blindedMessage),
  });

  // The mint returns only the subset it recognizes: pair by blinded message.
  const indexByBlinded = new Map(
    outputs.map((output, index) => [output.blindedMessage.B_, index]),
  );
  const keep: Proof[] = [];
  const send: Proof[] = [];
  response.outputs.forEach((output, position) => {
    const index = indexByBlinded.get(output.B_);
    const signature = response.signatures[position];
    if (index === undefined || signature === undefined) return;
    const target = outputs[index];
    if (target === undefined) return;
    const keyset = wallet.getKeyset(target.blindedMessage.id);
    // `swapPreviewOutputs` lays keeps out first. The rest are the send half,
    // locked to a nutzap's recipient or ours, which `settleReplayedSwap`
    // decides by the row.
    if (index < keepCount) keep.push(target.toProof(signature, keyset));
    else send.push(target.toProof(signature, keyset));
  });
  return { keep, send };
}

// A send whose token holds coins our swap just spent is dead (the value came
// back through the swap). Fail it rather than let `reconcile` read it as
// redeemed, and return the rest of its reservation.
function voidSendsSpentBySwap(spent: Set<string>): void {
  const store = useWalletStore.getState();
  for (const [txId, entry] of Object.entries(store.reserved)) {
    if (!entry.proofs.some((p) => spent.has(p.secret))) continue;
    const send = store.history.find((t) => t.id === txId);
    if (send?.kind !== "send") continue;
    const { mintUrl, unit } = parseAccountKey(entry.account);
    store.dropReserved(txId);
    const rest = entry.proofs.filter((p) => !spent.has(p.secret));
    store.addProofs(mintUrl, unit, rest);
    // The recipient still holds these in the token, as after a reclaim, so
    // they are spent last and swapped by the next refresh.
    store.markUnverified(
      mintUrl,
      unit,
      rest.map((p) => p.secret),
      txId,
    );
    // The send is their receipt now, so one they came in under has none left.
    closeReceipts(receiptsOf(rest));
    // The token is dead, so the row offers nothing to copy.
    store.updateTx(txId, {
      status: "failed",
      ...txFailure("wallet.svc.send_spent_by_swap"),
      token: undefined,
    });
  }
}

function settleReplayedSwap(
  tx: WalletTx,
  preview: SwapPreview,
  keep: Proof[],
  send: Proof[],
): void {
  const store = useWalletStore.getState();
  // A refresh's swap of one receipt, answered late: that receipt is settled.
  const receipts = receiptsOf(store.reserved[tx.id]?.proofs ?? []);
  // The inputs are definitively spent; any copy still held (offline-stored or
  // reserved) would count the value twice.
  const spent = preview.inputs.map((p) => p.secret);
  store.removeProofs(tx.mintUrl, tx.unit, spent);
  store.dropReserved(tx.id);
  voidSendsSpentBySwap(new Set(spent));
  // Only a nutzap's send half is locked to someone else. A melt's swap-down
  // also splits into keep and send, and both halves are ours.
  const locked = tx.kind === "nutzap-out" ? send : [];
  const ours = tx.kind === "nutzap-out" ? keep : [...keep, ...send];
  if (ours.length > 0) {
    creditProofs(tx.mintUrl, tx.unit, ours, { verified: true });
  }
  closeReceipts(receipts);
  const received = ours.reduce((sum, p) => sum + p.amount.toNumber(), 0);

  if (locked.length > 0) {
    // Outputs locked to a nutzap recipient: keep the token pending until the
    // nutzap pass sees it redeemed.
    store.updateTx(tx.id, {
      swapPreview: undefined,
      token: buildToken(
        tx.mintUrl,
        locked.map((p) => toStoredProof(p, { verified: true })),
        tx.unit,
      ),
      ...txFailure("wallet.svc.locked_undelivered"),
    });
    return;
  }

  // As `markClaimed` does for a claim answered live, so the chat card and a
  // second Receive see the token as taken in. The preview keeps the token's
  // order, so its first input is the token's first proof.
  const first = preview.inputs[0]?.secret;
  if (tx.kind === "receive" && first !== undefined) {
    store.markTokenClaimed(first);
  }
  // Stops the next subscription redeeming a zap already banked.
  if (tx.nutzapEventId !== undefined) {
    store.markNutzapSettled(
      tx.nutzapEventId,
      Math.floor(tx.createdAtMs / 1000),
    );
  }
  store.updateTx(tx.id, {
    status: "completed",
    swapPreview: undefined,
    error: undefined,
    ...(received > 0 ? { amount: received } : {}),
  });
}

// A pass already runs on every network return and at most once a minute, and
// two accounts clear a normal user's one or two mints in one pass while
// keeping a pass short.
const MAX_AUTO_REDEEM_ACCOUNTS_PER_PASS = 2;

// Accounts holding a receipt a refresh would swap, oldest receipt first. Not
// coins a replay has claimed, and not receipts worth no more than their fee,
// which would earn a state check every pass and never a swap.
function accountsToRedeem(): string[] {
  const state = useWalletStore.getState();
  const claimed = secretsAwaitingSwapReplay();
  const due: { account: string; oldest: number }[] = [];
  for (const [account, proofs] of Object.entries(state.proofs)) {
    const fees =
      state.mints[parseAccountKey(account).mintUrl]?.feePpkByKeysetId;
    const receipts = groupByReceipt(
      proofs.filter((p) => p.verified !== true && !claimed.has(p.secret)),
    );
    const swappable = [...receipts.values()].filter(
      (coins) =>
        coins.reduce((s, p) => s + p.amount, 0) > feeForProofs(coins, fees),
    );
    if (swappable.length === 0) continue;
    due.push({
      account,
      oldest: Math.min(...swappable.map(oldestOf)),
    });
  }
  return due
    .sort((a, b) => a.oldest - b.oldest)
    .slice(0, MAX_AUTO_REDEEM_ACCOUNTS_PER_PASS)
    .map((d) => d.account);
}

async function runReconcilePass(): Promise<void> {
  if (!isWalletStorageReady()) return;
  if (mintNetworkBlock() !== null) return;

  const epoch = walletEpoch;
  const wiped = (): boolean => walletEpoch !== epoch || !isWalletStorageReady();
  const pass: PassGuard = {
    wiped,
    halted: () => wiped() || mintNetworkBlock() !== null,
  };
  const state = useWalletStore.getState();

  // Deposits paid while the app was shut.
  for (const tx of state.history) {
    if (tx.kind !== "mint" || tx.status !== "pending" || !tx.quoteId) continue;
    if (pass.halted()) return;
    try {
      await claimLightningDeposit(tx.mintUrl, tx.unit, tx.quoteId);
    } catch {
      // Still unpaid, or the mint is unreachable. Left pending for next time.
    }
  }

  // Unanswered melts: if paid, the change is signed against blanks only this
  // device can unblind.
  for (const seen of state.history) {
    if (seen.kind !== "melt" || seen.status !== "pending") continue;
    // Read again: the deposits above take seconds, long enough for a melt
    // that was in flight when the pass began to settle or gain its blanks.
    const tx = useWalletStore.getState().history.find((t) => t.id === seen.id);
    if (tx?.status !== "pending") continue;
    // Its answer is not late, it is still on its way.
    if (meltsInFlight.has(tx.id)) continue;
    // No blanks means it died before its request: the mint never saw it.
    if (tx.meltOutputs === undefined) {
      useWalletStore.getState().releaseReserved(tx.id);
      useWalletStore.getState().updateTx(tx.id, {
        status: "failed",
        ...txFailure("wallet.svc.mint_did_not_pay"),
      });
      continue;
    }
    if (!tx.quoteId) continue;
    if (pass.halted()) return;
    try {
      await recoverMeltChange(tx);
    } catch {
      // Still unknown, or the mint is unreachable. The blanks stay put.
    }
  }

  // Unanswered swaps, before the send check: until replayed, their value is
  // unaccounted for, not merely mislabeled.
  let replayed = 0;
  for (const tx of state.history) {
    if (tx.status !== "pending" || tx.swapPreview === undefined) continue;
    if (swapsInFlight.has(tx.id)) continue;
    if (replayed >= MAX_SWAP_REPLAYS_PER_PASS) break;
    if (pass.halted()) return;
    replayed += 1;
    try {
      await replayLostSwap(tx, pass);
    } catch {
      // The preview stays; the next pass asks again.
    }
  }

  // Offline receipts, redeemed without waiting for the user: until swapped,
  // the sender (or anyone who read the token in a public channel) can still
  // spend them first. After the replays, which settle staged receipts.
  for (const account of accountsToRedeem()) {
    if (pass.halted()) return;
    const { mintUrl, unit } = parseAccountKey(account);
    try {
      await refreshAccount(mintUrl, unit, { cachedKeys: true });
    } catch {
      // Unreachable, or the gate closed: the next pass tries again.
    }
  }

  // Sends and melts the recipient has redeemed: close them rather than offer a
  // reclaim the mint would refuse. Swaps and locks are skipped: their inputs
  // are spent because the swap happened, and only the replay can recover the
  // outputs. Likewise a send touching replay-claimed coins, where "spent" may
  // mean our own swap took them. Read fresh: a replay above may already have
  // failed a send, and confirming on the stale snapshot would overwrite it.
  const awaitingReplay = secretsAwaitingSwapReplay();
  const current = useWalletStore.getState();
  for (const [txId, entry] of Object.entries(current.reserved)) {
    const tx = current.history.find((t) => t.id === txId);
    if (!tx || tx.status !== "pending") continue;
    if (tx.kind === "swap" || tx.kind === "nutzap-out") continue;
    if (tx.swapPreview !== undefined || meltsInFlight.has(txId)) continue;
    // Only recoverMeltChange closes a melt with blanks: it reads the change.
    if (tx.meltOutputs !== undefined) continue;
    if (entry.proofs.some((p) => awaitingReplay.has(p.secret))) continue;
    if (pass.halted()) return;
    try {
      const wallet = await getWallet(tx.mintUrl, tx.unit);
      const grouped = await wallet.groupProofsByState(
        entry.proofs.map(toProofLike),
      );
      if (pass.wiped()) return;
      // Reclaimed or settled while the mint was answering.
      if (useWalletStore.getState().reserved[txId] === undefined) continue;
      if (grouped.spent.length === entry.proofs.length) confirmSend(txId);
    } catch {
      // Unreachable mint: leave the reservation alone.
    }
  }

  // Undelivered locked nutzaps (relay refused the kind 9321 and no transport
  // carried the token) are pending and deliberately not reclaimable. They have
  // no reservation, so the loop above misses them. Close each once the
  // recipient redeems (possibly via the outbox days later), or the sender's
  // Pending list shows a payment that landed.
  for (const tx of state.history) {
    if (tx.kind !== "nutzap-out" || tx.status !== "pending") continue;
    if (tx.token === undefined || state.reserved[tx.id] !== undefined) continue;
    if (pass.halted()) return;
    try {
      const info = decodeToken(
        tx.token,
        selectKeysetRefs(useWalletStore.getState()),
      );
      if (!info) continue;
      const wallet = await getWallet(tx.mintUrl, tx.unit);
      const grouped = await wallet.groupProofsByState(info.token.proofs);
      if (grouped.spent.length === info.token.proofs.length) {
        useWalletStore
          .getState()
          .updateTx(tx.id, { status: "completed", error: undefined });
      }
    } catch {
      // Unreachable mint, or a token we can no longer parse. Try again later.
    }
  }

  // Last, so the targeted walks above resolve what they can first.
  if (!pass.halted()) await dropSpentProofs(pass);
}

// ---- Lightning: deposit (mint) ----

export interface LightningDeposit {
  txId: string;
  quoteId: string;
  invoice: string;
  amount: number;
  unit: string;
  mintUrl: string;
  expiresAtMs?: number;
}

// Ask the mint for a bolt11 invoice whose payment mints ecash (NUT-04): the only
// way value enters without somebody handing over a token.
export async function createLightningDeposit(params: {
  amount: number;
  mintUrl: string;
  unit?: string;
  description?: string;
}): Promise<LightningDeposit> {
  assertUnlocked();
  assertMintNetworkAllowed();
  const unit = params.unit ?? "sat";
  const url = normalizeMintUrl(params.mintUrl);
  const amount = Math.floor(params.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new WalletError("insufficient", {
      key: "wallet.svc.amount_positive",
    });
  }

  const wallet = await getWallet(url, unit);
  requireNut(url, 4, t("wallet.svc.issue_against_invoice"));

  let quote: MintQuoteBolt11Response;
  try {
    quote = await wallet.createMintQuoteBolt11(amount, params.description);
  } catch (err) {
    throw asWalletError(err, "mint-error");
  }

  const txId = newTxId();
  useWalletStore.getState().addTx({
    id: txId,
    kind: "mint",
    status: "pending",
    amount,
    unit,
    mintUrl: url,
    createdAtMs: Date.now(),
    updatedAtMs: Date.now(),
    quoteId: quote.quote,
    invoice: quote.request,
    memo: params.description,
    counterparty: hostOf(url),
  });

  return {
    txId,
    quoteId: quote.quote,
    invoice: quote.request,
    amount,
    unit,
    mintUrl: url,
    expiresAtMs:
      typeof quote.expiry === "number" ? quote.expiry * 1000 : undefined,
  };
}

// The deposit sheet's poll and `reconcile` can overlap on one quote. The mint
// issues against one claim and refuses the other, and the loser's outputs would
// overwrite the winner's record. The second caller gets "still unpaid".
const claimsInFlight = new Set<string>();

// Mint the proofs once the invoice is paid. Throws while unpaid, so callers
// poll or leave it to `reconcile`.
export async function claimLightningDeposit(
  mintUrl: string,
  unit: string,
  quoteId: string,
): Promise<number> {
  assertUnlocked();
  assertMintNetworkAllowed();
  if (claimsInFlight.has(quoteId)) {
    throw new WalletError("offline", { key: "wallet.svc.invoice_unpaid" });
  }
  claimsInFlight.add(quoteId);
  try {
    return await claimLightningDepositOnce(mintUrl, unit, quoteId);
  } finally {
    claimsInFlight.delete(quoteId);
  }
}

async function claimLightningDepositOnce(
  mintUrl: string,
  unit: string,
  quoteId: string,
): Promise<number> {
  const url = normalizeMintUrl(mintUrl);
  const store = useWalletStore.getState();
  const epoch = walletEpoch;
  const tx = store.history.find(
    (t) => t.quoteId === quoteId && t.kind === "mint",
  );
  if (!tx)
    throw new WalletError("mint-error", { key: "wallet.svc.unknown_deposit" });

  const wallet = await getWallet(url, unit);
  let quote: MintQuoteBolt11Response;
  try {
    quote = await wallet.checkMintQuoteBolt11(quoteId);
  } catch (err) {
    throw asWalletError(err, "mint-error");
  }
  assertSameWallet(epoch);

  // NUT-04: UNPAID -> PAID -> ISSUED; only PAID mints, once. ISSUED with
  // stored outputs is a lost answer; without them the transaction just closes.
  if (quote.state === "ISSUED") {
    if (tx.mintOutputs !== undefined) {
      return recoverMintOutputs(wallet, tx, quote);
    }
    // Credited already, by `reconcile` when the app came back from the wallet
    // that paid it. Reported, so the deposit sheet still waiting shows it.
    if (tx.status === "completed") {
      return tx.errorKey === "wallet.svc.mint_lost" ? 0 : tx.amount;
    }
    store.updateTx(tx.id, { status: "completed" });
    return 0;
  }
  if (quote.state !== "PAID") {
    const expired =
      typeof quote.expiry === "number" && quote.expiry * 1000 < Date.now();
    if (expired) {
      store.updateTx(tx.id, {
        status: "expired",
        ...txFailure("wallet.svc.invoice_expired_before"),
      });
      throw new WalletError("mint-error", {
        key: "wallet.svc.invoice_expired",
      });
    }
    throw new WalletError("offline", { key: "wallet.svc.invoice_unpaid" });
  }

  // Outputs on disk before the request, so the ISSUED branch can replay a lost
  // response.
  let preview: MintPreview<MintQuoteBolt11Response>;
  try {
    preview = await wallet.prepareMint("bolt11", tx.amount, quote);
  } catch (err) {
    throw asWalletError(err, "mint-error");
  }
  assertSameWallet(epoch);
  store.updateTx(tx.id, {
    mintOutputs: preview.outputData.map((output) =>
      OutputData.serialize(output),
    ),
  });
  let proofs: Proof[];
  try {
    proofs = await wallet.completeMint(preview);
  } catch (err) {
    // The quote stays PAID, so the next claim tries again with fresh outputs.
    if (isReusedCounter(err)) await catchUpAccount(url, unit);
    if (walletReplaced(epoch)) throw lockedError();
    const walletErr = asWalletError(err, "mint-error");
    store.updateTx(tx.id, failureOf(walletErr));
    throw walletErr;
  }
  assertSameWallet(epoch);
  creditProofs(url, unit, proofs, { verified: true });
  const minted = proofs.reduce((s, p) => s + p.amount.toNumber(), 0);
  store.updateTx(tx.id, {
    status: "completed",
    amount: minted,
    mintOutputs: undefined,
  });
  return minted;
}

// Rebuild an ISSUED deposit this device never received: NUT-19 replay, then
// NUT-09. If neither answers it closes with a note; the mint's answer will not
// change, and a phrase restore still reaches deterministic outputs.
async function recoverMintOutputs(
  wallet: Wallet,
  tx: WalletTx,
  quote: MintQuoteBolt11Response,
): Promise<number> {
  const store = useWalletStore.getState();
  const epoch = walletEpoch;
  let outputs: OutputData[];
  try {
    outputs = (tx.mintOutputs as SerializedOutputData[]).map((entry) =>
      OutputData.deserialize(entry),
    );
  } catch {
    outputs = [];
  }
  const keysetId = outputs[0]?.blindedMessage.id;
  if (outputs.length === 0 || keysetId === undefined) {
    store.updateTx(tx.id, {
      status: "completed",
      mintOutputs: undefined,
      ...txFailure("wallet.svc.mint_lost"),
    });
    return 0;
  }

  let proofs: Proof[] = [];
  try {
    proofs = await wallet.completeMint({
      method: "bolt11",
      payload: {
        quote: quote.quote,
        outputs: outputs.map((output) => output.blindedMessage),
      },
      outputData: outputs,
      keysetId,
      quote,
    });
  } catch (err) {
    // Only the mint's own refusal (20002, already issued, from a mint
    // without NUT-19) moves on; anything else is retried next pass with the
    // outputs kept, as is a "pending" the mint is still working through.
    if (!isMintRefusal(err) || isPendingRefusal(err)) throw err;
  }

  if (proofs.length === 0 && !advertisesNoRestore(tx.mintUrl)) {
    try {
      const response = await wallet.mint.restore({
        outputs: outputs.map((output) => output.blindedMessage),
      });
      const byBlinded = new Map(
        outputs.map((output) => [output.blindedMessage.B_, output]),
      );
      // The keyset may have rotated since the outputs were built. One the
      // mint disowns leaves nothing it returned to rebuild.
      let keysKnown = true;
      try {
        await wallet.ensureOperableKeysets([keysetId]);
      } catch (err) {
        if (isMintSilent(err)) throw err;
        keysKnown = false;
      }
      persistMintSnapshot(tx.mintUrl, tx.unit, wallet);
      if (keysKnown) {
        const keyset = wallet.getKeyset(keysetId);
        response.outputs.forEach((output, position) => {
          const target = byBlinded.get(output.B_);
          const signature = response.signatures[position];
          if (target !== undefined && signature !== undefined) {
            proofs.push(target.toProof(signature, keyset));
          }
        });
      }
    } catch (err) {
      // Refused, or no NUT-09 after all; anything else is retried.
      if (!isMintRefusal(err) && !isRestoreMissing(err)) throw err;
    }
  }

  assertSameWallet(epoch);
  const minted = proofs.reduce((sum, p) => sum + p.amount.toNumber(), 0);
  if (minted > 0) {
    creditProofs(tx.mintUrl, tx.unit, proofs, { verified: true });
  }
  store.updateTx(tx.id, {
    status: "completed",
    mintOutputs: undefined,
    ...(minted > 0
      ? { amount: minted, error: undefined }
      : txFailure("wallet.svc.mint_lost")),
  });
  return minted;
}

// ---- Lightning: withdraw (melt) ----

// cashu-ts's documented `MeltChangeError` recovery: resolve every keyset in the
// signatures (a mint may sign across several), then rebuild from the blanks.
// Empty is not a failed melt; the caller keeps the blanks for
// `recoverMeltChange`.
async function rebuildMeltChange(
  wallet: Wallet,
  mintUrl: string,
  unit: string,
  err: MeltChangeError,
): Promise<Proof[]> {
  const signatures = err.quote.change ?? [];
  if (signatures.length === 0) return [];
  try {
    await wallet.ensureOperableKeysets(signatures.map((sig) => sig.id));
  } catch {
    // Keys that landed are kept; the rebuild decides.
  }
  // Explicit calls emit no `keychainUpdated`, so persist here.
  persistMintSnapshot(mintUrl, unit, wallet);
  try {
    return wallet.createMeltChangeProofs(err.outputData, signatures);
  } catch {
    // Bad DLEQ or mismatched count: only a NUT-09 restore can help.
    return [];
  }
}

// Settle a melt whose response was lost, from the blanks saved before the
// request. Only the mint knows whether the invoice was paid, so ask its quote:
//   PAID    rebuild and credit the change, drop the spent reservation.
//   UNPAID  never happened; release the reservation.
//   PENDING still routing; leave it.
async function recoverMeltChange(tx: WalletTx): Promise<void> {
  if (!tx.quoteId) return;
  const store = useWalletStore.getState();
  const epoch = walletEpoch;
  const wallet = await getWallet(tx.mintUrl, tx.unit);
  const quote = await wallet.checkMeltQuoteBolt11(tx.quoteId);
  if (walletReplaced(epoch)) return;
  // Started in this process after the pass read the history.
  if (meltsInFlight.has(tx.id)) return;

  if (quote.state === "PENDING") return;

  if (quote.state === "UNPAID") {
    store.releaseReserved(tx.id);
    store.updateTx(tx.id, {
      status: "failed",
      ...txFailure("wallet.svc.mint_did_not_pay"),
      meltOutputs: undefined,
    });
    return;
  }

  // PAID.
  let recovered = 0;
  const signatures = quote.change ?? [];
  if (signatures.length > 0 && Array.isArray(tx.meltOutputs)) {
    try {
      const outputs = (tx.meltOutputs as SerializedOutputData[]).map((entry) =>
        OutputData.deserialize(entry),
      );
      // The change was signed when the mint paid, possibly under a keyset
      // newer than the snapshot. Fetch those keys first, or recoverable change
      // is written off for want of a key fetch.
      try {
        await wallet.ensureOperableKeysets(signatures.map((sig) => sig.id));
        persistMintSnapshot(tx.mintUrl, tx.unit, wallet);
      } catch (err) {
        // Pending while the mint is silent, as on the live path; a keyset it
        // says it lacks is final and closes below.
        if (isMintSilent(err)) return;
      }
      if (walletReplaced(epoch)) return;
      const change = wallet.createMeltChangeProofs(outputs, signatures);
      if (change.length > 0) {
        creditProofs(tx.mintUrl, tx.unit, change, { verified: true });
        recovered = change.reduce((sum, p) => sum + p.amount.toNumber(), 0);
      }
    } catch {
      // Bad blanks: the payment still succeeded, so close anyway.
    }
  }

  // What the inputs paid beyond the invoice, as the live path counts it. The
  // change also returns the inputs' overage, so the reserve less the change
  // would understate it.
  const inputs = useWalletStore
    .getState()
    .reserved[tx.id]?.proofs.reduce((sum, p) => sum + p.amount, 0);
  spendReserved(tx.id);
  store.updateTx(tx.id, {
    status: "completed",
    error: undefined,
    meltOutputs: undefined,
    ...(inputs !== undefined
      ? { fee: Math.max(0, inputs - recovered - tx.amount) }
      : recovered > 0
        ? { fee: Math.max(0, (tx.fee ?? 0) - recovered) }
        : {}),
  });
}

export interface MeltQuote {
  quoteId: string;
  mintUrl: string;
  unit: string;
  // Amount the invoice pays out.
  amount: number;
  // Routing reserve the mint holds back; any unused part comes back as change.
  feeReserve: number;
  // What leaves the wallet in the worst case.
  total: number;
  invoice: string;
  expiresAtMs?: number;
  // The mint's quote verbatim for `prepareMelt`. Holds Amount objects, so it
  // does not survive a restart; re-quoting is right anyway, since fee reserves
  // and invoice expiry both move.
  raw: MeltQuoteBolt11Response;
}

// The fee reserve is an upper bound (unused routing returns as change), so the
// UI shows it as "up to".
export async function quoteLightningWithdrawal(params: {
  invoice: string;
  mintUrl: string;
  unit?: string;
}): Promise<MeltQuote> {
  assertUnlocked();
  assertMintNetworkAllowed();
  const unit = params.unit ?? "sat";
  const url = normalizeMintUrl(params.mintUrl);
  const invoice = bareInvoice(params.invoice);
  if (invoice === null) {
    throw new WalletError(
      "invalid-invoice",
      { key: "wallet.svc.not_an_invoice" },
      t("wallet.svc.not_an_invoice_body"),
    );
  }
  // An earlier payment of it may still go through, and the user was told not
  // to pay it again until the mint says.
  const inDoubt = useWalletStore
    .getState()
    .history.some(
      (tx) =>
        tx.kind === "melt" &&
        tx.status === "pending" &&
        tx.invoice?.toLowerCase() === invoice,
    );
  if (inDoubt) {
    throw new WalletError(
      "mint-error",
      { key: "wallet.svc.lock_in_doubt" },
      t("wallet.svc.payment_in_doubt_body"),
      { inDoubt: true },
    );
  }

  const wallet = await getWallet(url, unit);
  requireNut(url, 5, t("wallet.svc.pay_invoice"));

  let quote: MeltQuoteBolt11Response;
  try {
    quote = await wallet.createMeltQuoteBolt11(invoice);
  } catch (err) {
    throw asWalletError(err, "mint-error");
  }

  const amount = quote.amount.toNumber();
  const feeReserve = quote.fee_reserve.toNumber();
  const total = amount + feeReserve;

  const balance = (
    useWalletStore.getState().proofs[accountKey(url, unit)] ?? []
  ).reduce((s, p) => s + p.amount, 0);
  if (balance < total) {
    throw new WalletError("insufficient", {
      key: "wallet.svc.invoice_needs",
      vars: {
        total: amountParts(total, unit).amount,
        unit: unitLabel(unit),
        balance: amountParts(balance, unit).amount,
      },
    });
  }

  return {
    quoteId: quote.quote,
    mintUrl: url,
    unit,
    amount,
    feeReserve,
    total,
    invoice,
    expiresAtMs:
      typeof quote.expiry === "number" ? quote.expiry * 1000 : undefined,
    raw: quote,
  };
}

interface MeltSelection {
  selected: StoredProof[];
  // What actually leaves the wallet; selectors over-select, so not `quote.total`.
  total: number;
}

// cashu-ts's selector first, over the verified coins before all of them, since
// the mint checks every input at once and one it never confirmed only raises
// the failure odds. Ours is the cold-cache fallback.
function selectForMelt(
  wallet: Wallet,
  quote: MeltQuote,
  available: StoredProof[],
): MeltSelection {
  let selected: StoredProof[];
  try {
    const chosen = verifiedFirst(
      available,
      (pool) =>
        wallet.selectProofsToSend(pool.map(toProofLike), quote.total, true)
          .send,
    );
    selected = matchStored(available, chosen);
    // `matchStored` drops unmapped proofs, which would under-fund the melt.
    if (
      selected.length !== chosen.length ||
      selected.reduce((s, p) => s + p.amount, 0) < quote.total
    ) {
      throw new Error("melt selection did not map back to stored proofs");
    }
  } catch {
    const fallback = selectProofsForAmount(
      available,
      quote.total,
      storedMint(quote.mintUrl)?.feePpkByKeysetId,
    );
    if (!fallback) {
      throw new WalletError("insufficient", {
        key: "wallet.svc.insufficient_for_invoice",
      });
    }
    selected = fallback.selected;
  }
  return {
    selected,
    total: selected.reduce((sum, p) => sum + p.amount, 0),
  };
}

// Overshoot worth breaking up first. Ten percent is roughly where other wallets
// draw the line; the floor (in the account's unit) skips amounts too small to
// matter.
const MELT_SWAPDOWN_PERCENT = 10;
const MELT_SWAPDOWN_MIN_OVERAGE = 16;

// Swap an oversized selection down before the melt. No value is at stake:
// `prepareMelt` sizes the NUT-08 blanks from the actual overage, so the excess
// returns as change regardless. Time is: the reservation holds every input for
// minutes of routing, so paying 100 from a single 512 and walking into a dead
// zone leaves 412 nobody can be handed. Best effort, and the give-up rules are
// what make it safe in front of a confirmed payment:
//   nothing sent   melt with the original selection (slow success, not a
//                  failure).
//   request sent   the mint may have taken the inputs and spending them again
//                  would be a guess, so fail and let `reconcile` settle the
//                  swap; a retry picks up whatever it decided.
async function swapDownForMelt(
  wallet: Wallet,
  quote: MeltQuote,
  selection: MeltSelection,
): Promise<MeltSelection> {
  const overage = selection.total - quote.total;
  if (overage < MELT_SWAPDOWN_MIN_OVERAGE) return selection;
  if (overage * 100 < quote.total * MELT_SWAPDOWN_PERCENT) return selection;

  const store = useWalletStore.getState();
  const epoch = walletEpoch;
  const txId = newTxId();
  let staged = false;
  let result: SendResponse;
  const offered = new Set(selection.selected.map((p) => p.secret));
  let spending = 0;
  try {
    const online = await getWallet(quote.mintUrl, quote.unit);
    const { preview, stored } = await prepareRecoverableSwap(online, () =>
      online.prepareSwapToSend(
        quote.total,
        selection.selected.map(toProofLike),
        { includeFees: true },
      ),
    );
    assertSameWallet(epoch);
    // Only what the swap spends; the rest never leaves the pool.
    const inputs = matchStored(selection.selected, preview.inputs);
    if (inputs.length !== preview.inputs.length) return selection;
    try {
      reserveSwapInputs(txId, quote.mintUrl, quote.unit, inputs);
    } catch {
      // Raced by another payment; nothing sent, the melt's reservation reports it.
      return selection;
    }
    spending = inputs.reduce((sum, p) => sum + p.amount, 0);
    store.addTx({
      id: txId,
      kind: "swap",
      status: "pending",
      amount: spending,
      unit: quote.unit,
      mintUrl: quote.mintUrl,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      swapPreview: stored,
    });
    staged = true;
    result = await completeSwapInFlight(online, txId, preview);
    assertSameWallet(epoch);
  } catch (err) {
    if (walletReplaced(epoch)) throw lockedError();
    if (!staged) {
      store.releaseReserved(txId);
      return selection;
    }
    // Nothing moved, so this is the "nothing sent" case after all.
    if (err instanceof StaleKeysetError) {
      discardStagedSwap(txId);
      return selection;
    }
    if (isReusedCounter(err)) {
      discardStagedSwap(txId);
      await catchUpAccount(quote.mintUrl, quote.unit);
      return selection;
    }
    const walletErr = asWalletError(err, "mint-error");
    if (isDefiniteRefusal(err)) {
      abandonStagedSwap(txId, failureOf(walletErr));
    } else {
      store.updateTx(txId, failureOf(walletErr));
    }
    throw walletErr;
  }

  // `keep` echoes untouched originals; credit only new proofs, or an original
  // spent or reserved meanwhile would come back.
  spendReserved(txId);
  const fresh = [...result.keep, ...result.send].filter(
    (p) => !offered.has(p.secret),
  );
  creditProofs(quote.mintUrl, quote.unit, fresh, { verified: true });
  const received = fresh.reduce((sum, p) => sum + p.amount.toNumber(), 0);
  store.updateTx(txId, {
    status: "completed",
    amount: received,
    fee: Math.max(0, spending - received),
    swapPreview: undefined,
  });

  // Re-select through the same path, so fees and shortfalls behave identically.
  return selectForMelt(
    wallet,
    quote,
    useWalletStore.getState().proofs[accountKey(quote.mintUrl, quote.unit)] ??
      [],
  );
}

// Pay a quoted invoice. Proofs are reserved first and dropped only on confirmed
// payment; an ambiguous failure keeps the reservation for `reconcile`.
export async function payLightningInvoice(quote: MeltQuote): Promise<{
  paid: number;
  fee: number;
  changeReturned: number;
  preimage?: string;
}> {
  assertUnlocked();
  assertMintNetworkAllowed();

  const store = useWalletStore.getState();
  const key = accountKey(quote.mintUrl, quote.unit);
  const epoch = walletEpoch;

  const wallet = await getWallet(quote.mintUrl, quote.unit, { offline: true });
  const selection = await swapDownForMelt(
    wallet,
    quote,
    selectForMelt(wallet, quote, useWalletStore.getState().proofs[key] ?? []),
  );
  assertSameWallet(epoch);

  const txId = newTxId();
  if (
    !store.reserveProofs(txId, quote.mintUrl, quote.unit, selection.selected)
  ) {
    throw new WalletError(
      "insufficient",
      { key: "wallet.svc.coins_raced" },
      t("wallet.svc.coins_raced_invoice_body"),
    );
  }
  store.addTx({
    id: txId,
    kind: "melt",
    status: "pending",
    amount: quote.amount,
    fee: quote.feeReserve,
    unit: quote.unit,
    mintUrl: quote.mintUrl,
    createdAtMs: Date.now(),
    updatedAtMs: Date.now(),
    quoteId: quote.quoteId,
    invoice: quote.invoice,
    counterparty: "lightning",
  });

  // Before the blanks are written, so `reconcile` never sees this quote UNPAID
  // and releases proofs the melt is about to spend.
  meltsInFlight.add(txId);
  // Until the request may have left, any failure can only release.
  let requested = false;
  try {
    const wallet = await getWallet(quote.mintUrl, quote.unit);
    assertSameWallet(epoch);

    // Blanks on disk before the request: their blinding factors are the only
    // way to unblind the change after a lost response.
    const preview = await wallet.prepareMelt(
      "bolt11",
      quote.raw,
      selection.selected.map(toProofLike),
    );
    assertSameWallet(epoch);
    store.updateTx(txId, {
      meltOutputs: preview.outputData.map((output) =>
        OutputData.serialize(output),
      ),
    });

    let change: Proof[];
    let preimage: string | undefined;
    requested = true;
    try {
      const result = await withMeltTimeout(() => wallet.completeMelt(preview));
      assertSameWallet(epoch);
      // NUT-05 lets a mint answer before the payment settles, and cashu-ts
      // does not check. PENDING holds the inputs and signs no change yet;
      // UNPAID in a 200 is no refusal either. Only the quote can close it.
      if (result.quote.state !== "PAID") {
        throw new WalletError(
          "mint-error",
          { key: "wallet.svc.lock_in_doubt" },
          t("wallet.svc.payment_in_doubt_body"),
          { inDoubt: true },
        );
      }
      change = result.change;
      preimage = result.quote.payment_preimage ?? undefined;
    } catch (err) {
      if (!(err instanceof MeltChangeError)) throw err;
      assertSameWallet(epoch);
      // Not a failure: the invoice is PAID and only the change is stuck,
      // usually behind a keyset rotated since the quote.
      change = await rebuildMeltChange(wallet, quote.mintUrl, quote.unit, err);
      assertSameWallet(epoch);
      // Still no change: stay pending with the blanks for `recoverMeltChange`.
      // Its own code, so the user is not told a paid invoice was refused.
      if (change.length === 0 && (err.quote.change ?? []).length > 0) {
        throw new WalletError(
          "change-pending",
          { key: "wallet.svc.melt_change_pending" },
          t("wallet.svc.melt_change_pending_body"),
        );
      }
      // Only the bolt11 response carries a preimage; this path has the base
      // quote.
      preimage = undefined;
    }

    if (change.length > 0) {
      creditProofs(quote.mintUrl, quote.unit, change, { verified: true });
    }
    const changeReturned = change.reduce((s, p) => s + p.amount.toNumber(), 0);
    const spent = selection.total - changeReturned;

    spendReserved(txId);
    store.updateTx(txId, {
      status: "completed",
      fee: spent - quote.amount,
      meltOutputs: undefined,
    });
    return {
      paid: quote.amount,
      fee: spent - quote.amount,
      changeReturned,
      preimage,
    };
  } catch (err) {
    if (walletReplaced(epoch)) throw lockedError();
    // The mint answered that the payment is still routing: the row stays
    // pending with the blanks, and says nothing it does not know.
    if (err instanceof WalletError && err.inDoubt) throw err;
    const walletErr = asWalletError(err, "mint-error");
    // Release only on a definite refusal: after anything else (no signal, a
    // 5xx, a proxy's 504 page) the payment may have gone through. "Already
    // spent" or "pending" may be the NUT-19 retry meeting our own first
    // attempt, paid or still paying; releasing on it would show a balance the
    // mint burned and clear the blanks, losing the change for good.
    // `change-pending` is a paid invoice. All of these stay with the blanks
    // for the quote to decide.
    if (!requested || isDefiniteRefusal(err)) {
      if (isReusedCounter(err)) {
        await catchUpAccount(quote.mintUrl, quote.unit);
        if (walletReplaced(epoch)) throw lockedError();
      }
      store.releaseReserved(txId);
      store.updateTx(txId, {
        status: "failed",
        ...failureOf(walletErr),
        meltOutputs: undefined,
      });
      throw walletErr;
    }
    // `change-pending` already knows it paid, so it is not called in doubt.
    if (walletErr.code === "change-pending") {
      store.updateTx(txId, failureOf(walletErr));
      throw walletErr;
    }
    store.updateTx(
      txId,
      txFailure("wallet.svc.payment_unknown_after", {
        reason: walletErr.message,
      }),
    );
    // So nobody is told a payment the mint may have made failed, and pays
    // the invoice again.
    throw new WalletError(
      walletErr.code,
      { key: "wallet.svc.lock_in_doubt" },
      t("wallet.svc.payment_in_doubt_body"),
      { inDoubt: true },
    );
  } finally {
    meltsInFlight.delete(txId);
  }
}

// ---- Consolidate across mints ----

export interface ConsolidateResult {
  fromMintUrl: string;
  toMintUrl: string;
  unit: string;
  // What left the source mint, including the Lightning routing fee.
  spent: number;
  // What arrived at the destination.
  received: number;
  fee: number;
  // Source paid, destination not issued yet; `reconcile` claims the deposit.
  depositPending?: boolean;
}

// Fee reserves are usually under 1%, but the first guess needs room; the loop
// corrects it.
const CONSOLIDATE_FEE_GUESS = 0.02;
const CONSOLIDATE_MIN_BUFFER = 2;
// Each attempt is a live round trip; two corrections cover realistic fees.
const CONSOLIDATE_MAX_ATTEMPTS = 3;

// Move value between mints: the source melts to an invoice the destination
// issued. A token names one mint, so a split balance cannot be combined; this
// costs one routing fee rather than the two of doing it through an outside
// Lightning wallet. The fee reserve is only known once an invoice exists, which
// needs an amount, so this quotes, checks the fit and shrinks if needed.
export async function consolidateMints(params: {
  fromMintUrl: string;
  toMintUrl: string;
  unit?: string;
  // Amount to arrive at the destination. Omit to move as much as will fit.
  amount?: number;
}): Promise<ConsolidateResult> {
  assertUnlocked();
  assertMintNetworkAllowed();

  const unit = params.unit ?? "sat";
  const from = normalizeMintUrl(params.fromMintUrl);
  const to = normalizeMintUrl(params.toMintUrl);
  if (from === to) {
    throw new WalletError(
      "no-mint",
      { key: "wallet.svc.same_mint" },
      t("wallet.svc.same_mint_body"),
    );
  }

  requireNut(from, 5, t("wallet.svc.pay_invoice"));
  requireNut(to, 4, t("wallet.svc.issue_against_invoice"));

  const store = useWalletStore.getState();
  const available = store.proofs[accountKey(from, unit)] ?? [];
  const sourceBalance = available.reduce((s, p) => s + p.amount, 0);
  if (sourceBalance <= 0) {
    throw new WalletError("insufficient", {
      key: "wallet.svc.nothing_to_move",
      vars: { mint: hostOf(from), unit: unitLabel(unit) },
    });
  }

  // First guess: everything, less a buffer for the routing fee.
  let target =
    params.amount ??
    sourceBalance -
      Math.max(
        CONSOLIDATE_MIN_BUFFER,
        Math.ceil(sourceBalance * CONSOLIDATE_FEE_GUESS),
      );

  for (let attempt = 0; attempt < CONSOLIDATE_MAX_ATTEMPTS; attempt++) {
    if (target <= 0) break;

    const deposit = await createLightningDeposit({
      amount: target,
      mintUrl: to,
      unit,
      // The invoice memo leaves the app, where the isolates `t()` adds are
      // stray characters.
      description: stripIsolates(
        t("wallet.svc.consolidate_memo", { mint: hostOf(from) }),
      ),
    });

    let quote: MeltQuote;
    try {
      quote = await quoteLightningWithdrawal({
        invoice: deposit.invoice,
        mintUrl: from,
        unit,
      });
    } catch (err) {
      abandonDeposit(
        deposit.txId,
        txFailure("wallet.svc.quote_failed_retried"),
      );
      const walletErr = asWalletError(err, "mint-error");
      if (walletErr.code !== "insufficient") throw walletErr;
      target = Math.floor(target * 0.95);
      continue;
    }

    // Invoice, routing reserve and input fees all come from one balance.
    const inputFee = feeForProofs(
      available,
      storedMint(from)?.feePpkByKeysetId,
    );
    if (quote.total + inputFee > sourceBalance) {
      abandonDeposit(
        deposit.txId,
        txFailure("wallet.svc.amount_unfit_retried"),
      );
      const overshoot = quote.total + inputFee - sourceBalance;
      target -= overshoot;
      continue;
    }

    let meltFee: number;
    try {
      meltFee = (await payLightningInvoice(quote)).fee;
    } catch (err) {
      // Paid, change outstanding: report the move at its worst-case fee.
      if (!(err instanceof WalletError && err.code === "change-pending")) {
        throw err;
      }
      meltFee = quote.feeReserve;
    }
    // After the melt, a failed claim is a delay: the deposit stays pending.
    let received = 0;
    let depositPending = false;
    try {
      received = await claimLightningDeposit(to, unit, deposit.quoteId);
    } catch (err) {
      if (err instanceof WalletError && err.code === "locked") throw err;
      depositPending = true;
    }

    // Actual cost, not `quote.total` (which includes the refunded reserve).
    const spent = quote.amount + meltFee;

    return {
      fromMintUrl: from,
      toMintUrl: to,
      unit,
      spent,
      received,
      fee: depositPending ? meltFee : spent - received,
      ...(depositPending ? { depositPending } : {}),
    };
  }

  throw new WalletError(
    "insufficient",
    { key: "wallet.svc.cannot_size" },
    t("wallet.svc.cannot_size_detail", { from: hostOf(from), to: hostOf(to) }),
  );
}

// Close an unused deposit quote so it does not show as awaiting payment.
function abandonDeposit(txId: string, reason: TxFailure): void {
  useWalletStore.getState().updateTx(txId, {
    status: "expired",
    ...reason,
  });
}

// ---- NUT support gating ----

// Fail before a network round trip when the mint has told us it cannot do this.
function requireNut(mintUrl: string, nut: number, what: string): void {
  const nuts = storedMint(mintUrl)?.supportedNuts;
  if (!nuts || nuts.length === 0) return; // unknown: let the mint decide
  if (nuts.includes(nut)) return;
  throw new WalletError(
    "unsupported",
    {
      key: "wallet.svc.mint_cannot",
      vars: { mint: hostOf(mintUrl), action: what },
    },
    t("wallet.svc.no_nut", { nut }),
  );
}

// ---- P2PK identity (NIP-61) ----

// The P2PK key senders lock nutzaps to. It must be stable, or published kind
// 10019 events name a key we cannot spend from, and it lives in the keychain,
// never the proof store.
const P2PK_KEY_ITEM = KEYCHAIN_ITEMS.walletP2pkKey;

let nutzapPrivKey: Promise<string> | null = null;

// The key as last read, for the synchronous check a chat card makes: null
// when none exists yet (so nothing can be locked to us), undefined until read.
let nutzapKeySeen: string | null | undefined;

function asNutzapKey(stored: string | null): string | null {
  return stored !== null && /^[0-9a-f]{64}$/i.test(stored)
    ? stored.toLowerCase()
    : null;
}

async function getNutzapPrivKeyHex(): Promise<string> {
  const epoch = walletEpoch;
  // Single-flight: two concurrent first reads would each mint a key, and the
  // loser's pubkey could be published while the keychain holds the other.
  nutzapPrivKey ??= (async () => {
    const generation = currentWipeGeneration();
    const existing = asNutzapKey(await readSecret(P2PK_KEY_ITEM));
    if (existing !== null) return existing;
    // A panic wipe that starts mid-read must not find a key minted after its
    // keychain sweep: the next identity would publish it and link the two.
    if (!isCurrentWipeGeneration(generation)) throw lockedError();
    const fresh = bytesToHex(secp256k1.utils.randomSecretKey());
    await writeSecret(P2PK_KEY_ITEM, fresh);
    if (!isCurrentWipeGeneration(generation)) {
      await deleteSecret(P2PK_KEY_ITEM);
      throw lockedError();
    }
    return fresh;
  })();
  try {
    const key = await nutzapPrivKey;
    if (walletEpoch === epoch) nutzapKeySeen = key;
    return key;
  } catch (error) {
    // Do not cache a locked keychain as the answer, nor clear a newer
    // epoch's read.
    if (walletEpoch === epoch) nutzapPrivKey = null;
    throw error;
  }
}

// Read, never create: with no key stored, no coin can be locked to us.
async function peekNutzapKey(): Promise<void> {
  const epoch = walletEpoch;
  try {
    const stored = asNutzapKey(await readSecret(P2PK_KEY_ITEM));
    if (walletEpoch === epoch) nutzapKeySeen ??= stored;
  } catch {
    // Left unknown: cards offer Claim, and a claim decides.
  }
}

// Whether a chat card says "Locked" rather than offering Claim. Display only:
// a Claim tap runs the full check in `receiveToken`, so an unknown key errs
// toward Claim.
export function tokenLockedToOthers(info: TokenInfo): boolean {
  if (nutzapKeySeen === undefined) return false;
  const key = nutzapKeySeen ?? undefined;
  return info.token.proofs.some((p) => coinLock(p, key) === "other");
}

// 33-byte compressed, hex: the kind 10019 `pubkey` tag.
async function getNutzapPubKeyHex(): Promise<string> {
  const priv = await getNutzapPrivKeyHex();
  const pub = bytesToHex(secp256k1.getPublicKey(hexToBytes(priv), true));
  useWalletStore.getState().setNutzapPubkey(pub);
  return pub;
}

// ---- Nutzap redemption ----

// Redeem an incoming NIP-61 nutzap, signing the proofs locked to our key. Until
// that swap nobody else can spend them, which is what makes a nutzap safe to
// leave on a relay.
async function redeemNutzapProofs(params: {
  proofs: ProofLike[];
  mintUrl: string;
  unit: string;
  eventId: string;
  // The event's `created_at`, seconds: how long its settled mark is kept.
  createdAt: number;
  senderPubkey: string;
  comment?: string;
}): Promise<number> {
  assertUnlocked();
  const store = useWalletStore.getState();
  if (isNutzapSettled(params.eventId)) return 0;
  // Settled for good: a relay replaying it costs a set lookup from now on,
  // never another mint request.
  const settle = (): void =>
    useWalletStore
      .getState()
      .markNutzapSettled(params.eventId, params.createdAt);
  // Relays replay kind 9321 freely; a staged redemption is `reconcile`'s, and
  // a second would present the same locked proofs to the mint again.
  if (
    store.history.some(
      (tx) =>
        tx.nutzapEventId === params.eventId && tx.swapPreview !== undefined,
    )
  ) {
    return 0;
  }

  assertMintNetworkAllowed();
  const url = normalizeMintUrl(params.mintUrl);

  // Only held mints (what our kind 10019 advertises, per NIP-61, and the
  // invariant `core/payments/nutzap.ts` states). The URL comes verbatim from a
  // stranger's kind 9321 on an unattended watcher. A P2PK witness signs only
  // the secret, not the mint, so one made for a hostile mint could be replayed
  // at the real one to take the funds; it would also confirm our IP and
  // liveness and persist the attacker's server in the mint list.
  // No row: a stranger can publish any number of these, and a row per event
  // would push genuine history out and nudge the user to add their mint.
  if (useWalletStore.getState().mints[url] === undefined) {
    settle();
    throw new WalletError(
      "untrusted-mint",
      { key: "wallet.svc.unknown_mint" },
      t("wallet.svc.unknown_mint_body"),
    );
  }

  const epoch = walletEpoch;
  const privkey = await getNutzapPrivKeyHex();
  // NIP-61: every proof locked to the key our kind 10019 names. Anything else
  // is not a payment to us. Checked locally, before any row or request.
  if (
    !params.proofs.every(
      (p) => coinLock(p as unknown as Proof, privkey) === "ours",
    )
  ) {
    settle();
    throw new WalletError("forged-token", { key: "wallet.svc.locked_other" });
  }
  const wallet = await getWallet(url, params.unit);
  const txId = newTxId();

  let staged = false;
  let result: SendResponse;
  try {
    // Checks keysets, the unit and any DLEQ witness present, all locally and
    // before the row exists. Not `requireDleq`: NDK-based senders strip the
    // witness (cashu-ts's send drops it unless asked), so requiring one would
    // refuse their zaps.
    const { preview, stored } = await prepareRecoverableSwap(
      wallet,
      () => wallet.prepareSwapToReceive(params.proofs),
      privkey,
    );
    assertSameWallet(epoch);
    staged = true;
    store.addTx({
      id: txId,
      kind: "nutzap-in",
      status: "pending",
      amount: params.proofs.reduce((s, p) => s + Number(p.amount), 0),
      unit: params.unit,
      mintUrl: url,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      memo: params.comment,
      counterparty: params.senderPubkey,
      nutzapEventId: params.eventId,
      swapPreview: stored,
    });
    result = await completeSwapInFlight(wallet, txId, preview);
    assertSameWallet(epoch);
  } catch (err) {
    if (walletReplaced(epoch)) throw lockedError();
    const walletErr = asWalletError(err, "mint-error");
    if (!staged) {
      // A keyset, unit or witness the mint's keys disprove.
      if (!isMintSilent(err)) settle();
      throw walletErr;
    }
    // Not settled: the proofs are good, and the event is tried again.
    if (err instanceof StaleKeysetError) {
      discardStagedSwap(txId);
      throw err;
    }
    if (isDefiniteRefusal(err)) {
      // Nothing moved, so nothing to show.
      store.removeTx(txId);
      // Our outputs clashed, which says nothing about the zap: not settled,
      // so it is tried again once the counters have caught up.
      if (isReusedCounter(err)) {
        await catchUpAccount(url, params.unit);
        throw walletErr;
      }
      settle();
      throw walletErr;
    }
    // In doubt: the preview stays for `reconcile`, and the row says the
    // claim is still under way.
    store.updateTx(txId, failureOf(walletErr));
    throw walletErr;
  }

  creditProofs(url, params.unit, result.keep, { verified: true });
  const amount = result.keep.reduce((s, p) => s + p.amount.toNumber(), 0);
  settle();
  store.updateTx(txId, {
    status: "completed",
    amount,
    swapPreview: undefined,
  });
  return amount;
}

interface NutzapLockParams {
  amount: number;
  mintUrl: string;
  unit: string;
  recipientPubkey: string;
}

// Lock proofs to a nutzap recipient. Always an online swap: the lock lives in
// the output secret, so held proofs cannot be retro-fitted.
export function lockProofsForNutzap(
  params: NutzapLockParams,
): Promise<{ locked: Proof[]; txId: string }> {
  return retryPastStaleKeyset(() =>
    retryPastReusedCounter(() => lockProofsOnce(params)),
  );
}

async function lockProofsOnce(
  params: NutzapLockParams,
): Promise<{ locked: Proof[]; txId: string }> {
  assertUnlocked();
  assertMintNetworkAllowed();
  const url = normalizeMintUrl(params.mintUrl);
  const store = useWalletStore.getState();
  const key = accountKey(url, params.unit);
  const epoch = walletEpoch;

  const wallet = await getWallet(url, params.unit);
  assertSameWallet(epoch);
  const txId = newTxId();
  // Read after the await; the reservation below settles any remaining race.
  const available = useWalletStore.getState().proofs[key] ?? [];
  const offered = new Set(available.map((p) => p.secret));

  let result: SendResponse;
  let staged = false;
  try {
    // Confirmed coins first, as a send takes them: a coin the mint never saw
    // may already be spent, and its refusal would read as in doubt.
    const { preview, stored } = await prepareRecoverableSwap(wallet, () =>
      verifiedFirstAsync(available, (pool) =>
        wallet.prepareSwapToSend(
          params.amount,
          pool.map(toProofLike),
          { includeFees: true },
          {
            send: { type: "p2pk", options: { pubkey: params.recipientPubkey } },
          },
        ),
      ),
    );
    assertSameWallet(epoch);
    const inputs = matchStored(available, preview.inputs);
    if (inputs.length !== preview.inputs.length) {
      throw new WalletError("insufficient", { key: "wallet.svc.coins_raced" });
    }
    reserveSwapInputs(txId, url, params.unit, inputs);
    store.addTx({
      id: txId,
      kind: "nutzap-out",
      status: "pending",
      amount: params.amount,
      unit: params.unit,
      mintUrl: url,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      counterparty: params.recipientPubkey,
      swapPreview: stored,
    });
    staged = true;
    result = await completeSwapInFlight(wallet, txId, preview);
    assertSameWallet(epoch);
  } catch (err) {
    if (walletReplaced(epoch)) throw lockedError();
    const walletErr = asWalletError(err, "mint-error");
    if (!staged) {
      store.releaseReserved(txId);
      throw walletErr;
    }
    // Not in doubt: the mint provably locked nothing.
    if (err instanceof StaleKeysetError) {
      discardStagedSwap(txId);
      throw err;
    }
    if (isReusedCounter(err)) {
      discardStagedSwap(txId);
      await catchUpAccount(url, params.unit);
      throw walletErr;
    }
    if (isDefiniteRefusal(err)) {
      abandonStagedSwap(txId, failureOf(walletErr));
      throw walletErr;
    }
    // Maybe already locked to the recipient: held for `reconcile`, and flagged
    // in doubt so the caller does not pay twice.
    store.updateTx(txId, failureOf(walletErr));
    throw new WalletError(
      walletErr.code,
      { key: "wallet.svc.lock_in_doubt" },
      t("wallet.svc.lock_in_doubt_body"),
      { inDoubt: true },
    );
  }

  // `keep` echoes unselected originals; credit only the change.
  spendReserved(txId);
  creditProofs(
    url,
    params.unit,
    result.keep.filter((p) => !offered.has(p.secret)),
    { verified: true },
  );

  const sent = result.send.reduce((s, p) => s + p.amount.toNumber(), 0);
  // Pending until delivery, which `payment-router` owns.
  store.updateTx(txId, { amount: sent, swapPreview: undefined });

  return { locked: result.send, txId };
}

// ---- Nutzap send ----

// Money only, not delivery: DMs, retries and fallbacks live in
// `payment-router.ts`, the one module that imports both mesh and wallet.
// Delivery here would leave the DM out of the thread, unretried on a dropped
// relay, and on a publish timeout could reserve a second set of proofs for the
// same payment.

export interface NutzapTarget {
  // A mint they listed that we hold enough at, keyed as this wallet keys it.
  mintUrl: string;
  // The same mint as their kind 10019 spells it, for the `u` tag: relays match
  // `#u` byte for byte.
  advertisedMintUrl: string;
  // Their 33-byte compressed P2PK key, from the kind 10019.
  p2pkPubkey: string;
  // Their kind 10019 relays. Publish there, not to ours, or they never see it.
  relays: string[];
}

export type NutzapLookup =
  { ok: true; target: NutzapTarget } | { ok: false; reason: string };

// Whether and where this person can be nutzapped. Never throws: a failure means
// "try another rail". `reason` is user-facing copy, a whole sentence saying why
// the payment went another way.
export async function findNutzapTarget(params: {
  recipientPubkey: string;
  amount: number;
  unit: string;
  client: NostrClient;
}): Promise<NutzapLookup> {
  let info: NutzapInfo | null = null;
  try {
    info = await fetchNutzapInfo(params.recipientPubkey, params.client);
  } catch {
    info = null;
  }
  if (!info) return { ok: false, reason: t("wallet.pay.why_no_nutzap_info") };

  // A mint on their list, for this unit, that we fund. No `assertUnlocked`: a
  // locked wallet reads as zero here, and the next rail raises the real
  // "locked" error.
  const state = useWalletStore.getState();
  const shared = info.mintUrls.find(
    (advertised) =>
      acceptsUnit(info, advertised, params.unit) &&
      (
        state.proofs[accountKey(normalizeMintUrl(advertised), params.unit)] ??
        []
      ).reduce((s, p) => s + p.amount, 0) >= params.amount,
  );
  if (shared === undefined) {
    return { ok: false, reason: t("wallet.pay.why_no_shared_mint") };
  }
  return {
    ok: true,
    target: {
      mintUrl: normalizeMintUrl(shared),
      advertisedMintUrl: shared,
      p2pkPubkey: info.p2pkPubkey,
      relays: info.relays,
    },
  };
}

// Publish locked proofs as kind 9321. The value is committed either way, so a
// failed publish is a delivery problem, never a reason to pay again. The token
// is saved first so a crash still leaves something to hand over.
export async function publishLockedNutzap(params: {
  locked: Proof[];
  txId: string;
  mintUrl: string;
  unit: string;
  recipientPubkey: string;
  senderPrivKey: Uint8Array;
  client: NostrClient;
  comment?: string;
  // Their kind 10019 relay list. See NutzapTarget.
  relays?: string[];
  // Their spelling of the mint, for the `u` tag. See NutzapTarget.
  advertisedMintUrl?: string;
}): Promise<{ published: boolean; token: string }> {
  const store = useWalletStore.getState();
  const token = buildToken(
    params.mintUrl,
    params.locked.map((p) => toStoredProof(p, { verified: true })),
    params.unit,
    params.comment,
  );
  store.updateTx(params.txId, { token });

  try {
    await publishNutzap({
      proofs: params.locked,
      mintUrl: params.advertisedMintUrl ?? params.mintUrl,
      unit: params.unit,
      recipientPubkey: params.recipientPubkey,
      senderPrivKey: params.senderPrivKey,
      client: params.client,
      comment: params.comment,
      ...(params.relays !== undefined ? { relays: params.relays } : {}),
    });
    store.updateTx(params.txId, { status: "completed" });
    return { published: true, token };
  } catch {
    // The caller delivers the token another way.
    return { published: false, token };
  }
}

// Not reclaimable: locked proofs are the recipient's whatever happens.
export function failNutzapDelivery(txId: string, reason: TxFailure): void {
  useWalletStore.getState().updateTx(txId, reason);
}

// ---- Nutzap receive ----

function isNutzapSettled(eventId: string): boolean {
  return useWalletStore
    .getState()
    .settledNutzaps.some((entry) => entry.id === eventId);
}

// Retry for a nutzap that failed for a passing reason. A relay hands an event
// to a subscription once, and the next resubscribe can be days away.
const NUTZAP_RETRY_MS = 2 * 60_000;

// Redeem incoming nutzaps, one at a time. Anything not settled (unreachable,
// Tor-blocked, locked, in doubt) is retried; settled events never are. Serial,
// so a burst is requests in a row, and a duplicate in flight is dropped. No
// mints held means no subscription.
export function startNutzapWatcher(params: {
  myPubkey: string;
  client: NostrClient;
  onRedeemed?: (amount: number, unit: string, from: string) => void;
}): () => void {
  const mintUrls = Object.keys(useWalletStore.getState().mints);
  if (mintUrls.length === 0) return () => {};
  const inFlight = new Set<string>();
  const waiting = new Map<string, ReceivedNutzap>();
  let retryTimer: ReturnType<typeof setTimeout> | null = null;
  let stopped = false;
  let queue: Promise<void> = Promise.resolve();

  const armRetry = (): void => {
    if (retryTimer !== null || stopped) return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      const due = [...waiting.values()];
      waiting.clear();
      for (const zap of due) handle(zap);
    }, NUTZAP_RETRY_MS);
  };

  const handle = (zap: ReceivedNutzap): void => {
    if (stopped) return;
    if (inFlight.has(zap.eventId) || isNutzapSettled(zap.eventId)) return;
    inFlight.add(zap.eventId);
    queue = queue.then(async () => {
      try {
        const amount = await retryPastStaleKeyset(() =>
          retryPastReusedCounter(() =>
            redeemNutzapProofs({
              proofs: zap.proofs,
              mintUrl: zap.mintUrl,
              unit: zap.unit,
              eventId: zap.eventId,
              createdAt: zap.createdAt,
              senderPubkey: zap.senderPubkey,
              comment: zap.comment,
            }),
          ),
        );
        // Redeemed all the same, since the coins are ours either way, but
        // without a word: a blocked person must not be able to make this
        // phone announce them.
        const blocked = useBlockedStore
          .getState()
          .isBlocked(nostrId(zap.senderPubkey));
        if (amount > 0 && !blocked) {
          params.onRedeemed?.(amount, zap.unit, zap.senderPubkey);
        }
      } catch {
        // Refusals are settled inside; anything else is worth another try.
        if (!isNutzapSettled(zap.eventId)) {
          waiting.set(zap.eventId, zap);
          armRetry();
        }
      } finally {
        inFlight.delete(zap.eventId);
      }
    });
  };

  const unsubscribe = subscribeNutzaps(
    params.myPubkey,
    mintUrls,
    params.client,
    handle,
  );
  return () => {
    stopped = true;
    if (retryTimer !== null) clearTimeout(retryTimer);
    waiting.clear();
    unsubscribe();
  };
}

// Our kind 10019, replaceable, so safe on every launch. Needs at least one mint.
export async function publishOwnNutzapInfo(params: {
  client: NostrClient;
  privKey: Uint8Array;
  relays: string[];
}): Promise<boolean> {
  if (!isWalletStorageReady()) return false;
  const mints = Object.keys(useWalletStore.getState().mints);
  if (mints.length === 0) return false;
  try {
    await publishNutzapInfo({
      mintUrls: mints,
      p2pkPubkey: await getNutzapPubKeyHex(),
      relays: params.relays,
      privKey: params.privKey,
      client: params.client,
    });
    return true;
  } catch {
    return false;
  }
}

// ---- Helpers ----

function newTxId(): string {
  return `${Date.now().toString(36)}-${bytesToHex(
    crypto.getRandomValues(new Uint8Array(8)),
  )}`;
}

function recordTx(
  tx: Omit<WalletTx, "id" | "createdAtMs" | "updatedAtMs">,
): string {
  const id = newTxId();
  useWalletStore.getState().addTx({
    ...tx,
    id,
    createdAtMs: Date.now(),
    updatedAtMs: Date.now(),
  });
  return id;
}

export function hostOf(mintUrl: string): string {
  try {
    return new URL(mintUrl).hostname;
  } catch {
    return mintUrl.replace(/^https?:\/\//, "");
  }
}
