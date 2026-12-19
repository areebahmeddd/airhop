// A wallet sheet's confirm and cancel pair, stacked at its foot.

import { useT } from "@i18n";
import PrimaryButton from "@ui/components/primary-button";
import { Spacing } from "@ui/theme";
import React from "react";
import { StyleSheet, View } from "react-native";

interface Props {
  confirmLabel: string;
  confirmDisabled: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function SheetActions({
  confirmLabel,
  confirmDisabled,
  onConfirm,
  onCancel,
}: Props): React.JSX.Element {
  const T = useT();
  return (
    <View style={styles.modalActions}>
      <PrimaryButton
        label={confirmLabel}
        onPress={onConfirm}
        disabled={confirmDisabled}
      />
      <PrimaryButton
        label={T("common.cancel")}
        onPress={onCancel}
        variant="outline"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  modalActions: {
    width: "100%",
    marginTop: Spacing.xs,
    gap: Spacing.sm,
  },
});
