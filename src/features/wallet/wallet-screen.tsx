// Wallet screen: a balance card holding Receive, Send, Scan and Mints, the
// recovery phrase row, Activity, and the sheets those open.
//
// Presentation only. `services/wallet-service` owns proof selection,
// reservations and mint calls. No proof arithmetic happens here, because the DM
// thread and contact sheet run the same logic and must not drift. Rules:
//   * Value the mint has not confirmed unspent counts in the headline, and an
//     "unconfirmed" line names how much of it there is.
//   * A built token stays reserved and listed in Activity, to re-share or
//     reclaim, until the user says it landed.
//   * An action that needs the internet says why when it cannot run.

import {
  bareToken,
  canEncodeTokenQr,
  findChatTokens,
  isLikelyTestMint,
  TOKEN_QR_ERROR_CORRECTION,
  TOKEN_QR_SIZE,
  tokenQrPayload,
} from "@core/payments/cashu";
import { classifyScan } from "@core/payments/scan";
import {
  isValidRecoveryPhrase,
  normalizeRecoveryPhrase,
  pickVerificationPositions,
  unknownWordsIn,
  verifyPositions,
} from "@core/payments/wallet-seed";
import { t, tPlural, useT, useTPlural } from "@i18n";
import { chevronForward, contentTextAlign, textAlignEnd } from "@i18n/layout";
import { useRichText } from "@i18n/rich-text";
import { copySecret } from "@platform/clipboard";
import { acknowledged, succeeded } from "@platform/haptics";
import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import { handOffToWallet } from "@services/link-router";
import { getMeshService } from "@services/mesh-service";
import {
  deliverTokenToPeer,
  describePayResult,
  describeRoute,
  payPerson,
  receiveTrustingMint,
  reclaimTokenSend,
  reportWalletError,
} from "@services/payment-router";
import {
  addMint as addMintService,
  confirmSend,
  consolidateMints,
  enableWalletBackup,
  exactSendQuote,
  getRecoveryPhrase,
  hostOf,
  markBackupVerified,
  mintHoldings,
  mintNetworkBlock,
  payLightningInvoice,
  prepareSend,
  quoteLightningWithdrawal,
  quoteSend,
  reconcile,
  refreshAccount,
  removeMint,
  restoreFromRecoveryPhrase,
  settleReclaim,
  staleFeeDays,
  WalletError,
  type LightningDeposit,
  type MeltQuote,
  type PreparedSend,
  type RestoreResult,
} from "@services/wallet-service";
import { confirmAlert, showAlert } from "@store/alert-store";
import { useBlockedStore } from "@store/blocked-store";
import { useContactsStore } from "@store/contacts-store";
import { useMeshStateStore } from "@store/mesh-state-store";
import { useSettingsStore } from "@store/settings-store";
import {
  isWalletStorageReady,
  selectAccounts,
  selectPendingSends,
  unitTotalsOf,
  useWalletStore,
  visibleAccountsOf,
  whenWalletHydrated,
  type AccountBalance,
  type WalletTx,
} from "@store/wallet-store";
import BottomSheet, { afterSheetsClose } from "@ui/components/bottom-sheet";
import ChoiceList from "@ui/components/choice-list";
import PixelBird, { BIRD_ROWS } from "@ui/components/pixel-bird";
import PrimaryButton from "@ui/components/primary-button";
import UpperText from "@ui/components/upper-text";
import { useBirdFlap } from "@ui/hooks/use-bird-flap";
import { usePullRefreshColors } from "@ui/hooks/use-pull-refresh";
import {
  BUTTON_HEIGHT,
  CHIP_HEIGHT,
  CHIP_HIT_SLOP,
  DISABLED_OPACITY,
  FontFamily,
  FontSize,
  FontWeight,
  hitSlopFor,
  LineHeight,
  MIN_TOUCH,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  TAB_BAR_CLEARANCE,
  useThemeColors,
} from "@ui/theme";
import {
  amountParts,
  formatAgo,
  formatAmount,
  formatNumber,
  formatUnitAmount,
  parseUnitAmount,
  takesDecimals,
  unitLabel,
} from "@utils/format";
import { txErrorText } from "@utils/message-text";
import { nostrId, nostrShortLabel, peerIDToUsername } from "@utils/username";
import * as Clipboard from "expo-clipboard";
import { useNetworkState } from "expo-network";
import { nip19 } from "nostr-tools";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Pressable,
  RefreshControl,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { useShallow } from "zustand/react/shallow";
import DepositSheet from "./deposit-sheet";
import HelpSheet from "./help-sheet";
import MintPicker from "./mint-picker";
import PeerPickerSheet from "./peer-picker-sheet";
import { confirmOwnerForPhrase } from "./phrase-access";
import SheetActions from "./sheet-actions";
import TokenScanSheet, { type ScanTarget } from "./token-scan-sheet";
import {
  isCredit,
  isNeutral,
  isVoided,
  txIcon,
  txStatusNote,
  txTitle,
} from "./tx-format";

// Asked from outside: the app header's help button, or a `cashu:` link the OS
// delivered, which only fills in Receive.
export type WalletAction =
  { kind: "help" } | { kind: "receive"; token: string };

// Secondary text on the accent-filled balance card. Measured on both fills:
// white at this opacity on #111111, and #111111 on #F5F5F5, both clear 4.5:1.
const SECONDARY_ON_ACCENT = 0.72;

// The balance card's issuer mark: 2pt cells draw the bird 22 x 12, about the
// label's height. Its touch area grows to a thumb but stops short of the
// balance row below, which has a tap of its own.
const CARD_MARK_CELL = 2;
const CARD_MARK_SLOP = {
  ...hitSlopFor(BIRD_ROWS * CARD_MARK_CELL),
  bottom: Spacing.xs,
};

// The close mark on a mint's notice.
const NOTICE_CLOSE_SIZE = 16;

// The action circles in the balance card. The column around a circle is the
// MIN_TOUCH target.
const ACTION_CIRCLE = 48;

// Matches ChoiceList's glyph circle, so sheet lists read as one family.
const LIST_ICON = 38;

// One Activity row: a title and a meta line between Spacing.md paddings.
const ACTIVITY_ROW_HEIGHT = 64;

// The scanner's slide-out. Its native Modal reports nothing once unmounted, so
// the sheet it returns to waits this out rather than stacking on it.
const SCANNER_EXIT_MS = 260;

// A withdrawal quote this close to its expiry is priced again rather than
// paid: the payment's swap and request must reach the mint while it holds.
const MELT_QUOTE_MARGIN_MS = 30_000;

// Three rows answer "did that go through". The rest waits for a tap.
const ACTIVITY_COLLAPSED_COUNT = 3;

// Each "Show more" adds this many rows. The history keeps hundreds, every one
// reachable, without drawing them all at once.
const ACTIVITY_PAGE = 20;

interface Props {
  action?: WalletAction | null;
  // Clears `action` once taken, so a repeat request is still a change.
  onActionHandled?: () => void;
}

function ownNpub(): string | null {
  const hex = getMeshService()?.getNostrPubKeyHex();
  if (hex === undefined || hex.length === 0) return null;
  try {
    return nip19.npubEncode(hex);
  } catch {
    return null;
  }
}

export default function WalletScreen({
  action,
  onActionHandled,
}: Props): React.JSX.Element {
  const T = useT();
  const TP = useTPlural();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const pullRefreshColors = usePullRefreshColors();

  // Narrow subscriptions: the store changes on every history write.
  const proofs = useWalletStore((s) => s.proofs);
  const mints = useWalletStore((s) => s.mints);
  const updateMint = useWalletStore((s) => s.updateMint);
  const reserved = useWalletStore((s) => s.reserved);
  const history = useWalletStore((s) => s.history);
  const backupEnabled = useWalletStore((s) => s.backupEnabled);
  const backupVerified = useWalletStore((s) => s.backupVerified);
  // The pending cards and activity rows say how long ago each entry was made,
  // so an idle screen still has to age them.
  const [nowMs, setNowMs] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  const accounts = useMemo<AccountBalance[]>(
    () => selectAccounts({ proofs, mints, reserved, backupEnabled }),
    [proofs, mints, reserved, backupEnabled],
  );

  const [locked, setLocked] = useState(() => !isWalletStorageReady());
  useEffect(() => {
    // The encrypted store hydrates asynchronously, so the banner clears
    // itself. Settles once: with no keychain the wallet stays locked for good.
    if (!locked) return;
    let canceled = false;
    void whenWalletHydrated().then(() => {
      if (!canceled) setLocked(!isWalletStorageReady());
    });
    return () => {
      canceled = true;
    };
  }, [locked]);

  // ---- Sheet state ----
  const [showReceive, setShowReceive] = useState(false);
  const [showSend, setShowSend] = useState(false);
  const [showZap, setShowZap] = useState(false);
  const [showAddMint, setShowAddMint] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showPeerPicker, setShowPeerPicker] = useState(false);
  const [showConsolidate, setShowConsolidate] = useState(false);
  const [scannerTarget, setScannerTarget] = useState<ScanTarget | null>(null);
  // Whether a dismissed scanner hands back to the sheet that opened it. Only a
  // sheet's own Scan does. The Receive chooser and the card's Scan open the
  // scanner from nothing, so dismissing it must land on nothing.
  const scannerReturnsRef = useRef(false);
  // Receive and Send open a chooser first. Lightning and Zap live behind it.
  const [chooser, setChooser] = useState<"receive" | "send" | null>(null);
  const [showMints, setShowMints] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showBackup, setShowBackup] = useState(false);
  const [pullRefreshing, setPullRefreshing] = useState(false);
  // A pending send re-shown as a QR, for handing it over after the fact.
  const [qrToken, setQrToken] = useState<WalletTx | null>(null);
  const [showRestore, setShowRestore] = useState(false);

  // Steps in order: warn, show, verify. "view" is read-only, once backup is on.
  const [backupStep, setBackupStep] = useState<
    "warn" | "show" | "verify" | "view" | null
  >(null);
  const [phrase, setPhrase] = useState("");
  const [verifyPositionList, setVerifyPositionList] = useState<number[]>([]);
  const [verifyAnswers, setVerifyAnswers] = useState<Record<number, string>>(
    {},
  );
  const [verifyError, setVerifyError] = useState(false);

  const [restoreInput, setRestoreInput] = useState("");
  const [restoreResult, setRestoreResult] = useState<RestoreResult | null>(
    null,
  );
  const [restoreProgress, setRestoreProgress] = useState<string | null>(null);
  const [consolidateTarget, setConsolidateTarget] = useState<string | null>(
    null,
  );

  const [tokenInput, setTokenInput] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [sendMemo, setSendMemo] = useState("");
  const [zapNpub, setZapNpub] = useState("");

  // Shown in Receive, so the key a Zap needs is somewhere the user can find it.
  // Read on every render, not memoized: a tab opened from a link at launch can
  // mount before the mesh service exists, and opening Receive renders again.
  const myNpub = ownNpub();

  // Contacts from a QR card or a mesh session already carry a Nostr key, so
  // offer them rather than 63 typed characters.
  const contacts = useContactsStore((c) => c.contacts);
  // A block from a room keeps the contact, but not as someone to pay.
  // `isBlocked` reads the store, so its lists are selected too: a block or an
  // unblock still re-runs the filter.
  const blocked = useBlockedStore(
    useShallow((s) => ({
      blockedPeerIDs: s.blockedPeerIDs,
      blockedAliases: s.blockedAliases,
      isBlocked: s.isBlocked,
    })),
  );
  const zapContacts = useMemo(
    () =>
      Object.values(contacts)
        .filter(
          (c) =>
            c.nostrPubkeyHex !== undefined &&
            !blocked.isBlocked(c.peerID) &&
            !blocked.isBlocked(nostrId(c.nostrPubkeyHex)),
        )
        .sort((a, b) => a.nickname.localeCompare(b.nickname))
        .slice(0, 8),
    [contacts, blocked],
  );
  const [zapAmount, setZapAmount] = useState("");
  const [zapNote, setZapNote] = useState("");
  const [mintUrlInput, setMintUrlInput] = useState("");
  // Lightning acts on one mint at a time: ecash cannot be pooled across mints.
  const [activeMint, setActiveMint] = useState<string | null>(null);
  const [withdrawInvoice, setWithdrawInvoice] = useState("");
  const [withdrawQuote, setWithdrawQuote] = useState<MeltQuote | null>(null);

  // The latest send's token, still reserved and reclaimable.
  const [pending, setPending] = useState<PreparedSend | null>(null);
  const pendingStaleDays = staleFeeDays(pending?.pricedFromCacheAgeMs);
  // The open top-up's invoice. Held here so opening Top up starts afresh.
  const [deposit, setDeposit] = useState<LightningDeposit | null>(null);

  // Per action, so the spinner sits on the button that caused it.
  const [busy, setBusy] = useState<string | null>(null);
  const [refreshingMint, setRefreshingMint] = useState<string | null>(null);

  // Subscribed, so flipping Internet or Tor in Settings re-renders the gate.
  useSettingsStore((st) => st.internetEnabled);
  useSettingsStore((st) => st.torEnabled);
  useSettingsStore((st) => st.allowMintOverClearnet);
  useMeshStateStore((st) => st.torActive);
  const networkBlock = mintNetworkBlock();
  const networkBlocked = networkBlock !== null;
  // A hint, never a gate: a captive portal reads as connected, and every mint
  // call reports its own failure.
  const network = useNetworkState();
  const offline =
    network.isConnected === false || network.isInternetReachable === false;

  // ---- Action handoff ----
  // Taken on mount as well as on change: a link that switched to this tab
  // arrives before the screen exists.
  useEffect(() => {
    if (action === null || action === undefined) return;
    onActionHandled?.();
    if (action.kind === "help") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowHelp(true);
      return;
    }
    setTokenInput(action.token);
    // Already open: a queued open would reopen it the moment it closed.
    if (showReceive) return;
    setChooser(null);
    afterSheetsClose(() => setShowReceive(true));
  }, [action, onActionHandled, showReceive]);

  // ---- Derived balances ----

  const unitTotals = useMemo(() => unitTotalsOf(accounts), [accounts]);

  const primary = unitTotals.find((u) => u.unit === "sat") ??
    unitTotals[0] ?? { unit: "sat", balance: 0, unverified: 0, reserved: 0 };
  // A currency is typed as it is shown, with its cents.
  const amountKeyboard = takesDecimals(primary.unit)
    ? "decimal-pad"
    : "number-pad";

  const pendingSends = useMemo(
    () => selectPendingSends({ history, reserved }),
    [history, reserved],
  );

  const pendingDeposits = useMemo(
    () => history.filter((tx) => tx.kind === "mint" && tx.status === "pending"),
    [history],
  );

  const activityHint = useRichText("wallet.activity.none_hint", {
    help: <Text style={styles.activityHintAccent}>?</Text>,
  });

  const [activityLimit, setActivityLimit] = useState(ACTIVITY_COLLAPSED_COUNT);
  const visibleActivity = useMemo(
    () => history.slice(0, activityLimit),
    [history, activityLimit],
  );
  const moreActivity = Math.min(ACTIVITY_PAGE, history.length - activityLimit);
  // History can shrink under an open list (a restore, a wipe), so "Show less"
  // needs rows past the collapsed three to hide, not just a raised limit.
  const activityExpanded =
    activityLimit > ACTIVITY_COLLAPSED_COUNT &&
    history.length > ACTIVITY_COLLAPSED_COUNT;

  const mintList = useMemo(() => Object.values(mints), [mints]);

  // Test mints hand out fake sats. A balance that cannot be cashed out must
  // never look like one that can.
  const holdsTestMoney = useMemo(
    () =>
      accounts.some(
        (a) =>
          (a.balance > 0 || a.reserved > 0) &&
          isLikelyTestMint({
            url: a.mintUrl,
            name: mints[a.mintUrl]?.name,
            description: mints[a.mintUrl]?.description,
            demo: mints[a.mintUrl]?.demo,
          }),
      ),
    [accounts, mints],
  );

  const visibleAccounts = useMemo(
    () => visibleAccountsOf(accounts),
    [accounts],
  );

  // What the recovery phrase could NOT rebuild: received coins carry the
  // sender's secrets until a swap re-issues them under the phrase. The backup
  // sheet names an amount only where the guarantee does not hold.
  const unbackedBalance = useMemo(
    () =>
      accounts
        .filter((a) => a.unit === primary.unit)
        .reduce((sum, a) => sum + a.unbacked, 0),
    [accounts, primary.unit],
  );

  // Display only: sats and bitcoin differ by a constant, so nothing sent or
  // quoted depends on it.
  const bitcoinUnit = useSettingsStore((s) => s.bitcoinUnit);
  const setBitcoinUnit = useSettingsStore((s) => s.setBitcoinUnit);

  const headline = useMemo(
    () => formatAmount(primary.balance, primary.unit, bitcoinUnit),
    [primary.balance, primary.unit, bitcoinUnit],
  );

  const cardMark = useBirdFlap(Spacing["xs-sm"]);

  // Only sat balances have a bitcoin denomination to switch to.
  function toggleBitcoinUnit(): void {
    if (primary.unit !== "sat") return;
    setBitcoinUnit(bitcoinUnit === "sat" ? "btc" : "sat");
  }

  // For the lines under the headline, which must agree with it.
  function showAmount(amount: number, unit: string): string {
    const formatted = formatAmount(amount, unit, bitcoinUnit);
    return `${formatted.value} ${formatted.label}`;
  }

  // TOKEN_QR_SIZE (what the character ceiling was budgeted for), clamped to
  // the sheet width less its padding and the frame's (80pt). A clipped code
  // reads as broken.
  const { width: windowWidth } = useWindowDimensions();
  const qrSize = Math.min(
    TOKEN_QR_SIZE,
    windowWidth - 2 * (Spacing.xl + Spacing.base),
  );

  // Two or more means no payment can exceed the largest single mint balance.
  const splitAccounts = useMemo(
    () => accounts.filter((a) => a.unit === primary.unit && a.balance > 0),
    [accounts, primary.unit],
  );

  // ---- Receive ----

  async function handleReceive(): Promise<void> {
    const raw = tokenInput.trim();
    if (!raw) return;
    setBusy("receive");
    try {
      const result = await receiveTrustingMint(raw);
      // Declined adding the mint: the token stays in the field.
      if (result === null) return;
      setShowReceive(false);
      setTokenInput("");

      if (result.outcome === "own-pending") {
        showAlert(
          t("wallet.receive.own_payment"),
          t("wallet.receive.own_payment_body"),
        );
        return;
      }
      if (result.outcome === "duplicate") {
        showAlert(
          t("wallet.receive.already_have"),
          t("wallet.receive.already_have_body"),
        );
        return;
      }
      if (result.outcome === "claiming") {
        showAlert(
          t("wallet.receive.claiming"),
          t("wallet.receive.claiming_body"),
        );
        return;
      }
      const where = hostOf(result.mintUrl);
      if (result.outcome === "swapped") {
        // The mint confirmed it, which takes a network round trip. An offline
        // claim below is only stored, so it gets no success buzz.
        succeeded();
        showAlert(
          `+${formatUnitAmount(result.amount, result.unit)}`,
          t("wallet.receive.redeemed_here", { mint: where }) +
            (result.memo
              ? t("wallet.receive.memo_quoted", { memo: result.memo })
              : ""),
        );
      } else {
        showAlert(
          `+${formatUnitAmount(result.amount, result.unit)}`,
          // Separate keys so translators can reword each. The joining space
          // lives here, not in the copy.
          [
            t("wallet.receive.stored_unconfirmed", {
              mint: where,
              reason: result.offlineReason ?? t("wallet.receive.offline"),
            }),
            t("wallet.receive.dleq_ok"),
            t("wallet.receive.dleq_warning"),
          ].join(" ") +
            (result.memo
              ? t("wallet.receive.memo_quoted", { memo: result.memo })
              : ""),
        );
      }
    } catch (err) {
      reportWalletError(err, t("wallet.receive.failed"));
    } finally {
      setBusy(null);
    }
  }

  // The token on the clipboard, bare or inside a copied message. Read only on a
  // tap that says Paste: iOS asks before every read.
  async function readClipboardToken(): Promise<string | null> {
    const text = await Clipboard.getStringAsync().catch(() => "");
    return bareToken(text) ?? findChatTokens(text)[0]?.raw ?? null;
  }

  async function openReceiveFromClipboard(): Promise<void> {
    const token = await readClipboardToken();
    if (token !== null) setTokenInput(token);
    switchSheet(() => setShowReceive(true));
  }

  async function handlePasteToken(): Promise<void> {
    const token = await readClipboardToken();
    if (token === null) {
      showAlert(
        t("wallet.svc.unreadable_token"),
        t("wallet.svc.unreadable_token_body"),
      );
      return;
    }
    setTokenInput(token);
  }

  // iOS shows one modal at a time: the camera opens once the sheet has gone,
  // and every path back restores the sheet once the scanner has.
  function reopenSheetFor(target: ScanTarget): void {
    if (target === "any") return;
    setTimeout(() => {
      if (target === "token") setShowReceive(true);
      else setShowWithdraw(true);
    }, SCANNER_EXIT_MS);
  }

  function openScanner(target: ScanTarget, fromSheet = false): void {
    scannerReturnsRef.current = fromSheet;
    setChooser(null);
    if (target === "token") setShowReceive(false);
    else if (target === "invoice") setShowWithdraw(false);
    afterSheetsClose(() => setScannerTarget(target));
  }

  // Same one-modal-at-a-time rule as the scanner.
  function switchSheet(open: () => void): void {
    setChooser(null);
    setShowMints(false);
    setShowBackup(false);
    afterSheetsClose(open);
  }

  function closeScanner(): void {
    if (scannerTarget === null) return;
    const target = scannerTarget;
    setScannerTarget(null);
    if (scannerReturnsRef.current) reopenSheetFor(target);
  }

  // A scan fills the field rather than acting. The sheet shows what is about
  // to happen. Claiming or paying whatever the camera saw would remove the last
  // chance to check it.
  function handleScanned(value: string): void {
    if (scannerTarget === null) return;
    const target = scannerTarget;
    setScannerTarget(null);
    // "any" (the Scan action) routes by what it saw.
    const kind =
      target === "any" ? (classifyScan(value)?.kind ?? null) : target;
    if (kind === "token") {
      setTokenInput(value);
      reopenSheetFor("token");
    } else if (kind === "invoice") {
      if (target === "any") setActiveMint(splitAccounts[0]?.mintUrl ?? null);
      setWithdrawInvoice(value);
      setWithdrawQuote(null);
      reopenSheetFor("invoice");
    } else if (kind === "npub") {
      setZapNpub(value);
      setTimeout(() => setShowZap(true), SCANNER_EXIT_MS);
    }
  }

  // ---- Send ----

  async function handleSend(): Promise<void> {
    const amount = parseUnitAmount(sendAmount, primary.unit);
    if (amount === null) return;
    setBusy("send");
    try {
      // Quote first so an inexact amount is explained before anything is
      // reserved.
      const quote = await exactSendQuote(
        await quoteSend({ amount, unit: primary.unit }),
      );
      // Also the inexact alert's confirm, which runs after this function's
      // guard has ended, so it owns its busy flag and error report.
      const commit = async (allowInexact: boolean): Promise<void> => {
        setBusy("send");
        try {
          const prepared = await prepareSend({
            amount,
            mintUrl: quote.mintUrl,
            unit: primary.unit,
            memo: sendMemo.trim() || undefined,
            allowInexact,
            // The alert named this spend, so a re-quote taking more is refused.
            ...(allowInexact ? { maxSpend: quote.spend } : {}),
          });
          setShowSend(false);
          setSendAmount("");
          setSendMemo("");
          // After Send has gone: iOS drops a modal presented over one still
          // sliding out.
          afterSheetsClose(() => setPending(prepared));
        } catch (err) {
          reportWalletError(err, t("wallet.send.build_failed"));
        } finally {
          setBusy(null);
        }
      };

      if (!quote.exact) {
        showAlert(
          t("wallet.err.exact_amount"),
          t("wallet.send.inexact_body", {
            ...amountParts(amount, quote.unit),
            spend: amountParts(quote.spend, quote.unit).amount,
            extra: amountParts(quote.spend - amount, quote.unit).amount,
          }),
          [
            { text: T("common.cancel"), style: "cancel" },
            {
              text: t("wallet.send.send_amount", {
                amount: amountParts(quote.spend, quote.unit).amount,
              }),
              style: "destructive",
              onPress: () => void commit(true),
            },
          ],
        );
        return;
      }
      await commit(false);
    } catch (err) {
      reportWalletError(err, t("wallet.send.build_failed"));
    } finally {
      setBusy(null);
    }
  }

  // Drops the reservation, forfeiting reclaim for good, so it asks first.
  function markDelivered(txId: string): void {
    const tx = pending?.txId === txId ? pending : undefined;
    showAlert(
      t("wallet.delivered.title"),
      tx !== undefined
        ? t("wallet.delivered.body", {
            ...amountParts(tx.amount, tx.unit),
          })
        : t("wallet.delivered.body_generic"),
      [
        { text: t("wallet.delivered.cancel"), style: "cancel" },
        {
          text: t("wallet.delivered.confirm"),
          style: "destructive",
          onPress: () => {
            confirmSend(txId);
            setPending(null);
            setShowPeerPicker(false);
          },
        },
      ],
    );
  }

  // Instant, even offline. The mint's half follows in settleReclaim.
  function handleReclaim(tx: WalletTx | PreparedSend): void {
    // WalletTx `id` and PreparedSend `txId` are the same value.
    const txId = "txId" in tx ? tx.txId : tx.id;
    showAlert(
      t("wallet.reclaim.title"),
      t("wallet.reclaim.body", {
        ...amountParts(tx.amount, tx.unit),
      }),
      [
        { text: t("wallet.reclaim.keep"), style: "cancel" },
        {
          text: t("wallet.reclaim.confirm"),
          style: "destructive",
          onPress: () => {
            if (!reclaimTokenSend(txId)) return;
            setPending(null);
            void settleReclaim(txId).then((outcome) => {
              if (outcome === "refused") {
                showAlert(
                  t("wallet.err.mint_refused"),
                  t("wallet.svc.reclaim_refused"),
                );
                return;
              }
              if (outcome !== "claimed") return;
              showAlert(
                t("wallet.reclaim.claimed_title"),
                t("wallet.reclaim.claimed_body", {
                  ...amountParts(tx.amount, tx.unit),
                }),
              );
            });
          },
        },
      ],
    );
  }

  function handleShareToken(token: string): void {
    void Share.share({ message: token });
  }

  async function handleCopyToken(token: string): Promise<void> {
    await copySecret(token);
    acknowledged();
    showAlert(T("common.copied"), t("wallet.copied.token_body"));
  }

  async function handleCopyRefusedToken(token: string): Promise<void> {
    await copySecret(token);
    acknowledged();
    showAlert(T("common.copied"), t("wallet.copied.refused_token_body"));
  }

  // Clipboards leak to other apps and sync, but refusing pushes people to a
  // screenshot, which is worse. Offer it and say to clean up after.
  async function handleCopyPhrase(): Promise<void> {
    await copySecret(phrase);
    acknowledged();
    showAlert(T("common.copied"), t("wallet.copied.phrase_body"));
  }

  // Through the shared helper, so message id, delivery status and pending
  // transaction line up as they do for a send from a chat.
  function handleSendTokenToPeer(peerID: string): void {
    if (!pending) return;
    if (!getMeshService()) {
      showAlert(t("wallet.mesh_offline"), t("wallet.mesh_offline_body"));
      return;
    }
    const route = deliverTokenToPeer({ peerID, prepared: pending });
    const amount = pending.amount;
    const unit = pending.unit;
    const token = pending.token;
    // Handed off, not proven delivered, so it stays pending and reclaimable.
    setShowPeerPicker(false);
    setPending(null);
    afterSheetsClose(() =>
      showAlert(
        t("wallet.send.sent_to", {
          ...amountParts(amount, unit),
          name: peerIDToUsername(peerID),
        }),
        t("wallet.send.sent_to_body", {
          route: describeRoute(route, peerID, token),
        }),
      ),
    );
  }

  // ---- Zap ----

  // A contact's nickname, else the app's usual short npub label.
  function zapRecipientLabel(pubkeyHex: string): string {
    const known = Object.values(contacts).find(
      (c) => c.nostrPubkeyHex === pubkeyHex,
    );
    return known?.nickname ?? nostrShortLabel(pubkeyHex);
  }

  async function handleZap(): Promise<void> {
    const npubRaw = zapNpub.trim();
    const amount = parseUnitAmount(zapAmount, primary.unit);
    if (!npubRaw || amount === null) return;

    let recipientPubkey: string;
    try {
      // Bech32 is case-insensitive, and an npub copied from a QR code may be all
      // caps.
      if (/^npub1/i.test(npubRaw)) {
        const decoded = nip19.decode(npubRaw);
        if (decoded.type !== "npub") throw new Error(t("wallet.zap.not_npub"));
        recipientPubkey = decoded.data;
      } else if (/^[0-9a-f]{64}$/i.test(npubRaw)) {
        recipientPubkey = npubRaw.toLowerCase();
      } else {
        throw new Error(t("wallet.zap.bad_key"));
      }
    } catch {
      showAlert(
        t("wallet.zap.invalid_pubkey"),
        t("wallet.zap.invalid_pubkey_body"),
      );
      return;
    }

    // Up through payPerson's confirm, as Send is, so a cancel can retry.
    setBusy("zap");
    try {
      // `payPerson` matches the key against contacts first, so a payment to
      // someone with a thread lands there, not in a second conversation.
      const result = await payPerson({
        nostrPubkey: recipientPubkey,
        amount,
        memo: zapNote.trim() || undefined,
        unit: primary.unit,
        recipientName: zapRecipientLabel(recipientPubkey),
      });
      if (!result) return;
      setShowZap(false);
      setZapNpub("");
      setZapAmount("");
      setZapNote("");

      // One sheet at a time: the result, then any token to hand over by hand.
      const handOver = result.token;
      afterSheetsClose(() =>
        showAlert(
          t("wallet.pay.sent_title", {
            ...amountParts(result.amount, result.unit),
            name: zapRecipientLabel(recipientPubkey),
          }),
          describePayResult(result),
          handOver === undefined
            ? undefined
            : [
                {
                  text: t("common.ok"),
                  onPress: () =>
                    afterSheetsClose(() =>
                      setPending({
                        txId: result.txId,
                        token: handOver,
                        amount: result.amount,
                        spend: result.amount,
                        fee: 0,
                        exact: true,
                        unit: result.unit,
                        mintUrl: result.mintUrl,
                        proofs: [],
                        unverified: false,
                      }),
                    ),
                },
              ],
        ),
      );
    } finally {
      setBusy(null);
    }
  }

  // ---- Mints ----

  async function handleAddMint(): Promise<void> {
    const raw = mintUrlInput.trim();
    if (!raw) return;
    setBusy("addMint");
    try {
      const { mint, units } = await addMintService(raw);
      setShowAddMint(false);
      setMintUrlInput("");
      showAlert(
        mint.name
          ? t("wallet.mint.added_named", { name: mint.name })
          : t("wallet.mint.added"),
        t("wallet.mint.added_body", {
          mint: hostOf(mint.url),
          units: units.join(", "),
        }),
      );
    } catch (err) {
      reportWalletError(err, t("wallet.mint.add_failed"));
    } finally {
      setBusy(null);
    }
  }

  // Settles anything left hanging, then refreshes every funded account. Silent
  // on success. Trouble is reported once, not per mint.
  async function handlePullRefresh(): Promise<void> {
    // Empty accounts exist only because the mint advertises the unit.
    const funded = accounts.filter((a) => a.proofCount > 0 || a.reserved > 0);
    // Gate closed: every call would fail into an alert repeating the banner.
    if (locked || networkBlocked) return;
    setPullRefreshing(true);
    try {
      // Sequenced, not raced: reconcile claims deposits and melt change into
      // the accounts the refresh below swaps.
      try {
        await reconcile();
      } catch {
        // Best effort. The refresh is still worth attempting.
      }
      const results = await Promise.allSettled(
        funded.map((a) => refreshAccount(a.mintUrl, a.unit)),
      );
      const failed = funded.filter((_, i) => results[i]?.status === "rejected");
      if (failed.length === 0) return;
      const hosts = [...new Set(failed.map((a) => hostOf(a.mintUrl)))];
      if (failed.length === funded.length) {
        reportWalletError(
          (results[0] as PromiseRejectedResult | undefined)?.reason,
          t("wallet.refresh.failed"),
        );
      } else {
        showAlert(
          t("wallet.refresh.partly"),
          t("wallet.refresh.unreachable", { mints: hosts.join(", ") }),
        );
      }
    } finally {
      setPullRefreshing(false);
    }
  }

  async function handleRefreshMint(
    mintUrl: string,
    unit: string,
  ): Promise<void> {
    setRefreshingMint(mintUrl);
    try {
      const result = await refreshAccount(mintUrl, unit);
      const parts: string[] = [];
      if (result.swapped > 0) {
        parts.push(
          t("wallet.refresh.swapped", {
            ...amountParts(result.swapped, unit),
          }),
        );
      }
      if (result.spentRemoved > 0) {
        parts.push(tPlural("wallet.spent_removed_detail", result.spentRemoved));
      }
      if (result.refused > 0) {
        parts.push(
          t("wallet.refresh.refused", {
            ...amountParts(result.refused, unit),
          }),
        );
      }
      // Too small to swap alone, in doubt, or past this refresh's share.
      if (result.stillUnverified > 0) {
        parts.push(
          t("wallet.refresh.still_unconfirmed", {
            ...amountParts(result.stillUnverified, unit),
          }),
        );
      }
      // Never in doubt, only outside the recovery phrase until this swap.
      if (result.securedForBackup > 0) {
        parts.push(
          t("wallet.refresh.secured", {
            ...amountParts(result.securedForBackup, unit),
          }),
        );
      }
      showAlert(
        t("wallet.refresh.done"),
        parts.length > 0
          ? parts.join("\n\n")
          : t("wallet.refresh.all_confirmed"),
      );
    } catch (err) {
      reportWalletError(err, t("wallet.refresh.failed"));
    } finally {
      setRefreshingMint(null);
    }
  }

  // Removal confirms in its own alert, once this one has gone.
  function openMintActions(account: AccountBalance): void {
    const record = mints[account.mintUrl];
    const host = hostOf(account.mintUrl);
    const details = [record?.name !== undefined ? host : null, record?.motd];
    showAlert(record?.name ?? host, details.filter(Boolean).join("\n\n"), [
      ...(networkBlocked
        ? []
        : [
            {
              text: t("wallet.mint.confirm_with", { mint: host }),
              onPress: () =>
                void handleRefreshMint(account.mintUrl, account.unit),
            },
          ]),
      {
        text: t("wallet.mint.remove"),
        style: "destructive" as const,
        // The alert reopens in place, over the Mints sheet.
        onPress: () => handleRemoveMint(account),
      },
      { text: t("common.cancel"), style: "cancel" as const },
    ]);
  }

  // Removal takes every unit at the mint and abandons its unsettled payments,
  // so the confirm counts them all, not the one row that was tapped.
  function handleRemoveMint(account: AccountBalance): void {
    const mint = hostOf(account.mintUrl);
    const { held, pending } = mintHoldings(account.mintUrl);
    const hasValue = held.length > 0 || pending > 0;
    const parts = [
      ...(held.length > 0
        ? [
            t("wallet.mint.remove_holdings", {
              mint,
              holdings: held
                .map((h) =>
                  t("wallet.ln.amount_unit", amountParts(h.amount, h.unit)),
                )
                .join("\n"),
            }),
          ]
        : []),
      ...(pending > 0
        ? [tPlural("wallet.mint.remove_pending", pending, { mint })]
        : []),
    ];
    showAlert(
      held.length > 0
        ? t("wallet.mint.remove_with_balance")
        : t("wallet.mint.remove"),
      hasValue ? parts.join("\n\n") : t("wallet.mint.remove_plain", { mint }),
      [
        { text: T("common.cancel"), style: "cancel" },
        {
          text: hasValue ? t("wallet.mint.delete_anyway") : T("common.remove"),
          style: "destructive",
          onPress: () => removeMint(account.mintUrl),
        },
      ],
    );
  }

  // ---- Backup ----

  // Starts on a warning: bare words invite a screenshot, the most common way
  // seed phrases are stolen.
  function handleStartBackup(): void {
    setBackupStep("warn");
  }

  // Switches to deterministic secrets now, so new coins are covered even if
  // verification is abandoned.
  async function handleRevealPhrase(): Promise<void> {
    if (!(await confirmOwnerForPhrase())) return;
    setBusy("backup");
    try {
      const setup = await enableWalletBackup();
      setPhrase(setup.phrase);
      setVerifyPositionList(pickVerificationPositions());
      setVerifyAnswers({});
      setVerifyError(false);
      setBackupStep("show");
    } catch (err) {
      reportWalletError(err, t("wallet.backup.setup_failed"));
      setBackupStep(null);
    } finally {
      setBusy(null);
    }
  }

  // Positions are random each time, so passing once teaches nothing.
  function handleVerifyPhrase(): void {
    if (verifyPositions(phrase, verifyAnswers)) {
      markBackupVerified();
      closeBackupSheet();
      showAlert(t("wallet.backup.on"), t("wallet.backup.on_body"));
      return;
    }
    setVerifyError(true);
  }

  async function handleViewPhrase(): Promise<void> {
    if (!(await confirmOwnerForPhrase())) return;
    setBusy("backup");
    try {
      const stored = await getRecoveryPhrase();
      if (stored === null) {
        showAlert(
          t("wallet.backup.no_phrase"),
          t("wallet.backup.no_phrase_body"),
        );
        return;
      }
      setPhrase(stored);
      // Unverified goes back through write-it-down, the way out of that state.
      if (backupVerified) {
        setBackupStep("view");
      } else {
        setVerifyPositionList(pickVerificationPositions());
        setVerifyAnswers({});
        setVerifyError(false);
        setBackupStep("show");
      }
    } catch (err) {
      reportWalletError(err, t("wallet.backup.no_phrase"));
    } finally {
      setBusy(null);
    }
  }

  function closeBackupSheet(): void {
    setBackupStep(null);
    // The phrase is the money. Never leave it in state.
    setPhrase("");
    setVerifyAnswers({});
    setVerifyError(false);
  }

  async function handleRestore(): Promise<void> {
    const input = restoreInput.trim();
    if (!isValidRecoveryPhrase(input)) {
      const unknown = unknownWordsIn(input);
      showAlert(
        t("wallet.backup.invalid_phrase"),
        unknown.length > 0
          ? t("wallet.backup.not_bip39", {
              words: unknown.slice(0, 4).join(", "),
            })
          : t("wallet.backup.invalid_phrase_body"),
      );
      return;
    }
    if (mintList.length === 0) {
      showAlert(
        t("wallet.backup.add_mint_first"),
        t("wallet.backup.add_mint_first_body"),
      );
      return;
    }
    // Coins from the old phrase stay spendable but stop being restorable, so
    // this asks whenever value is held, not only with backup on: the phrase
    // exists from wallet creation. An unreadable phrase counts as a different
    // one, since replacing words the phone could not show is exactly the case
    // to ask about.
    const current = await getRecoveryPhrase().catch(() => undefined);
    const samePhrase =
      typeof current === "string" &&
      normalizeRecoveryPhrase(current) === normalizeRecoveryPhrase(input);
    const holdsValue = accounts.some((a) => a.balance > 0 || a.reserved > 0);
    if (current !== null && !samePhrase && (backupEnabled || holdsValue)) {
      const body = backupEnabled
        ? t("wallet.backup.replace_body")
        : t("wallet.backup.replace_unseen_body");
      if (
        !(await confirmAlert(
          t("wallet.backup.replace_title"),
          body,
          t("wallet.backup.replace"),
        ))
      )
        return;
    }

    setBusy("restore");
    setRestoreResult(null);
    try {
      // Every unit at every mint: a unit left out keeps its coins hidden and
      // its counters behind what the mint has signed.
      const result = await restoreFromRecoveryPhrase({
        phrase: input,
        mintUrls: mintList.map((m) => m.url),
        onProgress: (progress) =>
          setRestoreProgress(
            t("wallet.backup.restore_progress", {
              mint: hostOf(progress.mintUrl),
              step: progress.step,
              total: progress.total,
            }),
          ),
      });
      setRestoreResult(result);
      setRestoreInput("");
    } catch (err) {
      reportWalletError(err, t("wallet.backup.restore_failed"));
    } finally {
      setBusy(null);
      setRestoreProgress(null);
    }
  }

  // ---- Consolidate ----

  async function handleConsolidate(): Promise<void> {
    const target = consolidateTarget;
    if (!target) return;
    const sources = splitAccounts.filter((a) => a.mintUrl !== target);
    if (sources.length === 0) return;

    setBusy("consolidate");
    let moved = 0;
    let fees = 0;
    // Paid out of the source, not yet claimed: in transit, not failed.
    const inTransit: string[] = [];
    const failures: string[] = [];
    try {
      for (const source of sources) {
        try {
          const result = await consolidateMints({
            fromMintUrl: source.mintUrl,
            toMintUrl: target,
            unit: primary.unit,
          });
          if (result.depositPending) {
            inTransit.push(
              t("wallet.mint.deposit_pending", {
                ...amountParts(result.spent - result.fee, primary.unit),
                mint: hostOf(source.mintUrl),
                target: hostOf(target),
              }),
            );
            continue;
          }
          moved += result.received;
          fees += result.fee;
        } catch (err) {
          failures.push(
            `${hostOf(source.mintUrl)}: ${err instanceof WalletError ? err.message : String(err)}`,
          );
        }
      }
      setShowConsolidate(false);
      showAlert(
        moved > 0
          ? t("wallet.mint.moved")
          : inTransit.length > 0
            ? t("wallet.mint.move_pending")
            : t("wallet.mint.nothing_moved"),
        [
          moved > 0
            ? t("wallet.mint.moved_body", {
                ...amountParts(moved, primary.unit),
                mint: hostOf(target),
                fees: amountParts(fees, primary.unit).amount,
              })
            : null,
          inTransit.length > 0 ? inTransit.join("\n") : null,
          failures.length > 0 ? failures.join("\n") : null,
        ]
          .filter(Boolean)
          .join("\n\n"),
      );
    } finally {
      setBusy(null);
    }
  }

  // ---- Lightning withdrawal ----

  async function handleQuoteWithdraw(): Promise<void> {
    const invoice = withdrawInvoice.trim();
    const mintUrl = activeMint ?? mintList[0]?.url;
    if (!invoice || !mintUrl) return;
    setBusy("withdrawQuote");
    try {
      setWithdrawQuote(
        await quoteLightningWithdrawal({ invoice, mintUrl, unit: "sat" }),
      );
    } catch (err) {
      reportWalletError(err, t("wallet.ln.price_failed"));
    } finally {
      setBusy(null);
    }
  }

  async function handlePayWithdraw(): Promise<void> {
    if (!withdrawQuote) return;
    // A confirm left open past the quote's expiry would only be refused. The
    // tap prices it again instead, and the new figures are what the next tap
    // pays, so nothing is paid at a price the user has not seen.
    if (
      withdrawQuote.expiresAtMs !== undefined &&
      withdrawQuote.expiresAtMs - Date.now() < MELT_QUOTE_MARGIN_MS
    ) {
      await handleQuoteWithdraw();
      return;
    }
    const { unit } = withdrawQuote;
    setBusy("withdrawPay");
    try {
      const result = await payLightningInvoice(withdrawQuote);
      // Settling can take seconds, long enough to look away.
      succeeded();
      setShowWithdraw(false);
      setWithdrawQuote(null);
      setWithdrawInvoice("");
      showAlert(
        t("wallet.ln.paid"),
        t(
          result.changeReturned > 0
            ? "wallet.ln.withdrawn_with_change"
            : "wallet.ln.withdrawn",
          {
            ...amountParts(result.paid, unit),
            fee: amountParts(result.fee, unit).amount,
            change: amountParts(result.changeReturned, unit).amount,
          },
        ),
      );
    } catch (err) {
      // Paid, or not knowable yet: the quote must not be offered again, and
      // `reconcile` settles the rest.
      if (
        err instanceof WalletError &&
        (err.inDoubt || err.code === "change-pending")
      ) {
        setShowWithdraw(false);
        setWithdrawQuote(null);
        setWithdrawInvoice("");
      }
      reportWalletError(err, t("wallet.ln.payment_failed"));
    } finally {
      setBusy(null);
    }
  }

  const hasSpendable = accounts.some((a) => a.balance > 0);
  // Why Lightning cannot run right now, shown in place of its description.
  const lightningBlockedReason =
    networkBlock === "internet-off"
      ? T("wallet.choose.internet_off")
      : networkBlock === "tor"
        ? T("wallet.choose.tor_paused")
        : offline
          ? T("wallet.choose.offline")
          : null;
  const depositBlockedReason =
    lightningBlockedReason ??
    (mintList.length === 0 ? T("wallet.choose.needs_mint") : null);

  // The phrase exists from wallet creation. What backup adds is twelve words
  // written down and kept. So it reads safe only once verified: an unconfirmed
  // phrase implies a safety net that is not there.
  const backupSafe = backupEnabled && backupVerified;
  const backupStatus = backupEnabled
    ? backupVerified
      ? T("wallet.backup.on")
      : T("wallet.backup.state_unconfirmed")
    : T("wallet.backup.state_off");

  // Status in plain words. Detail and actions live in the sheet it opens.
  const backupRow = (
    <Pressable
      style={({ pressed }) => [
        styles.backupRow,
        pressed && styles.backupRowPressed,
      ]}
      onPress={() => setShowBackup(true)}
      accessibilityRole="button"
      accessibilityLabel={T("wallet.backup.phrase")}
      accessibilityHint={backupStatus}
    >
      <Feather
        name={backupSafe ? "shield" : "shield-off"}
        size={18}
        color={backupSafe ? Colors.verified : Colors.danger}
      />
      <View style={styles.backupRowText}>
        <Text style={styles.backupRowTitle}>{T("wallet.backup.phrase")}</Text>
        <Text style={styles.backupRowStatus}>{backupStatus}</Text>
      </View>
      <Feather name={chevronForward} size={16} color={Colors.textMuted} />
    </Pressable>
  );

  const backupDetails = (
    <>
      <View style={styles.backupHeader}>
        {/* Only a verified backup gets an intact shield, in verified blue
            (never encrypted green). Off and unconfirmed are both struck red. */}
        <Feather
          name={backupEnabled && backupVerified ? "shield" : "shield-off"}
          size={16}
          color={
            backupEnabled && backupVerified ? Colors.verified : Colors.danger
          }
        />
        <Text style={styles.backupTitle}>{T("wallet.explain.phrase")}</Text>
        <View
          style={[
            styles.pill,
            backupEnabled && backupVerified && styles.pillOn,
            backupEnabled && !backupVerified && styles.pillWarn,
          ]}
          accessibilityLabel={
            backupEnabled
              ? backupVerified
                ? T("wallet.backup.on")
                : T("wallet.backup.state_unconfirmed")
              : T("wallet.backup.state_off")
          }
        >
          <Text
            style={[
              styles.pillText,
              backupEnabled && backupVerified && styles.pillTextOn,
              backupEnabled && !backupVerified && styles.pillTextWarn,
            ]}
          >
            {backupEnabled
              ? backupVerified
                ? T("wallet.backup.badge_on")
                : T("wallet.backup.badge_unconfirmed")
              : T("wallet.backup.badge_off")}
          </Text>
        </View>
      </View>

      {backupEnabled ? (
        <>
          <Text style={styles.backupBody}>
            {T("wallet.backup.on_body_short")}
          </Text>
          {/* Unconfirmed is the most dangerous state: it reads as protected
              while the words live only on the phone that may be lost. */}
          {!backupVerified && (
            <View style={styles.backupWarnRow}>
              <Feather name="alert-triangle" size={13} color={Colors.danger} />
              <Text style={styles.backupWarnText}>
                {T("wallet.backup.unconfirmed_body")}
              </Text>
            </View>
          )}
          {unbackedBalance > 0 && (
            <View style={styles.backupWarnRow}>
              <Feather
                name="alert-circle"
                size={13}
                color={Colors.textSecondary}
              />
              <Text style={styles.backupWarnText}>
                {T("wallet.backup.not_covered", {
                  amount: formatUnitAmount(unbackedBalance, primary.unit),
                })}
              </Text>
            </View>
          )}
        </>
      ) : (
        <Text style={styles.backupBody}>{T("wallet.backup.off_body")}</Text>
      )}

      <View style={styles.backupActions}>
        <Pressable
          style={({ pressed }) => [
            styles.backupBtn,
            pressed && styles.neutralPressed,
          ]}
          onPress={() =>
            switchSheet(() => {
              if (backupEnabled) void handleViewPhrase();
              else void handleStartBackup();
            })
          }
          accessibilityRole="button"
          accessibilityLabel={
            backupEnabled ? T("wallet.backup.view") : T("wallet.backup.setup")
          }
        >
          <Feather
            name={backupEnabled ? "eye" : "key"}
            size={16}
            color={Colors.accent}
          />
          <Text style={styles.backupBtnText}>
            {backupEnabled
              ? T("wallet.backup.view_short")
              : T("wallet.backup.setup_short")}
          </Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.backupBtn,
            networkBlocked && styles.smallBtnDisabled,
            pressed && styles.neutralPressed,
          ]}
          disabled={networkBlocked}
          onPress={() =>
            switchSheet(() => {
              setRestoreInput("");
              setRestoreResult(null);
              setShowRestore(true);
            })
          }
          accessibilityRole="button"
          accessibilityLabel={T("wallet.backup.restore")}
        >
          <Feather name="download-cloud" size={16} color={Colors.accent} />
          <Text style={styles.backupBtnText}>
            {T("wallet.backup.restore_short")}
          </Text>
        </Pressable>
      </View>
    </>
  );

  // ---- Render ----

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={pullRefreshing}
          onRefresh={() => void handlePullRefresh()}
          {...pullRefreshColors}
        />
      }
    >
      {locked && (
        <View style={[styles.banner, styles.bannerDanger]}>
          <Feather name="lock" size={16} color={Colors.danger} />
          <Text style={styles.bannerText}>{T("wallet.balance.locked")}</Text>
        </View>
      )}

      {networkBlock === "internet-off" && !locked && (
        <View style={[styles.banner, styles.bannerWarn]}>
          <Feather name="cloud-off" size={16} color={Colors.textSecondary} />
          <Text style={styles.bannerText}>
            {T("wallet.balance.internet_off", {
              setting: T("settings.network.internet"),
            })}
          </Text>
        </View>
      )}

      {networkBlock === "tor" && !locked && (
        <View style={[styles.banner, styles.bannerTor]}>
          <Feather name="shield" size={16} color={Colors.tor} />
          <Text style={styles.bannerText}>
            {T("wallet.balance.tor_blocked", {
              setting: T("settings.conn.mint_clearnet"),
            })}
          </Text>
        </View>
      )}

      {offline && !networkBlocked && !locked && (
        <View style={[styles.banner, styles.bannerWarn]}>
          <Feather name="wifi-off" size={16} color={Colors.textSecondary} />
          <Text style={styles.bannerText}>{T("wallet.balance.offline")}</Text>
        </View>
      )}

      {mintList.map(({ url, motd, dismissedMotd }) => {
        if (motd === undefined || motd === dismissedMotd) return null;
        const title = T("wallet.mint.notice", { mint: hostOf(url) });
        return (
          <View key={url} style={[styles.banner, styles.bannerWarn]}>
            <Feather name="info" size={16} color={Colors.textSecondary} />
            <View style={styles.noticeBody}>
              <Text style={styles.noticeTitle}>{title}</Text>
              {/* Selectable: a notice can carry an address to write to. */}
              <Text
                style={[
                  styles.noticeText,
                  { textAlign: contentTextAlign(motd) },
                ]}
                selectable
              >
                {motd}
              </Text>
            </View>
            <Pressable
              style={({ pressed }) => pressed && styles.noticePressed}
              onPress={() => updateMint(url, { dismissedMotd: motd })}
              hitSlop={hitSlopFor(NOTICE_CLOSE_SIZE)}
              accessibilityRole="button"
              accessibilityLabel={T("mesh.banner.dismiss", { label: title })}
            >
              <Feather
                name="x"
                size={NOTICE_CLOSE_SIZE}
                color={Colors.textMuted}
              />
            </Pressable>
          </View>
        );
      })}

      <View style={styles.balanceCard}>
        {/* Hidden from screen readers: a triple-tap is all it answers. */}
        <Pressable
          style={styles.cardMark}
          onPress={cardMark.onTap}
          hitSlop={CARD_MARK_SLOP}
          accessible={false}
        >
          <Animated.View style={{ transform: [{ translateY: cardMark.hop }] }}>
            <PixelBird
              color={Colors.textInverse}
              cell={CARD_MARK_CELL}
              frame={cardMark.frame}
            />
          </Animated.View>
        </Pressable>
        <UpperText style={styles.balanceLabel}>
          {T("wallet.balance.spendable")}
        </UpperText>
        {/* Tap toggles sats and bitcoin. No animation: a balance that morphs
            is one people stop trusting. */}
        <Pressable
          style={({ pressed }) => [
            styles.balanceRow,
            pressed && styles.balanceRowPressed,
          ]}
          onPress={toggleBitcoinUnit}
          disabled={primary.unit !== "sat"}
          accessibilityRole="button"
          accessibilityLabel={T("wallet.balance.a11y", {
            value: headline.value,
            unit: headline.label,
          })}
          accessibilityHint={
            primary.unit === "sat" ? T("wallet.balance.unit_hint") : undefined
          }
        >
          {/* Shrinks rather than wraps, so a large balance at a large OS
              text size stays on one line beside its unit: the one number
              that must never be half-visible. */}
          <Text
            style={styles.balanceAmount}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.6}
          >
            {headline.value}
          </Text>
          <Text style={styles.balanceUnit}>{headline.label}</Text>
        </Pressable>

        {/* Unconfirmed coins are spendable, so the headline counts them and
            this names them. What is not spendable is never folded in. */}
        {primary.unverified > 0 && (
          <View style={styles.balanceNote}>
            <Feather name="clock" size={12} color={Colors.textInverse} />
            <Text style={styles.balanceNoteText}>
              {T("wallet.balance.unconfirmed_note", {
                amount: showAmount(primary.unverified, primary.unit),
              })}
            </Text>
          </View>
        )}
        {primary.reserved > 0 && (
          <View style={styles.balanceNote}>
            <Feather
              name="arrow-up-right"
              size={12}
              color={Colors.textInverse}
            />
            <Text style={styles.balanceNoteText}>
              {T("wallet.balance.reserved_note", {
                amount: showAmount(primary.reserved, primary.unit),
              })}
            </Text>
          </View>
        )}
        {unitTotals
          .filter((u) => u.unit !== primary.unit && u.balance > 0)
          .map((u) => (
            <View key={u.unit} style={styles.balanceNote}>
              <Text style={styles.balanceNoteText}>
                {T("wallet.balance.other_mint_note", {
                  amount: showAmount(u.balance, u.unit),
                })}
              </Text>
            </View>
          ))}
        {pendingDeposits.length > 0 && (
          <View style={styles.balanceNote}>
            <Feather name="download" size={12} color={Colors.textInverse} />
            <Text style={styles.balanceNoteText}>
              {TP("wallet.ln.pending_deposits", pendingDeposits.length)}
            </Text>
          </View>
        )}
        {holdsTestMoney && (
          <View style={styles.balanceNote}>
            <Text style={styles.balanceNoteText}>
              {T("wallet.balance.test_mint_note")}
            </Text>
          </View>
        )}
        {/* Send dims on an empty balance rather than opening a list that can
            only fail. */}
        <View style={styles.actionRow}>
          <ActionButton
            styles={styles}
            Colors={Colors}
            icon="arrow-down"
            label={T("wallet.explain.receive")}
            a11yLabel={T("wallet.explain.receive")}
            disabled={locked}
            onPress={() => setChooser("receive")}
          />
          <ActionButton
            styles={styles}
            Colors={Colors}
            icon="arrow-up"
            label={T("wallet.explain.send")}
            a11yLabel={
              hasSpendable
                ? T("wallet.explain.send")
                : T("wallet.action.send_disabled")
            }
            disabled={locked || !hasSpendable}
            onPress={() => setChooser("send")}
          />
          <ActionButton
            styles={styles}
            Colors={Colors}
            icon="maximize"
            label={T("wallet.action.scan")}
            a11yLabel={T("wallet.action.scan_a11y")}
            disabled={locked}
            onPress={() => openScanner("any")}
          />
          <ActionButton
            styles={styles}
            Colors={Colors}
            icon="database"
            label={T("wallet.mint.title")}
            a11yLabel={T("wallet.mint.title")}
            disabled={locked}
            onPress={() => setShowMints(true)}
          />
        </View>
      </View>

      {backupRow}

      {/* Always shown, so an empty wallet does not look like a lost history. */}
      <View style={styles.section}>
        <UpperText style={styles.sectionTitle}>
          {T("wallet.activity.title")}
        </UpperText>
        {/* Unclaimed sends lead: their proofs are reserved, not spent, and
            this card is the only way back to that value. */}
        {pendingSends.map((tx) => {
          // Only a plain send can be taken back or settled by hand. A nutzap is
          // the recipient's, and reconcile closes it.
          const reclaimable =
            tx.kind === "send" && reserved[tx.id] !== undefined;
          const token = tx.token;
          const errorText = txErrorText(tx);
          return (
            <View key={tx.id} style={styles.pendingCard}>
              <View style={styles.pendingHeader}>
                <Feather name="clock" size={15} color={Colors.textSecondary} />
                <Text style={styles.pendingAmount}>
                  {formatUnitAmount(tx.amount, tx.unit)}
                </Text>
                <Text style={styles.pendingTime}>
                  {formatAgo(tx.createdAtMs, nowMs)}
                </Text>
              </View>
              <Text style={styles.pendingBody}>
                {reclaimable
                  ? t("wallet.pending.reserved_desc")
                  : t("wallet.pending.locked_desc")}
                {errorText !== null ? `\n\n${errorText}` : ""}
              </Text>
              <View style={styles.pendingActions}>
                {token !== undefined && (
                  <>
                    <Pressable
                      style={({ pressed }) => [
                        styles.pendingBtn,
                        pressed && styles.neutralPressed,
                      ]}
                      onPress={() => setQrToken(tx)}
                      accessibilityRole="button"
                      accessibilityLabel={t("wallet.pending.show_qr")}
                    >
                      <Text style={styles.pendingBtnText}>QR</Text>
                    </Pressable>
                    <Pressable
                      style={({ pressed }) => [
                        styles.pendingBtn,
                        pressed && styles.neutralPressed,
                      ]}
                      onPress={() => void handleCopyToken(token)}
                      accessibilityRole="button"
                      accessibilityLabel={t("wallet.pending.copy_again")}
                    >
                      <Text style={styles.pendingBtnText}>
                        {T("common.copy")}
                      </Text>
                    </Pressable>
                    <Pressable
                      style={({ pressed }) => [
                        styles.pendingBtn,
                        pressed && styles.neutralPressed,
                      ]}
                      onPress={() => handleShareToken(token)}
                      accessibilityRole="button"
                      accessibilityLabel={t("wallet.pending.share_again")}
                    >
                      <Text style={styles.pendingBtnText}>
                        {T("common.share")}
                      </Text>
                    </Pressable>
                  </>
                )}
                {reclaimable && (
                  <Pressable
                    style={({ pressed }) => [
                      styles.pendingBtn,
                      pressed && styles.neutralPressed,
                    ]}
                    onPress={() => markDelivered(tx.id)}
                    accessibilityRole="button"
                    accessibilityLabel={t("wallet.pending.mark_delivered")}
                  >
                    <Text style={styles.pendingBtnText}>
                      {t("wallet.pending.delivered")}
                    </Text>
                  </Pressable>
                )}
                {reclaimable && (
                  <Pressable
                    style={({ pressed }) => [
                      styles.pendingBtn,
                      styles.pendingBtnDanger,
                      pressed && styles.accentPressed,
                    ]}
                    onPress={() => handleReclaim(tx)}
                    accessibilityRole="button"
                    accessibilityLabel={t("wallet.pending.reclaim_into")}
                  >
                    <Text style={styles.pendingBtnDangerText}>
                      {T("wallet.reclaim.confirm")}
                    </Text>
                  </Pressable>
                )}
              </View>
            </View>
          );
        })}
        {history.length === 0 ? (
          <>
            <View style={styles.activityEmpty}>
              <Text style={styles.emptyTitle}>{T("wallet.activity.none")}</Text>
            </View>
            <Text style={styles.activityHint}>{activityHint}</Text>
          </>
        ) : (
          <View style={styles.historyCard}>
            {visibleActivity.map((tx, index) => (
              <View key={tx.id}>
                {index > 0 && <View style={styles.historyDivider} />}
                <View style={styles.historyRow}>
                  <Feather
                    name={txIcon(tx)}
                    size={15}
                    color={
                      tx.status === "failed"
                        ? Colors.danger
                        : Colors.textSecondary
                    }
                    style={styles.historyIcon}
                  />
                  <View style={styles.historyText}>
                    <Text style={styles.historyTitle}>{txTitle(tx)}</Text>
                    <Text style={styles.historySub}>
                      {formatAgo(tx.createdAtMs, nowMs)}
                      {" · "}
                      {hostOf(tx.mintUrl)}
                      {txStatusNote(tx) !== undefined
                        ? ` · ${txStatusNote(tx)}`
                        : ""}
                    </Text>
                    {/* Every kind shows its reason, including a melt with no
                        answer whose payment may have gone through. */}
                    {txErrorText(tx) !== null ? (
                      <Text style={styles.historyError}>{txErrorText(tx)}</Text>
                    ) : null}
                    {/* Coins the mint refused, received or reclaimed: no
                        longer counted, but the token is still offered. A
                        failed row keeps one for nothing else. */}
                    {tx.status === "failed" && tx.token !== undefined ? (
                      <Pressable
                        style={({ pressed }) => [
                          styles.pendingBtn,
                          styles.historyTokenBtn,
                          pressed && styles.neutralPressed,
                        ]}
                        onPress={() =>
                          void handleCopyRefusedToken(tx.token ?? "")
                        }
                        accessibilityRole="button"
                        accessibilityLabel={t("wallet.activity.copy_refused")}
                      >
                        <Text style={styles.pendingBtnText}>
                          {T("common.copy")}
                        </Text>
                      </Pressable>
                    ) : null}
                  </View>
                  <Text
                    style={[
                      styles.historyAmount,
                      isVoided(tx)
                        ? styles.historyVoid
                        : isNeutral(tx) && styles.historyNeutral,
                    ]}
                  >
                    {isVoided(tx) || isNeutral(tx)
                      ? ""
                      : isCredit(tx)
                        ? "+"
                        : "−"}
                    {formatAmount(tx.amount, tx.unit, "sat").value}
                  </Text>
                </View>
              </View>
            ))}
            {moreActivity > 0 && (
              <>
                <View style={styles.historyDivider} />
                <Pressable
                  style={({ pressed }) => [
                    styles.historyMoreRow,
                    pressed && styles.listRowPressed,
                  ]}
                  onPress={() =>
                    setActivityLimit((limit) => limit + ACTIVITY_PAGE)
                  }
                  accessibilityRole="button"
                  accessibilityLabel={TP(
                    "wallet.activity.show_more_a11y",
                    moreActivity,
                  )}
                >
                  <Text style={styles.historyMoreText}>
                    {TP("wallet.activity.show_more", moreActivity)}
                  </Text>
                  <Feather
                    name="chevron-down"
                    size={14}
                    color={Colors.textMuted}
                  />
                </Pressable>
              </>
            )}
            {activityExpanded && (
              <>
                <View style={styles.historyDivider} />
                <Pressable
                  style={({ pressed }) => [
                    styles.historyMoreRow,
                    pressed && styles.listRowPressed,
                  ]}
                  onPress={() => setActivityLimit(ACTIVITY_COLLAPSED_COUNT)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: true }}
                  accessibilityLabel={T("wallet.activity.show_fewer")}
                >
                  <Text style={styles.historyMoreText}>
                    {T("wallet.activity.show_less")}
                  </Text>
                  <Feather
                    name="chevron-up"
                    size={14}
                    color={Colors.textMuted}
                  />
                </Pressable>
              </>
            )}
          </View>
        )}
      </View>

      {/* ---- Sheets ---- */}

      <BottomSheet
        visible={chooser === "receive"}
        onClose={() => setChooser(null)}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>{T("wallet.explain.receive")}</Text>
        <ChoiceList
          choices={[
            {
              key: "scan",
              icon: "maximize",
              title: T("wallet.choose.scan"),
              detail: T("wallet.choose.scan_desc"),
              // Ecash only: inside Receive, an invoice or npub would turn the
              // scan into a payment. The card's Scan is the one that routes.
              onPress: () => openScanner("token"),
            },
            {
              key: "paste",
              icon: "clipboard",
              title: T("wallet.choose.paste"),
              detail: T("wallet.choose.paste_desc"),
              onPress: () => void openReceiveFromClipboard(),
            },
            {
              key: "topup",
              icon: "download",
              title: T("wallet.choose.topup"),
              detail: depositBlockedReason ?? T("wallet.choose.topup_desc"),
              disabled: depositBlockedReason !== null,
              onPress: () =>
                switchSheet(() => {
                  setActiveMint(mintList[0]?.url ?? null);
                  setDeposit(null);
                  setShowDeposit(true);
                }),
            },
          ]}
        />
        <Pressable
          style={({ pressed }) => [
            styles.modalCancel,
            pressed && styles.neutralPressed,
          ]}
          onPress={() => setChooser(null)}
          accessibilityRole="button"
          accessibilityLabel={T("common.cancel")}
        >
          <Text style={styles.modalCancelText}>{T("common.cancel")}</Text>
        </Pressable>
      </BottomSheet>

      <BottomSheet
        visible={chooser === "send"}
        onClose={() => setChooser(null)}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>{T("wallet.explain.send")}</Text>
        <ChoiceList
          choices={[
            {
              key: "token",
              icon: "grid",
              title: T("wallet.choose.token"),
              detail: T("wallet.choose.token_desc"),
              onPress: () => switchSheet(() => setShowSend(true)),
            },
            {
              key: "zap",
              icon: "zap",
              title: T("wallet.choose.zap"),
              detail: T("wallet.choose.zap_desc"),
              onPress: () => switchSheet(() => setShowZap(true)),
            },
            {
              key: "invoice",
              icon: "upload",
              title: T("wallet.choose.invoice"),
              detail: lightningBlockedReason ?? T("wallet.choose.invoice_desc"),
              disabled: lightningBlockedReason !== null,
              onPress: () =>
                switchSheet(() => {
                  setActiveMint(splitAccounts[0]?.mintUrl ?? null);
                  setWithdrawQuote(null);
                  setShowWithdraw(true);
                }),
            },
          ]}
        />
        <Pressable
          style={({ pressed }) => [
            styles.modalCancel,
            pressed && styles.neutralPressed,
          ]}
          onPress={() => setChooser(null)}
          accessibilityRole="button"
          accessibilityLabel={T("common.cancel")}
        >
          <Text style={styles.modalCancelText}>{T("common.cancel")}</Text>
        </Pressable>
      </BottomSheet>

      <BottomSheet
        visible={showMints}
        onClose={() => setShowMints(false)}
        sheetStyle={[styles.modalSheet, styles.scrollSheet]}
        scrollable
      >
        <View style={styles.sheetHeader}>
          <Text style={styles.modalTitle}>{T("wallet.mint.title")}</Text>
          {mintList.length > 0 && (
            <Text style={styles.sheetHeaderNote}>
              {formatNumber(mintList.length)}
            </Text>
          )}
        </View>
        <ScrollView
          contentContainerStyle={styles.sheetList}
          showsVerticalScrollIndicator={false}
        >
          {visibleAccounts.length === 0 ? (
            <Text style={styles.modalSubtitle}>
              {T("wallet.mint.none_desc")}
            </Text>
          ) : (
            <View style={styles.listGroup}>
              {visibleAccounts.map((account, index) => {
                const record = mints[account.mintUrl];
                const shown = formatAmount(
                  account.balance,
                  account.unit,
                  bitcoinUnit,
                );
                const meta = [
                  record?.name !== undefined ? hostOf(account.mintUrl) : null,
                  account.unverified > 0
                    ? TP("wallet.mint.unconfirmed_count", account.unverified)
                    : null,
                ].filter((part) => part !== null);
                return (
                  <View key={account.key}>
                    {index > 0 && <View style={styles.listDivider} />}
                    <Pressable
                      style={({ pressed }) => [
                        styles.listRow,
                        pressed && styles.listRowPressed,
                      ]}
                      onPress={() => openMintActions(account)}
                      accessibilityRole="button"
                      accessibilityLabel={
                        record?.name ?? hostOf(account.mintUrl)
                      }
                      accessibilityHint={`${shown.value} ${shown.label}`}
                    >
                      <View style={styles.listIcon}>
                        {refreshingMint === account.mintUrl ? (
                          <ActivityIndicator
                            size="small"
                            color={Colors.textSecondary}
                          />
                        ) : (
                          <Feather
                            name="database"
                            size={16}
                            color={Colors.textPrimary}
                          />
                        )}
                      </View>
                      <View style={styles.listText}>
                        <View style={styles.mintNameRow}>
                          <Text style={styles.listTitle} numberOfLines={1}>
                            {record?.name ?? hostOf(account.mintUrl)}
                          </Text>
                          {isLikelyTestMint({
                            url: account.mintUrl,
                            name: record?.name,
                            description: record?.description,
                            demo: record?.demo,
                          }) && (
                            <View style={styles.testBadge}>
                              <UpperText style={styles.testBadgeText}>
                                {T("wallet.mint.test_badge")}
                              </UpperText>
                            </View>
                          )}
                        </View>
                        {meta.length > 0 && (
                          <Text style={styles.listMeta} numberOfLines={1}>
                            {meta.join(" · ")}
                          </Text>
                        )}
                      </View>
                      <View style={styles.listAmount}>
                        <Text style={styles.mintBalance}>{shown.value}</Text>
                        <Text style={styles.mintUnit}>{shown.label}</Text>
                      </View>
                    </Pressable>
                  </View>
                );
              })}
            </View>
          )}

          {/* Two mints' ecash can never form one token, so Lightning is the
              only way to merge them. */}
          {splitAccounts.length > 1 && (
            <ChoiceList
              choices={[
                {
                  key: "consolidate",
                  icon: "git-merge",
                  title: T("wallet.mint.consolidate"),
                  detail:
                    lightningBlockedReason ??
                    TP("wallet.mint.split_across", splitAccounts.length),
                  disabled: lightningBlockedReason !== null,
                  onPress: () =>
                    switchSheet(() => {
                      setConsolidateTarget(splitAccounts[0].mintUrl);
                      setShowConsolidate(true);
                    }),
                },
              ]}
            />
          )}

          <Pressable
            style={({ pressed }) => [
              styles.modalConfirm,
              styles.pillWithIcon,
              pressed && styles.accentPressed,
            ]}
            onPress={() => switchSheet(() => setShowAddMint(true))}
            accessibilityRole="button"
            accessibilityLabel={T("wallet.mint.add")}
          >
            <Feather name="plus" size={16} color={Colors.textInverse} />
            <Text style={styles.modalConfirmText}>{T("wallet.mint.add")}</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.modalCancel,
              pressed && styles.neutralPressed,
            ]}
            onPress={() => setShowMints(false)}
            accessibilityRole="button"
            accessibilityLabel={T("common.done")}
          >
            <Text style={styles.modalCancelText}>{T("common.done")}</Text>
          </Pressable>
        </ScrollView>
      </BottomSheet>

      <BottomSheet
        visible={showBackup}
        onClose={() => setShowBackup(false)}
        sheetStyle={[styles.modalSheet, styles.scrollSheet]}
        scrollable
      >
        <ScrollView
          contentContainerStyle={styles.sheetList}
          showsVerticalScrollIndicator={false}
        >
          {backupDetails}
        </ScrollView>
      </BottomSheet>

      <HelpSheet visible={showHelp} onClose={() => setShowHelp(false)} />

      <BottomSheet
        visible={showReceive}
        onClose={() => setShowReceive(false)}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>{T("wallet.receive.title")}</Text>
        <Text style={styles.modalSubtitle}>{T("wallet.receive.body")}</Text>
        {myNpub !== null && (
          <Pressable
            style={({ pressed }) => [
              styles.npubRow,
              pressed && styles.neutralPressed,
            ]}
            onPress={() => {
              void Clipboard.setStringAsync(myNpub);
              acknowledged();
              showAlert(T("common.copied"), t("wallet.nostr.copied_body"));
            }}
            accessibilityRole="button"
            accessibilityLabel={T("wallet.nostr.copy_key")}
          >
            <View style={styles.npubText}>
              <Text style={styles.npubLabel}>{T("wallet.nostr.your_key")}</Text>
              <Text style={styles.npubValue} numberOfLines={1}>
                {myNpub}
              </Text>
            </View>
            <Feather name="copy" size={16} color={Colors.accent} />
          </Pressable>
        )}
        <View style={styles.fieldWithTools}>
          <TextInput
            style={[styles.tokenInput, styles.fieldInput]}
            value={tokenInput}
            onChangeText={setTokenInput}
            placeholder="cashuB..."
            placeholderTextColor={Colors.textMuted}
            multiline
            numberOfLines={3}
            autoCapitalize="none"
            autoCorrect={false}
            selectionColor={Colors.selection}
          />
          <View style={styles.fieldTools}>
            <Pressable
              style={({ pressed }) => [
                styles.fieldTool,
                pressed && styles.neutralPressed,
              ]}
              onPress={() => void handlePasteToken()}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.receive.paste")}
            >
              <Feather name="clipboard" size={18} color={Colors.textMuted} />
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.fieldTool,
                pressed && styles.neutralPressed,
              ]}
              onPress={() => openScanner("token", true)}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.receive.scan")}
            >
              <Feather name="camera" size={18} color={Colors.textMuted} />
            </Pressable>
          </View>
        </View>
        <SheetActions
          confirmLabel={
            busy === "receive"
              ? T("wallet.receive.receiving")
              : T("wallet.explain.receive")
          }
          confirmDisabled={!tokenInput.trim() || busy !== null || locked}
          onConfirm={() => void handleReceive()}
          onCancel={() => setShowReceive(false)}
        />
      </BottomSheet>

      <BottomSheet
        visible={showSend}
        onClose={() => setShowSend(false)}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>{T("wallet.send.title")}</Text>
        <Text style={styles.modalSubtitle}>{T("wallet.send.body")}</Text>
        <TextInput
          style={styles.tokenInput}
          value={sendAmount}
          onChangeText={setSendAmount}
          placeholder={T("wallet.send.amount_in", {
            unit: unitLabel(primary.unit),
          })}
          placeholderTextColor={Colors.textMuted}
          keyboardType={amountKeyboard}
          returnKeyType="next"
          selectionColor={Colors.selection}
        />
        <TextInput
          style={[styles.tokenInput, styles.tokenInputCompact]}
          value={sendMemo}
          onChangeText={setSendMemo}
          placeholder={T("wallet.send.memo")}
          placeholderTextColor={Colors.textMuted}
          autoCapitalize="sentences"
          selectionColor={Colors.selection}
        />
        <SheetActions
          confirmLabel={
            busy === "send" ? T("wallet.send.building") : T("wallet.send.build")
          }
          confirmDisabled={!sendAmount.trim() || busy !== null || locked}
          onConfirm={() => void handleSend()}
          onCancel={() => {
            setShowSend(false);
            setSendAmount("");
            setSendMemo("");
          }}
        />
      </BottomSheet>

      <BottomSheet
        visible={showZap}
        onClose={() => setShowZap(false)}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>{T("wallet.zap.title")}</Text>
        <Text style={styles.modalSubtitle}>{T("wallet.zap.body")}</Text>
        {zapContacts.length > 0 && (
          <View style={styles.zapContacts}>
            {zapContacts.map((contact) => {
              const hex = contact.nostrPubkeyHex;
              if (hex === undefined) return null;
              const selected = zapNpub === hex;
              return (
                <Pressable
                  key={contact.peerID}
                  style={({ pressed }) => [
                    styles.zapContactChip,
                    selected && styles.zapContactChipOn,
                    pressed && styles.neutralPressed,
                  ]}
                  onPress={() => setZapNpub(selected ? "" : hex)}
                  hitSlop={CHIP_HIT_SLOP}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={T("wallet.zap.contact", {
                    name: contact.nickname,
                  })}
                >
                  <Text
                    style={[
                      styles.zapContactText,
                      selected && styles.zapContactTextOn,
                    ]}
                    numberOfLines={1}
                  >
                    {contact.nickname}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
        <TextInput
          style={styles.tokenInput}
          value={zapNpub}
          onChangeText={setZapNpub}
          placeholder={T("wallet.zap.pubkey_placeholder")}
          placeholderTextColor={Colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          selectionColor={Colors.selection}
        />
        <TextInput
          style={[styles.tokenInput, styles.tokenInputCompact]}
          value={zapAmount}
          onChangeText={setZapAmount}
          placeholder={T("wallet.send.amount_in", {
            unit: unitLabel(primary.unit),
          })}
          placeholderTextColor={Colors.textMuted}
          keyboardType={amountKeyboard}
          selectionColor={Colors.selection}
        />
        <TextInput
          style={[styles.tokenInput, styles.tokenInputCompact]}
          value={zapNote}
          onChangeText={setZapNote}
          placeholder={T("wallet.pay.memo")}
          placeholderTextColor={Colors.textMuted}
          autoCapitalize="sentences"
          selectionColor={Colors.selection}
        />
        <SheetActions
          confirmLabel={
            busy === "zap" ? T("wallet.zap.sending") : T("wallet.explain.zap")
          }
          confirmDisabled={
            !zapNpub.trim() || !zapAmount.trim() || busy !== null || locked
          }
          onConfirm={() => void handleZap()}
          onCancel={() => {
            setShowZap(false);
            setZapNpub("");
            setZapAmount("");
            setZapNote("");
          }}
        />
      </BottomSheet>

      <BottomSheet
        visible={showAddMint}
        onClose={() => setShowAddMint(false)}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>{T("wallet.explain.add_mint")}</Text>
        <Text style={styles.modalSubtitle}>{T("wallet.mint.add_body")}</Text>
        <TextInput
          style={styles.tokenInput}
          value={mintUrlInput}
          onChangeText={setMintUrlInput}
          placeholder="https://mint.example.com"
          placeholderTextColor={Colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          returnKeyType="done"
          selectionColor={Colors.selection}
        />
        <SheetActions
          confirmLabel={
            busy === "addMint" ? T("wallet.mint.checking") : T("common.add")
          }
          confirmDisabled={!mintUrlInput.trim() || busy !== null || locked}
          onConfirm={() => void handleAddMint()}
          onCancel={() => {
            setShowAddMint(false);
            setMintUrlInput("");
          }}
        />
      </BottomSheet>

      {/* Generated token: the send has reserved proofs but not spent them.
          Taller than a phone once the QR and four hand-offs stack, so the body
          scrolls and the decision stays pinned where a thumb can reach it. */}
      <BottomSheet
        visible={pending !== null}
        onClose={() => setPending(null)}
        sheetStyle={[styles.modalSheet, styles.scrollSheet]}
        scrollable
      >
        <ScrollView
          contentContainerStyle={styles.sheetBody}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.generatedHeader}>
            <Feather name="check-circle" size={28} color={Colors.success} />
            <View style={styles.generatedAmountRow}>
              <Text style={styles.generatedAmount}>
                {pending === null
                  ? ""
                  : amountParts(pending.amount, pending.unit).amount}
              </Text>
              <Text style={styles.generatedUnit}>
                {pending === null ? "" : unitLabel(pending.unit)}
              </Text>
            </View>
            <Text style={styles.generatedMint} numberOfLines={1}>
              {pending ? hostOf(pending.mintUrl) : ""}
            </Text>
            {pending && pending.fee > 0 && (
              <Text style={styles.generatedMint}>
                {T("wallet.send.fee_note", {
                  spend: amountParts(pending.spend, pending.unit).amount,
                  unit: unitLabel(pending.unit),
                  fee: amountParts(pending.fee, pending.unit).amount,
                })}
              </Text>
            )}
            {/* Fees are cached so a send prices offline, but a mint that has
                raised its input fee since takes more than the quote said.
                Shown only once the cache is stale, so the usual case is quiet. */}
            {pendingStaleDays !== null && (
              <Text style={styles.generatedMint}>
                {TP("wallet.send.stale_fee_note", pendingStaleDays)}
              </Text>
            )}
            {pending?.unverified === true && (
              <Text style={styles.generatedMint}>
                {T("wallet.send.unverified_note")}
              </Text>
            )}
          </View>
          {/* A QR, since every Cashu wallet scans one. Text is the fallback for
              a token too large to encode (an unusually fragmented balance). */}
          {pending !== null && canEncodeTokenQr(pending.token) ? (
            <View style={styles.qrFrame}>
              <QRCode
                value={tokenQrPayload(pending.token)}
                size={qrSize}
                ecl={TOKEN_QR_ERROR_CORRECTION}
                color="#000000"
                backgroundColor="#FFFFFF"
              />
            </View>
          ) : (
            <>
              <View style={styles.readonlyValueBox}>
                <Text
                  style={styles.readonlyValue}
                  selectable
                  numberOfLines={3}
                  ellipsizeMode="tail"
                >
                  {pending?.token ?? ""}
                </Text>
              </View>
              <Text style={styles.generatedHint}>
                {T("wallet.send.qr_too_big")}
              </Text>
            </>
          )}
          <Text style={styles.generatedHint}>
            {T("wallet.send.bearer_note")}
          </Text>
          <View style={styles.generatedActions}>
            <Pressable
              style={({ pressed }) => [
                styles.generatedActionBtn,
                pressed && styles.generatedActionBtnPressed,
              ]}
              onPress={() => pending && void handleCopyToken(pending.token)}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.send.copy_token")}
            >
              <Feather name="copy" size={18} color={Colors.accent} />
              <Text style={styles.generatedActionText}>{T("common.copy")}</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.generatedActionBtn,
                pressed && styles.generatedActionBtnPressed,
              ]}
              onPress={() => pending && handleShareToken(pending.token)}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.send.share_token")}
            >
              <Feather name="share" size={18} color={Colors.accent} />
              <Text style={styles.generatedActionText}>
                {T("common.share")}
              </Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.generatedActionBtn,
                pressed && styles.generatedActionBtnPressed,
              ]}
              onPress={() => pending && void openTokenInWallet(pending.token)}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.send.open_in_wallet")}
            >
              <Feather name="external-link" size={18} color={Colors.accent} />
              <Text style={styles.generatedActionText}>
                {T("wallet.send.open_in_wallet_short")}
              </Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.generatedActionBtn,
                pressed && styles.generatedActionBtnPressed,
              ]}
              onPress={() => setShowPeerPicker(true)}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.send.to_peer")}
            >
              <Feather name="radio" size={18} color={Colors.accent} />
              <Text style={styles.generatedActionText}>
                {T("wallet.send.to_peer_short")}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
        <View style={styles.modalActions}>
          <Pressable
            style={({ pressed }) => [
              styles.modalConfirm,
              pressed && styles.accentPressed,
            ]}
            onPress={() => pending && markDelivered(pending.txId)}
            accessibilityRole="button"
            accessibilityLabel={T("wallet.send.mark_delivered")}
          >
            <Text style={styles.modalConfirmText}>
              {T("wallet.send.they_got_it")}
            </Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.modalCancel,
              pressed && styles.neutralPressed,
            ]}
            onPress={() => setPending(null)}
            accessibilityRole="button"
            accessibilityLabel={T("wallet.send.keep_pending")}
          >
            <Text style={styles.modalCancelText}>
              {T("wallet.send.decide_later")}
            </Text>
          </Pressable>
        </View>
      </BottomSheet>

      <DepositSheet
        visible={showDeposit}
        onClose={() => setShowDeposit(false)}
        deposit={deposit}
        onDepositChange={setDeposit}
        mints={mintList}
        activeMint={activeMint}
        onSelectMint={setActiveMint}
        busy={busy}
        onBusyChange={setBusy}
        qrSize={qrSize}
      />

      {/* Lightning withdrawal */}
      <BottomSheet
        visible={showWithdraw}
        onClose={() => {
          setShowWithdraw(false);
          setWithdrawQuote(null);
        }}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>{T("wallet.ln.withdraw_title")}</Text>
        <Text style={styles.modalSubtitle}>{T("wallet.ln.withdraw_body")}</Text>
        <View style={styles.fieldWithTools}>
          <TextInput
            style={[
              styles.tokenInput,
              styles.tokenInputMono,
              styles.fieldInput,
            ]}
            value={withdrawInvoice}
            onChangeText={(text) => {
              setWithdrawInvoice(text);
              setWithdrawQuote(null);
            }}
            placeholder="lnbc..."
            placeholderTextColor={Colors.textMuted}
            multiline
            numberOfLines={3}
            autoCapitalize="none"
            autoCorrect={false}
            selectionColor={Colors.selection}
          />
          <View style={styles.fieldTools}>
            <Pressable
              style={({ pressed }) => [
                styles.fieldTool,
                pressed && styles.neutralPressed,
              ]}
              onPress={() => openScanner("invoice", true)}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.ln.scan_invoice")}
            >
              <Feather name="camera" size={18} color={Colors.textMuted} />
            </Pressable>
          </View>
        </View>
        <MintPicker
          label={T("wallet.ln.paid_from")}
          options={splitAccounts.map((a) => ({
            mintUrl: a.mintUrl,
            sub: t("wallet.mint.available_amount", {
              ...amountParts(a.balance, a.unit),
            }),
          }))}
          selected={activeMint}
          onSelect={(url) => {
            setActiveMint(url);
            // A quote is priced against one mint's fees.
            setWithdrawQuote(null);
          }}
        />
        {withdrawQuote && (
          <View style={styles.quoteBox}>
            <QuoteRow
              styles={styles}
              label={T("wallet.ln.invoice")}
              value={formatUnitAmount(withdrawQuote.amount, withdrawQuote.unit)}
            />
            <QuoteRow
              styles={styles}
              label={T("wallet.ln.routing_reserve")}
              value={T("wallet.ln.up_to", {
                ...amountParts(withdrawQuote.feeReserve, withdrawQuote.unit),
              })}
            />
            <QuoteRow
              styles={styles}
              label={T("wallet.ln.reserved")}
              value={T("wallet.ln.amount_unit", {
                ...amountParts(withdrawQuote.total, withdrawQuote.unit),
              })}
            />
          </View>
        )}
        <SheetActions
          confirmLabel={
            withdrawQuote
              ? busy === "withdrawPay"
                ? T("wallet.ln.paying")
                : T("wallet.ln.pay_amount", {
                    ...amountParts(withdrawQuote.amount, withdrawQuote.unit),
                  })
              : busy === "withdrawQuote"
                ? T("wallet.mint.checking")
                : T("wallet.ln.get_quote")
          }
          confirmDisabled={!withdrawInvoice.trim() || busy !== null}
          onConfirm={() =>
            void (withdrawQuote ? handlePayWithdraw() : handleQuoteWithdraw())
          }
          onCancel={() => {
            setShowWithdraw(false);
            setWithdrawQuote(null);
            setWithdrawInvoice("");
          }}
        />
      </BottomSheet>

      {/* Recovery phrase: warn -> show -> verify, or view when already set up */}
      <BottomSheet
        visible={backupStep !== null}
        onClose={closeBackupSheet}
        sheetStyle={styles.modalSheet}
        scrollable
      >
        {backupStep === "warn" && (
          <>
            <Text style={styles.modalTitle}>
              {T("wallet.backup.setup_title")}
            </Text>
            <Text style={styles.modalSubtitle}>
              {T("wallet.backup.about_to_see")}
            </Text>
            {[
              T("wallet.backup.warn_secret"),
              T("wallet.backup.warn_paper"),
              T("wallet.backup.warn_scope"),
              T("wallet.backup.warn_mints"),
            ].map((line) => (
              <View key={line} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{line}</Text>
              </View>
            ))}
            <SheetActions
              confirmLabel={
                busy === "backup"
                  ? T("wallet.backup.preparing")
                  : T("wallet.backup.show_phrase")
              }
              confirmDisabled={busy !== null}
              onConfirm={() => void handleRevealPhrase()}
              onCancel={closeBackupSheet}
            />
          </>
        )}

        {(backupStep === "show" || backupStep === "view") && (
          <>
            <Text style={styles.modalTitle}>
              {backupStep === "view"
                ? T("wallet.backup.your_phrase")
                : T("wallet.backup.write_down")}
            </Text>
            <Text style={styles.modalSubtitle}>
              {T("wallet.backup.exact_order")}
            </Text>
            <View style={styles.phraseGrid}>
              {phrase.split(" ").map((word, index) => (
                <View
                  key={`${String(index)}-${word}`}
                  style={styles.phraseCell}
                >
                  <Text style={styles.phraseIndex}>{index + 1}</Text>
                  <Text style={styles.phraseWord}>{word}</Text>
                </View>
              ))}
            </View>
            <Pressable
              style={({ pressed }) => [
                styles.generatedActionBtn,
                pressed && styles.generatedActionBtnPressed,
              ]}
              onPress={() => void handleCopyPhrase()}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.backup.copy_phrase")}
            >
              <Feather name="copy" size={18} color={Colors.accent} />
              <Text style={styles.generatedActionText}>
                {T("wallet.backup.copy_clipboard")}
              </Text>
            </Pressable>
            {backupStep === "show" ? (
              <SheetActions
                confirmLabel={T("wallet.backup.written_down")}
                confirmDisabled={false}
                onConfirm={() => setBackupStep("verify")}
                onCancel={closeBackupSheet}
              />
            ) : (
              <Pressable
                style={({ pressed }) => [
                  styles.modalCancel,
                  pressed && styles.neutralPressed,
                ]}
                onPress={closeBackupSheet}
                accessibilityRole="button"
                accessibilityLabel={T("common.done")}
              >
                <Text style={styles.modalCancelText}>{T("common.done")}</Text>
              </Pressable>
            )}
          </>
        )}

        {backupStep === "verify" && (
          <>
            <Text style={styles.modalTitle}>
              {T("wallet.backup.check_copy")}
            </Text>
            <Text style={styles.modalSubtitle}>
              {T("wallet.backup.verify_body")}
            </Text>
            {verifyPositionList.map((position) => (
              <View key={position} style={styles.verifyRow}>
                <Text style={styles.verifyLabel}>
                  {T("wallet.backup.word_n", { position })}
                </Text>
                <TextInput
                  style={[styles.tokenInput, styles.tokenInputCompact]}
                  value={verifyAnswers[position] ?? ""}
                  onChangeText={(text) => {
                    setVerifyAnswers((prev) => ({ ...prev, [position]: text }));
                    setVerifyError(false);
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  selectionColor={Colors.selection}
                />
              </View>
            ))}
            {verifyError && (
              <Text style={styles.verifyError}>
                {T("wallet.backup.verify_mismatch")}
              </Text>
            )}
            {/* A step back, not a dismissal: laid out like every other Back
                step, side by side, rather than stacked like a Cancel. */}
            <View style={styles.stepActions}>
              <PrimaryButton
                variant="outline"
                label={T("common.back")}
                onPress={() => setBackupStep("show")}
                style={styles.stepAction}
              />
              <PrimaryButton
                label={T("wallet.backup.confirm")}
                onPress={handleVerifyPhrase}
                disabled={
                  verifyPositionList.some(
                    (p) => (verifyAnswers[p] ?? "").trim().length === 0,
                  ) || busy !== null
                }
                style={styles.stepAction}
              />
            </View>
          </>
        )}
      </BottomSheet>

      {/* Restore from a phrase */}
      <BottomSheet
        visible={showRestore}
        onClose={() => setShowRestore(false)}
        sheetStyle={styles.modalSheet}
        scrollable
      >
        <Text style={styles.modalTitle}>
          {T("wallet.backup.restore_title")}
        </Text>
        {restoreResult === null ? (
          <>
            <Text style={styles.modalSubtitle}>
              {T("wallet.backup.restore_body")}
            </Text>
            <TextInput
              style={styles.tokenInput}
              value={restoreInput}
              onChangeText={setRestoreInput}
              placeholder={T("wallet.backup.phrase_placeholder")}
              placeholderTextColor={Colors.textMuted}
              multiline
              numberOfLines={3}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              selectionColor={Colors.selection}
            />
            <Text style={styles.modalSubtitle}>
              {mintList.length === 0
                ? T("wallet.backup.no_mints_yet")
                : T("wallet.backup.will_scan", {
                    mints: mintList.map((m) => hostOf(m.url)).join(", "),
                  })}
            </Text>
            {restoreProgress !== null && (
              <View style={styles.waitingRow}>
                <ActivityIndicator size="small" color={Colors.textMuted} />
                <Text style={styles.waitingText}>{restoreProgress}</Text>
              </View>
            )}
            <SheetActions
              confirmLabel={
                busy === "restore"
                  ? T("wallet.backup.scanning")
                  : T("wallet.backup.restore_short")
              }
              confirmDisabled={
                !restoreInput.trim() || busy !== null || mintList.length === 0
              }
              onConfirm={() => void handleRestore()}
              onCancel={() => setShowRestore(false)}
            />
          </>
        ) : (
          <>
            <View style={styles.generatedHeader}>
              <Feather
                name={restoreResult.proofCount > 0 ? "check-circle" : "info"}
                size={28}
                color={
                  restoreResult.proofCount > 0
                    ? Colors.success
                    : Colors.textMuted
                }
              />
              <View style={styles.generatedAmountRow}>
                <Text style={styles.generatedAmount}>
                  {
                    amountParts(
                      restoreResult.recovered[primary.unit] ?? 0,
                      primary.unit,
                    ).amount
                  }
                </Text>
                <Text style={styles.generatedUnit}>
                  {unitLabel(primary.unit)}
                </Text>
              </View>
            </View>
            <Text style={styles.modalSubtitle}>
              {restoreResult.proofCount > 0
                ? TP("wallet.backup.recovered", restoreResult.proofCount, {
                    mints: restoreResult.mintsScanned.map(hostOf).join(", "),
                  })
                : T("wallet.backup.nothing_recovered")}
            </Text>
            {restoreResult.alreadyHeld > 0 && (
              <Text style={styles.modalSubtitle}>
                {TP("wallet.backup.already_held", restoreResult.alreadyHeld)}
              </Text>
            )}
            {restoreResult.alreadySpent > 0 && (
              <Text style={styles.modalSubtitle}>
                {TP("wallet.backup.already_spent", restoreResult.alreadySpent)}
              </Text>
            )}
            {restoreResult.mintsFailed.length > 0 && (
              <Text style={styles.modalSubtitle}>
                {T("wallet.backup.unreachable_mints", {
                  mints: restoreResult.mintsFailed
                    .map((f) => hostOf(f.mintUrl))
                    .join(", "),
                })}
              </Text>
            )}
            <Pressable
              style={({ pressed }) => [
                styles.modalCancel,
                pressed && styles.neutralPressed,
              ]}
              onPress={() => {
                setShowRestore(false);
                setRestoreResult(null);
              }}
              accessibilityRole="button"
              accessibilityLabel={T("common.done")}
            >
              <Text style={styles.modalCancelText}>{T("common.done")}</Text>
            </Pressable>
          </>
        )}
      </BottomSheet>

      {/* Consolidate across mints */}
      <BottomSheet
        visible={showConsolidate}
        onClose={() => setShowConsolidate(false)}
        sheetStyle={styles.modalSheet}
        scrollable
      >
        <Text style={styles.modalTitle}>
          {T("wallet.mint.consolidate_title")}
        </Text>
        <Text style={styles.modalSubtitle}>
          {T("wallet.mint.consolidate_body")}
        </Text>
        {splitAccounts.map((account) => {
          const isTarget = account.mintUrl === consolidateTarget;
          return (
            <Pressable
              key={account.key}
              style={({ pressed }) => [
                styles.pickRow,
                isTarget && styles.pickRowSelected,
                pressed && styles.neutralPressed,
              ]}
              onPress={() => setConsolidateTarget(account.mintUrl)}
              accessibilityRole="radio"
              accessibilityState={{ selected: isTarget }}
              accessibilityLabel={T("wallet.mint.move_everything_to", {
                mint: hostOf(account.mintUrl),
              })}
            >
              <Feather
                name={isTarget ? "check-circle" : "circle"}
                size={18}
                color={isTarget ? Colors.accent : Colors.textMuted}
              />
              <View style={styles.pickInfo}>
                <Text style={styles.pickTitle}>{hostOf(account.mintUrl)}</Text>
                <Text style={styles.pickSub}>
                  {formatUnitAmount(account.balance, account.unit)}
                  {isTarget
                    ? ` ${t("wallet.mint.destination")}`
                    : ` ${t("wallet.mint.will_move")}`}
                </Text>
              </View>
            </Pressable>
          );
        })}
        <SheetActions
          confirmLabel={
            busy === "consolidate"
              ? T("wallet.mint.moving")
              : T("wallet.mint.move")
          }
          confirmDisabled={consolidateTarget === null || busy !== null}
          onConfirm={() => void handleConsolidate()}
          onCancel={() => setShowConsolidate(false)}
        />
      </BottomSheet>

      <TokenScanSheet
        visible={scannerTarget !== null}
        target={scannerTarget ?? "token"}
        onClose={closeScanner}
        onScanned={handleScanned}
      />

      {/* Re-show a pending token as a QR, for handing it over later. */}
      <BottomSheet
        visible={qrToken !== null}
        onClose={() => setQrToken(null)}
        sheetStyle={styles.modalSheet}
      >
        <Text style={styles.modalTitle}>
          {qrToken
            ? formatUnitAmount(qrToken.amount, qrToken.unit)
            : T("wallet.token")}
        </Text>
        <Text style={styles.modalSubtitle}>{T("wallet.send.scan_note")}</Text>
        {qrToken?.token !== undefined && canEncodeTokenQr(qrToken.token) ? (
          <View style={styles.qrFrame}>
            <QRCode
              value={tokenQrPayload(qrToken.token)}
              size={qrSize}
              ecl={TOKEN_QR_ERROR_CORRECTION}
              color="#000000"
              backgroundColor="#FFFFFF"
            />
          </View>
        ) : (
          <Text style={styles.modalSubtitle}>
            {T("wallet.send.qr_too_big_short")}
          </Text>
        )}
        <Pressable
          style={({ pressed }) => [
            styles.modalCancel,
            pressed && styles.neutralPressed,
          ]}
          onPress={() => setQrToken(null)}
          accessibilityRole="button"
          accessibilityLabel={T("common.done")}
        >
          <Text style={styles.modalCancelText}>{T("common.done")}</Text>
        </Pressable>
      </BottomSheet>

      {/* Peer picker for a mesh hand-off */}
      <PeerPickerSheet
        visible={showPeerPicker}
        onClose={() => setShowPeerPicker(false)}
        onPick={handleSendTokenToPeer}
      />
    </ScrollView>
  );
}

// ---- Small presentational pieces ----

type Styles = ReturnType<typeof createStyles>;

// The whole column, label included, is the target, not only the circle.
function ActionButton({
  styles,
  Colors,
  icon,
  label,
  a11yLabel,
  disabled = false,
  onPress,
}: {
  styles: Styles;
  Colors: ReturnType<typeof useThemeColors>;
  icon: FeatherIconName;
  label: string;
  a11yLabel: string;
  disabled?: boolean;
  onPress: () => void;
}): React.JSX.Element {
  return (
    <Pressable
      style={[styles.actionBtn, disabled && styles.actionBtnDisabled]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={a11yLabel}
    >
      {({ pressed }) => (
        <>
          <View
            style={[styles.actionCircle, pressed && styles.actionCirclePressed]}
          >
            <Feather name={icon} size={20} color={Colors.textInverse} />
          </View>
          <Text style={styles.actionLabel} numberOfLines={2}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

function QuoteRow({
  styles,
  label,
  value,
}: {
  styles: Styles;
  label: string;
  value: string;
}): React.JSX.Element {
  return (
    <View style={styles.quoteRow}>
      <Text style={styles.quoteLabel}>{label}</Text>
      <Text style={styles.quoteValue}>{value}</Text>
    </View>
  );
}

// ---- Wallet handoff ----

// `cashu:` is NUT-00's scheme. The handoff and the QR carry it, while Share
// passes the bare token, which every wallet reads. `bareToken` prevents
// `cashu:cashu:`.
function openTokenInWallet(token: string): Promise<void> {
  return handOffToWallet(`cashu:${bareToken(token) ?? token}`);
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.bg,
    },
    content: {
      padding: Spacing.base,
      gap: Spacing.base,
      paddingBottom: TAB_BAR_CLEARANCE,
    },
    section: {
      gap: Spacing.sm,
    },
    sectionTitle: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      letterSpacing: 0.8,
      paddingHorizontal: Spacing.xs,
    },
    banner: {
      flexDirection: "row",
      gap: Spacing.md,
      alignItems: "flex-start",
      borderRadius: Radius.lg,
      borderWidth: 1,
      padding: Spacing.base,
    },
    bannerDanger: {
      backgroundColor: Colors.dangerDim,
      borderColor: Colors.danger,
    },
    bannerWarn: {
      backgroundColor: Colors.surfaceRaised,
      borderColor: Colors.border,
    },
    bannerTor: {
      backgroundColor: Colors.torDim,
      borderColor: Colors.torDim,
    },
    bannerText: {
      flex: 1,
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      lineHeight: LineHeight.sm,
    },
    noticeBody: {
      flex: 1,
      gap: Spacing["2xs"],
    },
    noticeTitle: {
      fontSize: FontSize.sm,
      lineHeight: LineHeight.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    noticeText: {
      fontSize: FontSize.sm,
      lineHeight: LineHeight.sm,
      color: Colors.textSecondary,
    },
    // No fill of its own, so a press dims it.
    noticePressed: {
      opacity: PRESSED_OPACITY,
    },
    // The accent inverts with the theme, so text uses textInverse and dims by
    // opacity: the gray tokens are tuned for the page, not this fill.
    balanceCard: {
      backgroundColor: Colors.accent,
      borderRadius: Radius.xl,
      padding: Spacing.lg,
      gap: Spacing.sm,
      alignItems: "center",
    },
    cardMark: {
      position: "absolute",
      top: Spacing.lg,
      end: Spacing.lg,
      opacity: SECONDARY_ON_ACCENT,
    },
    balanceLabel: {
      fontSize: FontSize.xs,
      color: Colors.textInverse,
      opacity: SECONDARY_ON_ACCENT,
      letterSpacing: 0.8,
    },
    balanceRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: Spacing.sm,
    },
    // Dims rather than darkens: the row sits on the accent fill.
    balanceRowPressed: {
      opacity: PRESSED_OPACITY,
    },
    balanceAmount: {
      fontSize: FontSize["3xl"],
      fontWeight: FontWeight.bold,
      color: Colors.textInverse,
      lineHeight: LineHeight["3xl"],
    },
    balanceUnit: {
      fontSize: FontSize.lg,
      color: Colors.textInverse,
      opacity: SECONDARY_ON_ACCENT,
      fontWeight: FontWeight.medium,
      marginBottom: Spacing.xs,
    },
    balanceNote: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      opacity: SECONDARY_ON_ACCENT,
    },
    balanceNoteText: {
      fontSize: FontSize.sm,
      color: Colors.textInverse,
      flexShrink: 1,
      textAlign: "center",
    },
    // Inside the balance card, so it stretches past the card's centering.
    actionRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignSelf: "stretch",
      marginTop: Spacing.base,
    },
    actionBtn: {
      flex: 1,
      alignItems: "center",
      gap: Spacing.xs,
      paddingVertical: Spacing.xs,
    },
    actionBtnDisabled: {
      opacity: DISABLED_OPACITY,
    },
    actionCircle: {
      width: ACTION_CIRCLE,
      height: ACTION_CIRCLE,
      borderRadius: Radius.full,
      backgroundColor: Colors.onAccentFill,
      alignItems: "center",
      justifyContent: "center",
    },
    actionCirclePressed: {
      backgroundColor: Colors.onAccentPressed,
    },
    // Allowed two lines: a quarter row is narrow for "Монетные дворы".
    actionLabel: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.textInverse,
      textAlign: "center",
    },
    pendingCard: {
      backgroundColor: Colors.surface,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.borderStrong,
      padding: Spacing.base,
      gap: Spacing.sm,
    },
    pendingHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    pendingAmount: {
      flex: 1,
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
      fontFamily: FontFamily.mono,
    },
    pendingTime: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    pendingBody: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      lineHeight: LineHeight.sm,
    },
    pendingActions: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: Spacing.sm,
    },
    // MIN_TOUCH even in a tight row, since one of these moves money. The row
    // wraps, so the height costs only a wrap on a narrow screen.
    pendingBtn: {
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      minHeight: MIN_TOUCH,
      justifyContent: "center",
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    pendingBtnText: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      fontWeight: FontWeight.medium,
    },
    pendingBtnDanger: {
      backgroundColor: Colors.dangerDim,
      borderColor: Colors.danger,
    },
    pendingBtnDangerText: {
      fontSize: FontSize.sm,
      color: Colors.danger,
      fontWeight: FontWeight.medium,
    },
    emptyTitle: {
      fontSize: FontSize.base,
      color: Colors.textSecondary,
      fontWeight: FontWeight.medium,
    },
    npubRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
      borderRadius: Radius.lg,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    npubText: {
      flex: 1,
      gap: 1,
    },
    npubLabel: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    npubValue: {
      fontSize: FontSize.xs,
      color: Colors.textSecondary,
      fontFamily: FontFamily.mono,
    },
    // Rows clear two slops so a wrapped chip never takes a tap meant for the
    // line above.
    zapContacts: {
      flexDirection: "row",
      flexWrap: "wrap",
      columnGap: Spacing.xs,
      rowGap: CHIP_HIT_SLOP.top + CHIP_HIT_SLOP.bottom,
    },
    zapContactChip: {
      justifyContent: "center",
      minHeight: CHIP_HEIGHT,
      minWidth: MIN_TOUCH,
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    zapContactChipOn: {
      borderColor: Colors.accent,
    },
    zapContactText: {
      fontSize: FontSize.xs,
      color: Colors.textSecondary,
    },
    zapContactTextOn: {
      color: Colors.accent,
      fontWeight: FontWeight.semibold,
    },
    mintNameRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
    },
    testBadge: {
      paddingHorizontal: 5,
      paddingVertical: 1,
      borderRadius: Radius.sm,
      borderWidth: 1,
      borderColor: Colors.borderStrong,
    },
    testBadgeText: {
      fontSize: FontSize["2xs"],
      fontWeight: FontWeight.semibold,
      color: Colors.textMuted,
      letterSpacing: 0.5,
    },
    mintBalance: {
      fontSize: FontSize.md,
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
      fontFamily: FontFamily.mono,
    },
    mintUnit: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    smallBtnDisabled: {
      opacity: DISABLED_OPACITY,
    },
    backupRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      minHeight: MIN_TOUCH,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      backgroundColor: Colors.surface,
    },
    backupRowPressed: {
      backgroundColor: Colors.surfacePressed,
    },
    backupRowText: {
      flex: 1,
    },
    backupRowTitle: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.medium,
      color: Colors.textPrimary,
    },
    backupRowStatus: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
    },
    backupHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    backupTitle: {
      flex: 1,
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    pill: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing["2xs"],
      borderRadius: Radius.full,
      borderWidth: 1,
      borderColor: Colors.border,
      backgroundColor: Colors.surfaceRaised,
    },
    pillOn: {
      borderColor: Colors.verified,
    },
    pillWarn: {
      borderColor: Colors.danger,
      backgroundColor: Colors.dangerDim,
    },
    pillText: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontWeight: FontWeight.semibold,
    },
    pillTextOn: {
      color: Colors.verified,
    },
    pillTextWarn: {
      color: Colors.danger,
    },
    backupBody: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      lineHeight: LineHeight.sm,
    },
    backupWarnRow: {
      flexDirection: "row",
      gap: Spacing.sm,
      alignItems: "flex-start",
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      padding: Spacing.md,
    },
    backupWarnText: {
      flex: 1,
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      lineHeight: LineHeight.sm,
    },
    backupActions: {
      flexDirection: "row",
      gap: Spacing.sm,
    },
    backupBtn: {
      flex: 1,
      minHeight: MIN_TOUCH,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    backupBtnText: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.accent,
    },
    bulletRow: {
      flexDirection: "row",
      gap: Spacing.md,
      alignItems: "flex-start",
    },
    bulletDot: {
      width: 5,
      height: 5,
      borderRadius: Radius.full,
      backgroundColor: Colors.textMuted,
      marginTop: 7,
      flexShrink: 0,
    },
    bulletText: {
      flex: 1,
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      lineHeight: LineHeight.sm,
    },
    phraseGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: Spacing.sm,
    },
    phraseCell: {
      width: "47%",
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      backgroundColor: Colors.surfaceRaised,
    },
    phraseIndex: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontFamily: FontFamily.mono,
      minWidth: 16,
      textAlign: textAlignEnd,
    },
    phraseWord: {
      flex: 1,
      fontSize: FontSize.sm,
      color: Colors.textPrimary,
      fontFamily: FontFamily.mono,
      fontWeight: FontWeight.medium,
    },
    verifyRow: {
      gap: Spacing.xs,
    },
    verifyLabel: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      fontWeight: FontWeight.medium,
    },
    verifyError: {
      fontSize: FontSize.sm,
      color: Colors.danger,
    },
    pickRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      backgroundColor: Colors.surfaceRaised,
    },
    pickRowSelected: {
      borderColor: Colors.accent,
    },
    pickInfo: {
      flex: 1,
      gap: Spacing["2xs"],
    },
    pickTitle: {
      fontSize: FontSize.base,
      color: Colors.textPrimary,
      fontWeight: FontWeight.medium,
      fontFamily: FontFamily.mono,
    },
    pickSub: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    historyCard: {
      backgroundColor: Colors.surface,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      paddingHorizontal: Spacing.base,
    },
    historyRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingVertical: Spacing.md,
    },
    historyIcon: {
      flexShrink: 0,
    },
    historyText: {
      flex: 1,
      gap: Spacing["2xs"],
    },
    historyTitle: {
      fontSize: FontSize.sm,
      color: Colors.textPrimary,
      fontWeight: FontWeight.medium,
    },
    historySub: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    historyTokenBtn: {
      alignSelf: "flex-start",
      marginTop: Spacing.xs,
    },
    historyError: {
      fontSize: FontSize.xs,
      color: Colors.danger,
      marginTop: Spacing.xs,
    },
    // The sign and the arrow say which way the money went. Green means end to
    // end encrypted and red means destructive, so neither marks a direction.
    historyAmount: {
      fontSize: FontSize.sm,
      color: Colors.textPrimary,
      fontFamily: FontFamily.mono,
      fontWeight: FontWeight.semibold,
    },
    historyVoid: {
      color: Colors.textMuted,
      textDecorationLine: "line-through",
    },
    historyNeutral: {
      color: Colors.textMuted,
    },
    historyDivider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
    },
    historyMoreRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      paddingVertical: Spacing.md,
    },
    historyMoreText: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.textMuted,
    },
    modalSheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.md,
    },
    // The Mints, backup and token sheets can outgrow the screen.
    scrollSheet: {
      maxHeight: "80%",
    },
    sheetBody: {
      gap: Spacing.md,
    },
    sheetList: {
      gap: Spacing.sm,
    },
    sheetHeader: {
      flexDirection: "row",
      alignItems: "baseline",
      justifyContent: "space-between",
    },
    sheetHeaderNote: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
    },
    listGroup: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      overflow: "hidden",
    },
    listDivider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
      marginStart: Spacing.base + LIST_ICON + Spacing.md,
    },
    listRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      padding: Spacing.base,
    },
    listRowPressed: {
      backgroundColor: Colors.surfacePressed,
    },
    listIcon: {
      width: LIST_ICON,
      height: LIST_ICON,
      borderRadius: Radius.full,
      backgroundColor: Colors.surface,
      alignItems: "center",
      justifyContent: "center",
    },
    listText: {
      flex: 1,
    },
    listTitle: {
      flexShrink: 1,
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    listMeta: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
    },
    listAmount: {
      alignItems: "flex-end",
    },
    pillWithIcon: {
      flexDirection: "row",
      gap: Spacing.sm,
    },
    activityHint: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      textAlign: "center",
    },
    activityHintAccent: {
      color: Colors.accent,
      fontWeight: FontWeight.semibold,
    },
    // Exactly one Activity row tall, the height of the recovery phrase row
    // above it.
    activityEmpty: {
      minHeight: ACTIVITY_ROW_HEIGHT,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: Spacing.base,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      backgroundColor: Colors.surface,
    },
    modalTitle: {
      fontSize: FontSize.md,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    modalSubtitle: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      lineHeight: LineHeight.sm,
    },
    tokenInput: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.xl,
      borderWidth: 1,
      borderColor: Colors.border,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      color: Colors.textPrimary,
      fontSize: FontSize.sm,
      fontFamily: FontFamily.mono,
      minHeight: 80,
      textAlignVertical: "top",
    },
    fieldWithTools: {
      flexDirection: "row",
      alignItems: "flex-start",
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.xl,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    fieldInput: {
      flex: 1,
      backgroundColor: "transparent",
      borderWidth: 0,
    },
    fieldTools: {
      paddingVertical: Spacing.xs,
      paddingEnd: Spacing.xs,
    },
    fieldTool: {
      width: MIN_TOUCH,
      height: MIN_TOUCH,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    tokenInputCompact: {
      minHeight: 0,
      fontFamily: undefined,
    },
    tokenInputMono: {
      fontFamily: FontFamily.mono,
      fontSize: FontSize.xs,
      letterSpacing: 0.3,
    },
    // Text, not a disabled TextInput: on Android a multiline TextInput with
    // `numberOfLines` scrolls to the cursor at the end, hiding the
    // `lnbc`/`cashuB` head behind half-clipped glyphs.
    readonlyValueBox: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.xl,
      borderWidth: 1,
      borderColor: Colors.border,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      minHeight: 80,
    },
    readonlyValue: {
      color: Colors.textSecondary,
      fontSize: FontSize.xs,
      fontFamily: FontFamily.mono,
      letterSpacing: 0.3,
      lineHeight: LineHeight.xs,
    },
    modalActions: {
      width: "100%",
      marginTop: Spacing.xs,
      gap: Spacing.sm,
    },
    stepActions: {
      flexDirection: "row",
      marginTop: Spacing.xs,
      gap: Spacing.sm,
    },
    stepAction: { flex: 1 },
    modalCancel: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      paddingVertical: Spacing.md,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    modalCancelText: {
      fontSize: FontSize.base,
      color: Colors.textPrimary,
      fontWeight: FontWeight.semibold,
    },
    // The pressed states every sheet button shares: a neutral fill darkens,
    // the accent fill dims, as PrimaryButton's two variants do.
    neutralPressed: {
      backgroundColor: Colors.surfacePressed,
    },
    accentPressed: {
      opacity: PRESSED_OPACITY,
    },
    modalConfirm: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      paddingVertical: Spacing.md,
      backgroundColor: Colors.accent,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    modalConfirmText: {
      fontSize: FontSize.base,
      color: Colors.textInverse,
      fontWeight: FontWeight.bold,
    },
    // White in both themes: a scanner wants dark modules on a light ground.
    qrFrame: {
      alignSelf: "center",
      padding: Spacing.base,
      borderRadius: Radius.lg,
      backgroundColor: "#FFFFFF",
    },
    quoteBox: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      padding: Spacing.base,
      gap: Spacing.xs,
    },
    quoteRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    quoteLabel: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
    },
    quoteValue: {
      fontSize: FontSize.sm,
      color: Colors.textPrimary,
      fontFamily: FontFamily.mono,
    },
    waitingRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.sm,
      paddingVertical: Spacing.sm,
    },
    waitingText: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
    },
    generatedHeader: {
      alignItems: "center",
      gap: Spacing.xs,
      paddingBottom: Spacing.sm,
    },
    generatedAmountRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: Spacing.sm,
    },
    generatedAmount: {
      fontSize: FontSize["2xl"],
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
    },
    generatedUnit: {
      fontSize: FontSize.base,
      color: Colors.textMuted,
      fontWeight: FontWeight.medium,
      marginBottom: 3,
    },
    generatedMint: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      textAlign: "center",
    },
    generatedHint: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      textAlign: "center",
      lineHeight: LineHeight.xs,
      paddingHorizontal: Spacing.sm,
    },
    generatedActions: {
      width: "100%",
      gap: Spacing.sm,
    },
    generatedActionBtn: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      paddingVertical: Spacing.md,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    generatedActionBtnPressed: {
      backgroundColor: Colors.surfacePressed,
    },
    generatedActionText: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.accent,
    },
  });
}
