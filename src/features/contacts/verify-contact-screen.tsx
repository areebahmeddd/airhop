// Confirm that an existing contact's keys really are theirs.
//
// Unlike the add-contact scanner, this never starts a conversation: the person
// is already in your DMs. A scan whose identity does not match the contact is
// rejected, so "verified" always means "I checked this exact person".
//
// Two ways in, because verification is a claim about a channel rather than
// about a camera:
//
//   Scan their code     they are here, and the camera witnesses the exchange.
//                       Imports keys as well as confirming them, which is why
//                       it alone may re-pin (addVerifiedContact)
//   Compare a code      each reads their own six words over a channel they
//                       trust, and the other checks them against "Their code".
//                       The app witnesses nothing, the human does. Imports
//                       nothing, so it grants no re-pinning power
//
// Both earn the same shield, and differ only in what else they may do. Either
// way the shield is per phone: checking their code verifies them here, and they
// verify you on theirs. The scan reads a bitchat user's verification QR too;
// the words exist only between two Airhop phones.

import { peerFingerprint, safetyCode } from "@core/crypto/fingerprint";
import { useT } from "@i18n";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { rejected, succeeded } from "@platform/haptics";
import { Feather } from "@react-native-vector-icons/feather/static";
import { getMeshService } from "@services/mesh-service";
import { useContactsStore } from "@store/contacts-store";
import AppModal from "@ui/components/app-modal";
import SafetyWords from "@ui/components/safety-words";
import {
  BUTTON_HEIGHT,
  FontSize,
  FontWeight,
  HIT_SLOP,
  LineHeight,
  MIN_TOUCH,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { safetyNumberWords } from "@utils/username";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { readContactCode } from "./read-contact-code";

interface Props {
  visible: boolean;
  // The contact being verified. Always a 16-hex mesh peer ID: a per-cell
  // geohash pseudonym has no lasting identity to confirm.
  peerID: string;
  name: string;
  onClose: () => void;
}

// Every session starts at `choose`, so neither method is the default and a tap
// meaning "how do I verify somebody" does not open a camera.
type Stage = "choose" | "camera" | "compare" | "differ";

interface Codes {
  ours: string[];
  theirs: string[];
}

function drawCodes(
  theirNoiseHex: string,
  theirSigningHex: string,
): Codes | null {
  const ourCard = getMeshService()?.getContactCard();
  if (ourCard === undefined) return null;
  try {
    const ours = peerFingerprint(ourCard.noisePubKey, ourCard.signingPubKey);
    const theirs = peerFingerprint(
      hexToBytes(theirNoiseHex),
      hexToBytes(theirSigningHex),
    );
    return {
      ours: safetyNumberWords(safetyCode(ours)),
      theirs: safetyNumberWords(safetyCode(theirs)),
    };
  } catch {
    // Stored hex that will not decode. No code beats a wrong one.
    return null;
  }
}

// Outcome of a single scan. `match` has already written the verified contact by
// the time it is set, so the sheet behind this one is already up to date.
type Outcome = "match" | "mismatch" | "tampered" | "expired";

export default function VerifyContactScreen({
  visible,
  peerID,
  name,
  onClose,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const [permission, requestPermission] = useCameraPermissions();
  const [stage, setStage] = useState<Stage>("choose");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [compared, setCompared] = useState(false);
  const [cameraFailed, setCameraFailed] = useState(false);
  // Only the first read per scan session counts, so a code lingering in frame
  // can't fire the handler repeatedly.
  const scannedRef = useRef(false);

  const contact = useContactsStore((s) => s.contacts[peerID]);

  // A contact saved from a typed peer ID has no keys and so no code.
  const hasKeys =
    contact !== undefined &&
    contact.noisePubKeyHex.length === 64 &&
    contact.signingPubKeyHex.length === 64;

  // Your code and theirs, each from one person's keys alone, so their phone
  // shows the same two codes the other way round. Drawn only on the compare
  // stage, and after the stage has painted: each costs thousands of hashes, so
  // the stage shows a spinner in their place for that moment rather than
  // freezing on the tap. Keyed on the key strings rather than the contact, so
  // marking them verified (a new contact object) cannot redraw the words while
  // somebody is reading them aloud.
  const comparing = stage === "compare";
  const theirNoiseHex = contact?.noisePubKeyHex;
  const theirSigningHex = contact?.signingPubKeyHex;
  const codesKey =
    comparing && theirNoiseHex !== undefined && theirSigningHex !== undefined
      ? `${theirNoiseHex}:${theirSigningHex}`
      : null;
  const [drawn, setDrawn] = useState<{
    key: string;
    codes: Codes | null;
  } | null>(null);
  useEffect(() => {
    if (
      codesKey === null ||
      theirNoiseHex === undefined ||
      theirSigningHex === undefined
    ) {
      return;
    }
    const timer = setTimeout(() => {
      setDrawn({
        key: codesKey,
        codes: drawCodes(theirNoiseHex, theirSigningHex),
      });
    }, 0);
    return () => clearTimeout(timer);
  }, [codesKey, theirNoiseHex, theirSigningHex]);
  // `undefined` while the codes are still being drawn, `null` when there are
  // none to draw.
  const codes: Codes | null | undefined =
    drawn !== null && drawn.key === codesKey ? drawn.codes : undefined;

  // Fresh session each time the sheet is shown.
  //
  // The camera permission belongs to the camera stage, not here. Opening this
  // screen does not mean opening a camera, and prompting for one the user may
  // never reach is the kind of ask that gets denied by reflex.
  function handleShow(): void {
    scannedRef.current = false;
    setOutcome(null);
    setCompared(false);
    setCameraFailed(false);
    setStage("choose");
  }

  function handleChooseCamera(): void {
    setStage("camera");
    if (!permission?.granted && permission?.canAskAgain !== false) {
      void requestPermission();
    }
  }

  // Nothing is imported: the comparison confirms keys already stored, so this
  // records only that a human checked.
  function handleCodesMatch(): void {
    useContactsStore.getState().markVerified(peerID);
    succeeded();
    setCompared(true);
  }

  function handleScanned(data: string): void {
    if (scannedRef.current) return;
    const code = readContactCode(data);
    if (code === null) return; // Not a contact code, keep scanning silently.
    scannedRef.current = true;
    if (typeof code === "string") {
      rejected();
      setOutcome(code);
      return;
    }
    const card = code;

    // Guard 1: the code must belong to THIS contact, not just any Airhop user.
    if (card.peerID.toLowerCase() !== peerID.toLowerCase()) {
      // Felt, not just shown. The phone is held up at the other screen through a
      // viewfinder, so the outcome has to reach the hand as well as the eye,
      // and these two outcomes are the security answer this screen exists for.
      rejected();
      setOutcome("mismatch");
      return;
    }
    // Guard 2: the peer ID must be the fingerprint of the card's own key.
    // addVerifiedContact refuses it if it isn't (a forged or tampered card).
    const result = getMeshService()?.addVerifiedContact(card, {
      inPerson: true,
    });
    if (result !== "added") {
      rejected();
      setOutcome("tampered");
      return;
    }
    // Upgrade the record to verified. Nothing already saved needs defending
    // here: addContact merges, keeps the earliest added date, and never lets a
    // write drop a chosen nickname. The scan replaces a learned Nostr key with
    // the card's, as it replaces the mesh keys.
    //
    // `verifiedAtMs` is the one thing this screen has to say, because it is the
    // only screen that witnesses the moment. It drives the "Verified since"
    // line, which is about trust established now rather than when the two of
    // you first met on the mesh.
    const now = Date.now();
    useContactsStore.getState().addContact({
      peerID: card.peerID,
      noisePubKeyHex: bytesToHex(card.noisePubKey),
      signingPubKeyHex: bytesToHex(card.signingPubKey),
      nickname: card.nickname,
      addedAtMs: now,
      verifiedAtMs: now,
      source: "qr",
      ...(card.nostrPubKey !== undefined
        ? { nostrPubkeyHex: bytesToHex(card.nostrPubKey) }
        : {}),
    });
    succeeded();
    setOutcome("match");
  }

  function handleRetry(): void {
    scannedRef.current = false;
    setOutcome(null);
  }

  // Three states, not two. `permission == null` (never asked) and a denial both
  // have to keep CameraView unmounted; only an outright grant may mount it.
  // Treating "not yet answered" as permitted mounts a black preview.
  const granted = permission?.granted === true;
  const denied = permission != null && !permission.granted;
  const awaitingAnswer = !granted && !denied;
  const viewfinder = stage === "camera" && outcome === null && granted;

  return (
    <AppModal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onShow={handleShow}
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        {viewfinder && !cameraFailed && (
          <CameraView
            style={StyleSheet.absoluteFill}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
            onBarcodeScanned={(r) => handleScanned(r.data)}
            onMountError={() => setCameraFailed(true)}
          />
        )}

        <SafeAreaView style={styles.chrome}>
          <View style={styles.topBar}>
            <Pressable
              onPress={onClose}
              style={({ pressed }) => [
                styles.iconBtn,
                pressed && styles.pressed,
              ]}
              hitSlop={HIT_SLOP}
              accessibilityRole="button"
              accessibilityLabel={T("common.close")}
            >
              <Feather name="x" size={22} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.title}>
              {T("contacts.verify.title", { name })}
            </Text>
            <View style={styles.iconBtn} />
          </View>

          {stage === "choose" && (
            <View style={styles.resultCard}>
              <Text style={styles.resultTitle}>
                {T("contacts.verify.choose_title")}
              </Text>
              <Text style={styles.resultBody}>
                {T("contacts.verify.choose_body", { name })}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.methodRow,
                  pressed && styles.pressed,
                ]}
                onPress={handleChooseCamera}
                accessibilityRole="button"
                accessibilityLabel={T("contacts.verify.method_scan")}
              >
                <Feather name="camera" size={20} color="#FFFFFF" />
                <View style={styles.methodText}>
                  <Text style={styles.methodTitle}>
                    {T("contacts.verify.method_scan")}
                  </Text>
                  <Text style={styles.methodSub}>
                    {T("contacts.verify.method_scan_sub")}
                  </Text>
                </View>
              </Pressable>
              {hasKeys ? (
                <Pressable
                  style={({ pressed }) => [
                    styles.methodRow,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => setStage("compare")}
                  accessibilityRole="button"
                  accessibilityLabel={T("contacts.verify.method_compare")}
                >
                  <Feather name="hash" size={20} color="#FFFFFF" />
                  <View style={styles.methodText}>
                    <Text style={styles.methodTitle}>
                      {T("contacts.verify.method_compare")}
                    </Text>
                    <Text style={styles.methodSub}>
                      {T("contacts.verify.method_compare_sub")}
                    </Text>
                  </View>
                </Pressable>
              ) : (
                <Text style={styles.resultBody}>
                  {T("contacts.verify.no_keys")}
                </Text>
              )}
            </View>
          )}

          {stage === "compare" && !compared && codes !== null && (
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollCard}
            >
              <Text style={styles.resultTitle}>
                {T("contacts.verify.compare_title")}
              </Text>
              <Text style={styles.resultBody}>
                {T("contacts.verify.compare_body", { name })}
              </Text>
              {/* Yours first: it is the one read aloud. */}
              <View style={styles.code}>
                <Text style={styles.codeLabel}>
                  {T("contacts.verify.your_code")}
                </Text>
                {codes === undefined ? (
                  <ActivityIndicator
                    style={styles.codePending}
                    color="#FFFFFF"
                  />
                ) : (
                  <SafetyWords words={codes.ours} color="#FFFFFF" />
                )}
              </View>
              <View style={styles.code}>
                <Text style={styles.codeLabel}>
                  {T("contacts.verify.their_code")}
                </Text>
                {codes === undefined ? (
                  <ActivityIndicator
                    style={styles.codePending}
                    color="#FFFFFF"
                  />
                ) : (
                  <SafetyWords words={codes.theirs} color="#FFFFFF" />
                )}
              </View>
              {/* No verdict before there is anything to compare. */}
              {codes !== undefined && (
                <>
                  <Pressable
                    style={({ pressed }) => [
                      styles.primaryBtn,
                      pressed && styles.pressed,
                    ]}
                    onPress={handleCodesMatch}
                    accessibilityRole="button"
                    accessibilityLabel={T("contacts.verify.codes_match")}
                  >
                    <Text style={styles.primaryBtnText}>
                      {T("contacts.verify.codes_match")}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => pressed && styles.pressed}
                    onPress={() => {
                      // A mismatch is the finding, not a failure to retry: the
                      // words are the same next time, so a retry would only invite
                      // tapping until it passed.
                      rejected();
                      setStage("differ");
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={T("contacts.verify.codes_differ")}
                  >
                    <Text style={styles.secondaryText}>
                      {T("contacts.verify.codes_differ")}
                    </Text>
                  </Pressable>
                </>
              )}
            </ScrollView>
          )}

          {stage === "compare" && !compared && codes === null && (
            <View style={styles.resultCard}>
              <Text style={styles.resultBody}>
                {T("contacts.verify.no_keys")}
              </Text>
            </View>
          )}

          {stage === "differ" && (
            <View style={styles.resultCard}>
              <View style={[styles.resultIcon, styles.iconWarn]}>
                <Feather name="alert-triangle" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.resultTitle}>
                {T("contacts.verify.failed")}
              </Text>
              <Text style={styles.resultBody}>
                {T("contacts.verify.codes_differ_body", { name })}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}
                onPress={handleChooseCamera}
                accessibilityRole="button"
                accessibilityLabel={T("contacts.verify.method_scan")}
              >
                <Text style={styles.primaryBtnText}>
                  {T("contacts.verify.method_scan")}
                </Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => pressed && styles.pressed}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={T("common.close")}
              >
                <Text style={styles.secondaryText}>{T("common.close")}</Text>
              </Pressable>
            </View>
          )}

          {stage === "compare" && compared && (
            <View style={styles.resultCard}>
              <View style={[styles.resultIcon, styles.iconOk]}>
                <Feather name="check" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.resultTitle}>
                {T("contacts.verify.verified")}
              </Text>
              <Text style={styles.resultBody}>
                {T("contacts.verify.compared_body", { name })}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={T("contacts.verify.done")}
              >
                <Text style={styles.primaryBtnText}>
                  {T("contacts.verify.done")}
                </Text>
              </Pressable>
            </View>
          )}

          {viewfinder && !cameraFailed && (
            <>
              <View style={styles.frameWrap} pointerEvents="none">
                <View style={styles.frame} />
                <Text style={styles.hint}>{T("contacts.verify.aim")}</Text>
              </View>
              <View style={styles.bottomBar} />
            </>
          )}

          {/* The OS prompt is up or its answer has not landed: a word beats a
              blank screen for the second it takes. */}
          {stage === "camera" && outcome === null && awaitingAnswer && (
            <View style={styles.resultCard}>
              <Text style={styles.resultBody}>
                {T("contacts.verify.waiting_camera")}
              </Text>
            </View>
          )}

          {/* Granted, but the camera would not start: the same card as a
              denial, with a retry where Settings would be. */}
          {viewfinder && cameraFailed && (
            <View style={styles.resultCard}>
              <View style={[styles.resultIcon, styles.iconNeutral]}>
                <Feather name="camera-off" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.resultTitle}>
                {T("common.camera_failed")}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}
                onPress={() => setCameraFailed(false)}
                accessibilityRole="button"
                accessibilityLabel={T("common.try_again")}
              >
                <Text style={styles.primaryBtnText}>
                  {T("common.try_again")}
                </Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => pressed && styles.pressed}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={T("common.close")}
              >
                <Text style={styles.secondaryText}>{T("common.close")}</Text>
              </Pressable>
            </View>
          )}

          {stage === "camera" && outcome === null && denied && (
            <View style={styles.resultCard}>
              <View style={[styles.resultIcon, styles.iconNeutral]}>
                <Feather name="camera-off" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.resultTitle}>
                {T("contacts.verify.camera_off")}
              </Text>
              <Text style={styles.resultBody}>
                {T("contacts.verify.camera_off_body")}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}
                onPress={() => void Linking.openSettings()}
                accessibilityRole="button"
                accessibilityLabel={T("contacts.verify.open_settings")}
              >
                <Text style={styles.primaryBtnText}>
                  {T("contacts.verify.open_settings")}
                </Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => pressed && styles.pressed}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={T("common.close")}
              >
                <Text style={styles.secondaryText}>{T("common.close")}</Text>
              </Pressable>
            </View>
          )}

          {outcome === "match" && (
            <View style={styles.resultCard}>
              <View style={[styles.resultIcon, styles.iconOk]}>
                <Feather name="check" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.resultTitle}>
                {T("contacts.verify.verified")}
              </Text>
              <Text style={styles.resultBody}>
                {T("contacts.verify.match_body", { name })}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={T("contacts.verify.done")}
              >
                <Text style={styles.primaryBtnText}>
                  {T("contacts.verify.done")}
                </Text>
              </Pressable>
            </View>
          )}

          {outcome === "mismatch" && (
            <View style={styles.resultCard}>
              <View style={[styles.resultIcon, styles.iconWarn]}>
                <Feather name="alert-triangle" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.resultTitle}>
                {T("contacts.verify.different")}
              </Text>
              <Text style={styles.resultBody}>
                {T("contacts.verify.different_body", { name })}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}
                onPress={handleRetry}
                accessibilityRole="button"
                accessibilityLabel={T("contacts.verify.scan_again")}
              >
                <Text style={styles.primaryBtnText}>
                  {T("contacts.verify.scan_again")}
                </Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => pressed && styles.pressed}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={T("common.close")}
              >
                <Text style={styles.secondaryText}>{T("common.close")}</Text>
              </Pressable>
            </View>
          )}

          {(outcome === "tampered" || outcome === "expired") && (
            <View style={styles.resultCard}>
              <View style={[styles.resultIcon, styles.iconWarn]}>
                <Feather name="alert-triangle" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.resultTitle}>
                {T("contacts.verify.failed")}
              </Text>
              <Text style={styles.resultBody}>
                {outcome === "expired"
                  ? T("contacts.scan.bitchat_expired")
                  : T("contacts.verify.tampered_body")}
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}
                onPress={handleRetry}
                accessibilityRole="button"
                accessibilityLabel={T("contacts.verify.scan_again")}
              >
                <Text style={styles.primaryBtnText}>
                  {T("contacts.verify.scan_again")}
                </Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => pressed && styles.pressed}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={T("common.close")}
              >
                <Text style={styles.secondaryText}>{T("common.close")}</Text>
              </Pressable>
            </View>
          )}
        </SafeAreaView>
      </View>
    </AppModal>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: "#000000",
    },
    chrome: {
      flex: 1,
      justifyContent: "space-between",
    },
    topBar: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: Spacing.base,
      paddingTop: Spacing.sm,
    },
    iconBtn: {
      width: 40,
      height: 40,
      borderRadius: Radius.full,
      backgroundColor: "rgba(0,0,0,0.4)",
      alignItems: "center",
      justifyContent: "center",
    },
    title: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: "#FFFFFF",
    },
    frameWrap: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.lg,
    },
    frame: {
      width: 240,
      height: 240,
      borderRadius: Radius.xl,
      borderWidth: 2,
      borderColor: "#FFFFFF",
    },
    hint: {
      fontSize: FontSize.sm,
      color: "#FFFFFF",
      textAlign: "center",
    },
    bottomBar: {
      paddingBottom: Spacing.xl,
    },
    resultCard: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: Spacing.xl,
      gap: Spacing.md,
    },
    // The compare stage holds two codes and their labels, more than a short
    // phone shows at the largest font scale, so it scrolls rather than clips.
    scroll: {
      flex: 1,
    },
    scrollCard: {
      flexGrow: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: Spacing.xl,
      paddingVertical: Spacing.lg,
      gap: Spacing.md,
    },
    code: {
      alignSelf: "stretch",
      alignItems: "center",
    },
    // Holds the place of the words while they are drawn, with the margin
    // SafetyWords keeps, so the stage does not jump when they land.
    codePending: {
      marginVertical: Spacing.sm,
    },
    codeLabel: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: "rgba(255,255,255,0.6)",
    },
    resultIcon: {
      width: 56,
      height: 56,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    iconOk: {
      backgroundColor: Colors.verified,
    },
    iconWarn: {
      backgroundColor: Colors.danger,
    },
    iconNeutral: {
      backgroundColor: "rgba(255,255,255,0.16)",
    },
    resultTitle: {
      fontSize: FontSize.lg,
      fontWeight: FontWeight.bold,
      color: "#FFFFFF",
    },
    resultBody: {
      fontSize: FontSize.sm,
      color: "rgba(255,255,255,0.75)",
      textAlign: "center",
      lineHeight: LineHeight.sm,
    },
    primaryBtn: {
      minWidth: 200,
      minHeight: BUTTON_HEIGHT,
      marginTop: Spacing.sm,
      backgroundColor: "#FFFFFF",
      borderRadius: Radius.full,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.xl,
      alignItems: "center",
      justifyContent: "center",
    },
    primaryBtnText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.bold,
      color: "#000000",
    },
    secondaryText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.medium,
      color: "rgba(255,255,255,0.75)",
      paddingVertical: Spacing.sm,
    },
    // Full width so the two rows read as equals rather than a primary action
    // with an alternative under it.
    methodRow: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      minHeight: MIN_TOUCH,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderRadius: Radius.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: "rgba(255,255,255,0.25)",
      backgroundColor: "rgba(255,255,255,0.06)",
    },
    methodText: {
      flex: 1,
      gap: Spacing["2xs"],
    },
    methodTitle: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.medium,
      color: "#FFFFFF",
    },
    methodSub: {
      fontSize: FontSize.xs,
      color: "rgba(255,255,255,0.6)",
    },
    // Every control here sits over the camera on a fixed dark scrim, white or
    // translucent, with no neutral fill to darken, so each one dims.
    pressed: {
      opacity: PRESSED_OPACITY,
    },
  });
}
