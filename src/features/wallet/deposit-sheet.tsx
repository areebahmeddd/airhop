// The Lightning top-up sheet: asks a mint for an invoice, shows it, counts down
// its expiry and polls for payment while open. Owns the one-second clock, so
// its tick re-renders this sheet alone.

import {
  TOKEN_QR_ERROR_CORRECTION,
  TOKEN_QR_MAX_CHARS,
} from "@core/payments/cashu";
import { t, useT } from "@i18n";
import { succeeded } from "@platform/haptics";
import { Feather } from "@react-native-vector-icons/feather/static";
import { handOffToWallet } from "@services/link-router";
import { reportWalletError } from "@services/payment-router";
import {
  claimLightningDeposit,
  createLightningDeposit,
  hostOf,
  type LightningDeposit,
} from "@services/wallet-service";
import { showAlert } from "@store/alert-store";
import type { StoredMint } from "@store/wallet-store";
import BottomSheet from "@ui/components/bottom-sheet";
import CopyGlyph from "@ui/components/copy-glyph";
import { useCopy } from "@ui/hooks/use-copy";
import {
  BUTTON_HEIGHT,
  FontFamily,
  FontSize,
  FontWeight,
  LineHeight,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import {
  amountParts,
  formatDuration,
  formatUnitAmount,
  parseWholeNumber,
} from "@utils/format";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import MintPicker from "./mint-picker";
import SheetActions from "./sheet-actions";

// How often to poll a pending Lightning deposit while its sheet is open.
const DEPOSIT_POLL_MS = 3000;

interface Props {
  visible: boolean;
  onClose: () => void;
  // Held by the screen, which clears it before opening the sheet again.
  deposit: LightningDeposit | null;
  onDepositChange: (deposit: LightningDeposit | null) => void;
  mints: StoredMint[];
  activeMint: string | null;
  onSelectMint: (mintUrl: string) => void;
  // The screen's one in-flight action, so no other sheet starts a second.
  busy: string | null;
  onBusyChange: (busy: string | null) => void;
  qrSize: number;
}

export default function DepositSheet({
  visible,
  onClose,
  deposit,
  onDepositChange,
  mints,
  activeMint,
  onSelectMint,
  busy,
  onBusyChange,
  qrSize,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  const [depositAmount, setDepositAmount] = useState("");
  // Copy invoice is wide enough to confirm in words, not only a glyph swap.
  const { copied: invoiceCopied, copy: copyInvoice } = useCopy();

  const [depositClock, setDepositClock] = useState(0);
  const depositExpiresAtMs = deposit?.expiresAtMs;
  const depositExpired =
    depositExpiresAtMs !== undefined && depositClock >= depositExpiresAtMs;

  // The screen passes inline callbacks. Read through refs, so its re-renders
  // never restart the poll below.
  const onCloseRef = useRef(onClose);
  const onDepositChangeRef = useRef(onDepositChange);
  useEffect(() => {
    onCloseRef.current = onClose;
    onDepositChangeRef.current = onDepositChange;
  });

  // `again`: the amount of an expired invoice being replaced.
  async function handleCreateDeposit(again?: number): Promise<void> {
    const amount = again ?? parseWholeNumber(depositAmount);
    const mintUrl = activeMint ?? mints[0]?.url;
    if (amount === null || !mintUrl) return;
    onBusyChange("deposit");
    try {
      const created = await createLightningDeposit({
        amount,
        mintUrl,
        unit: "sat",
        description: t("wallet.ln.deposit_memo"),
      });
      onDepositChange(created);
      setDepositClock(Date.now());
      setDepositAmount("");
    } catch (err) {
      reportWalletError(err, t("wallet.ln.invoice_failed"));
    } finally {
      onBusyChange(null);
    }
  }

  // A bolt11 invoice expires in minutes; without a clock the wait reads as a
  // hang.
  useEffect(() => {
    if (!visible || depositExpiresAtMs === undefined) return;
    const timer = setInterval(() => setDepositClock(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [visible, depositExpiresAtMs]);

  // Stops when the sheet closes or the invoice expires. Giving up loses
  // nothing: `reconcile` claims a late payment on the next launch or pull.
  useEffect(() => {
    if (!deposit || !visible || depositExpired) return;
    let canceled = false;
    // A round trip can outlast the interval; two claims on one quote make the
    // loser report a spurious error.
    let inFlight = false;
    const timer = setInterval(() => {
      if (inFlight) return;
      inFlight = true;
      void (async () => {
        try {
          const minted = await claimLightningDeposit(
            deposit.mintUrl,
            deposit.unit,
            deposit.quoteId,
          );
          if (canceled || minted <= 0) return;
          // Usually paid from another app, so the buzz says it landed.
          succeeded();
          onDepositChangeRef.current(null);
          onCloseRef.current();
          showAlert(
            `+${formatUnitAmount(minted, deposit.unit)}`,
            t("wallet.ln.deposit_credited", {
              ...amountParts(minted, deposit.unit),
              mint: hostOf(deposit.mintUrl),
            }),
          );
        } catch {
          // Still unpaid, or the mint blinked. Keep polling.
        } finally {
          inFlight = false;
        }
      })();
    }, DEPOSIT_POLL_MS);
    return () => {
      canceled = true;
      clearInterval(timer);
    };
  }, [deposit, visible, depositExpired]);

  return (
    <BottomSheet
      visible={visible}
      onClose={() => {
        onClose();
        onDepositChange(null);
      }}
      sheetStyle={[styles.modalSheet, styles.scrollSheet]}
      scrollable
    >
      <Text style={styles.modalTitle}>{T("wallet.ln.deposit_title")}</Text>
      {deposit === null ? (
        <>
          <Text style={styles.modalSubtitle}>
            {T("wallet.ln.deposit_body")}
          </Text>
          <TextInput
            style={styles.tokenInput}
            value={depositAmount}
            onChangeText={setDepositAmount}
            placeholder={T("wallet.ln.amount_placeholder")}
            placeholderTextColor={Colors.textMuted}
            keyboardType="number-pad"
            selectionColor={Colors.selection}
          />
          <MintPicker
            label={T("wallet.mint.issued_by")}
            options={mints.map((m) => ({
              mintUrl: m.url,
              sub: m.name ?? hostOf(m.url),
            }))}
            selected={activeMint}
            onSelect={onSelectMint}
          />
          <SheetActions
            confirmLabel={
              busy === "deposit"
                ? T("wallet.ln.requesting")
                : T("wallet.ln.get_invoice")
            }
            confirmDisabled={!depositAmount.trim() || busy !== null}
            onConfirm={() => void handleCreateDeposit()}
            onCancel={onClose}
          />
        </>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={styles.sheetBody}
            showsVerticalScrollIndicator={false}
          >
            {/* An expired invoice cannot be paid, so none of it is offered:
                no QR to scan, no text to copy, only a new invoice. */}
            {!depositExpired && (
              <>
                <Text style={styles.modalSubtitle}>
                  {T("wallet.ln.pay_invoice_for", {
                    ...amountParts(deposit.amount, deposit.unit),
                  })}
                </Text>
                {/* bech32 uppercases losslessly into QR alphanumeric mode, a
                    denser code. Length checked so a long invoice falls back
                    to text instead of throwing. */}
                {deposit.invoice.length <= TOKEN_QR_MAX_CHARS && (
                  <View style={styles.qrFrame}>
                    <QRCode
                      value={deposit.invoice.toUpperCase()}
                      size={qrSize}
                      ecl={TOKEN_QR_ERROR_CORRECTION}
                      backgroundColor="#FFFFFF"
                      color="#000000"
                    />
                  </View>
                )}
                {/* Head first: the `lnbc` prefix and amount are all a person
                    can check by eye. */}
                <View style={styles.readonlyValueBox}>
                  <Text
                    style={styles.readonlyValue}
                    selectable
                    numberOfLines={4}
                    ellipsizeMode="tail"
                  >
                    {deposit.invoice}
                  </Text>
                </View>
                {/* Weighted, not equal: Open finishes the job on this phone
                    and leads, Copy serves other routes, Close walks away. */}
                <View style={styles.generatedActions}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.generatedPrimaryBtn,
                      pressed && styles.accentPressed,
                    ]}
                    onPress={() => void openInvoiceInWallet(deposit.invoice)}
                    accessibilityRole="button"
                    accessibilityLabel={T("wallet.ln.open_wallet")}
                  >
                    <Feather
                      name="external-link"
                      size={18}
                      color={Colors.textInverse}
                    />
                    <Text style={styles.generatedPrimaryText}>
                      {T("wallet.ln.open_wallet_short")}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [
                      styles.generatedActionBtn,
                      pressed && styles.generatedActionBtnPressed,
                    ]}
                    onPress={() => copyInvoice(deposit.invoice)}
                    accessibilityRole="button"
                    accessibilityLabel={T("wallet.ln.copy_invoice")}
                  >
                    <CopyGlyph
                      copied={invoiceCopied}
                      size={18}
                      color={Colors.accent}
                    />
                    <Text style={styles.generatedActionText}>
                      {invoiceCopied
                        ? T("common.copied")
                        : T("wallet.ln.copy_invoice")}
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
            {depositExpired ? (
              <View style={styles.waitingRow}>
                <Feather name="clock" size={16} color={Colors.textMuted} />
                <Text style={styles.waitingText}>
                  {T("wallet.ln.expired_body")}
                </Text>
              </View>
            ) : (
              <View style={styles.waitingRow}>
                <ActivityIndicator size="small" color={Colors.textMuted} />
                <Text style={styles.waitingText}>
                  {depositExpiresAtMs === undefined
                    ? T("wallet.ln.waiting")
                    : T("wallet.ln.waiting_expires", {
                        countdown: formatCountdown(
                          depositExpiresAtMs - depositClock,
                        ),
                      })}
                </Text>
              </View>
            )}
          </ScrollView>
          <View style={styles.modalActions}>
            {depositExpired && (
              <Pressable
                style={({ pressed }) => [
                  styles.modalConfirm,
                  pressed && styles.accentPressed,
                ]}
                disabled={busy !== null}
                onPress={() => {
                  const amount = deposit.amount;
                  onDepositChange(null);
                  void handleCreateDeposit(amount);
                }}
                accessibilityRole="button"
                accessibilityLabel={T("wallet.ln.new_invoice")}
              >
                <Text style={styles.modalConfirmText}>
                  {T("wallet.ln.new_invoice_short")}
                </Text>
              </Pressable>
            )}
            {/* Borderless, so it does not read as a peer of the actions above. */}
            <Pressable
              style={({ pressed }) => [
                styles.modalDismiss,
                pressed && styles.neutralPressed,
              ]}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel={T("common.close")}
            >
              <Text style={styles.modalDismissText}>{T("common.close")}</Text>
            </Pressable>
          </View>
        </>
      )}
    </BottomSheet>
  );
}

// Hands the invoice to the Lightning wallet that will pay it.
function openInvoiceInWallet(invoice: string): Promise<void> {
  return handOffToWallet(`lightning:${invoice}`);
}

// m:ss, which needs no unit abbreviation in any language. Rounded up, so the
// last second shows "0:01" rather than "0:00" while the invoice still pays;
// `formatDuration` clamps a tick past the deadline at zero.
function formatCountdown(remainingMs: number): string {
  return formatDuration(Math.ceil(remainingMs / 1000));
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    modalSheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.md,
    },
    // An invoice's QR and text can outgrow a small screen.
    scrollSheet: {
      maxHeight: "80%",
    },
    sheetBody: {
      gap: Spacing.md,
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
    // The pressed states every sheet button shares: a neutral fill darkens,
    // the accent fill dims, as PrimaryButton's two variants do.
    neutralPressed: {
      backgroundColor: Colors.surfacePressed,
    },
    accentPressed: {
      opacity: PRESSED_OPACITY,
    },
    modalDismiss: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      paddingVertical: Spacing.md,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      alignItems: "center",
      justifyContent: "center",
    },
    modalDismissText: {
      fontSize: FontSize.base,
      color: Colors.textSecondary,
      fontWeight: FontWeight.semibold,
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
    generatedPrimaryBtn: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      paddingVertical: Spacing.md,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      borderRadius: Radius.full,
      backgroundColor: Colors.accent,
    },
    generatedPrimaryText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.bold,
      color: Colors.textInverse,
    },
  });
}
