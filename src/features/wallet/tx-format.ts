// How an Activity row presents a wallet transaction: its sign, glyph, title
// and status note. Pure, so the rules are testable without the screen.

import { t } from "@i18n";
import type { FeatherIconName } from "@react-native-vector-icons/feather/static";
import type { WalletTx } from "@store/wallet-store";

export function isCredit(tx: WalletTx): boolean {
  return tx.kind === "receive" || tx.kind === "mint" || tx.kind === "nutzap-in";
}

// No money moved: a reclaim, an expired mint quote, a failed send. `isCredit`
// keys off `kind` alone, so these are checked first. A failed swap that
// removed already-spent proofs is a real reduction.
export function isVoided(tx: WalletTx): boolean {
  if (tx.status === "reclaimed" || tx.status === "expired") return true;
  return tx.status === "failed" && tx.spentRemoved !== true;
}

// A swap trades coins at the same mint; signing it would read as a payment.
export function isNeutral(tx: WalletTx): boolean {
  return tx.kind === "swap" && tx.status !== "failed";
}

export function txIcon(tx: WalletTx): FeatherIconName {
  switch (tx.kind) {
    case "receive":
      return "arrow-down-left";
    case "send":
      return "arrow-up-right";
    case "mint":
      return "download";
    case "melt":
      return "upload";
    case "nutzap-in":
    case "nutzap-out":
      return "zap";
    case "swap":
      return "refresh-cw";
  }
}

export function txTitle(tx: WalletTx): string {
  switch (tx.kind) {
    case "receive":
      // Nothing arrived, so the failure goes in the title, not a note.
      if (tx.status === "failed") return t("wallet.activity.receive_failed");
      return tx.status === "pending"
        ? t("wallet.activity.received_unconfirmed")
        : t("wallet.activity.received");
    case "send":
      if (tx.status === "reclaimed") return t("wallet.activity.reclaimed");
      if (tx.status === "failed") return t("wallet.activity.send_failed");
      return t("wallet.activity.sent");
    case "mint":
      return t("wallet.activity.ln_deposit");
    case "melt":
      return t("wallet.activity.ln_withdrawal");
    case "nutzap-in":
      // Written before the swap that pays it, so pending is not money yet.
      return tx.status === "pending"
        ? t("wallet.activity.nutzap_claiming")
        : t("wallet.activity.nutzap_received");
    case "nutzap-out":
      return t("wallet.zap.sent");
    case "swap":
      if (tx.spentRemoved === true) return t("wallet.activity.spent_removed");
      if (tx.status === "failed") return t("wallet.refresh.failed");
      // Persisted before the request, so visible in flight; past tense would
      // claim a reissue the mint has not confirmed.
      return tx.status === "pending"
        ? t("wallet.activity.refreshing")
        : t("wallet.activity.refreshed");
  }
}

// Undefined when the title already says it (no "Reclaimed · reclaimed").
// Catalog keys, never the raw enum value.
export function txStatusNote(tx: WalletTx): string | undefined {
  if (tx.status === "completed") return undefined;
  if (
    tx.kind === "send" &&
    (tx.status === "reclaimed" || tx.status === "failed")
  )
    return undefined;
  switch (tx.status) {
    case "pending":
      return t("wallet.activity.status_pending");
    case "failed":
      return t("wallet.activity.status_failed");
    case "reclaimed":
      return t("wallet.activity.status_reclaimed");
    case "expired":
      return t("wallet.activity.status_expired");
  }
}
