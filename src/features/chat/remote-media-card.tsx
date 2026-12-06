// A file bitchat shared through a Blossom server, drawn in place of the marker
// text that points at it. Airhop never fetches, decrypts or uploads one: the
// card says what arrived and that it stays on the sender's side.

import type {
  RemoteMediaInfo,
  RemoteMediaKind,
} from "@core/mesh/wire/message-interaction";
import { useT, type TranslationKey } from "@i18n";
import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import {
  FontSize,
  FontWeight,
  INVERSE_SECONDARY_OPACITY,
  LineHeight,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

const TITLE: Record<RemoteMediaKind, TranslationKey> = {
  image: "transfer.kind.photo",
  audio: "transfer.kind.voice",
  file: "transfer.kind.document",
};

const ICON: Record<RemoteMediaKind, FeatherIconName> = {
  image: "image",
  audio: "mic",
  file: "file",
};

interface Props {
  media: RemoteMediaInfo;
  isMine: boolean;
}

export default function RemoteMediaCard({
  media,
  isMine,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const ink = isMine ? Colors.textInverse : Colors.textPrimary;

  return (
    <View style={styles.card}>
      <Feather name={ICON[media.kind]} size={20} color={ink} />
      <View style={styles.text}>
        <Text style={[styles.title, { color: ink }]}>
          {T(TITLE[media.kind])}
        </Text>
        <Text
          style={[styles.body, isMine ? styles.bodyMine : styles.bodyTheirs]}
        >
          {T("chat.remote_media.body")}
        </Text>
      </View>
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingVertical: Spacing.xs,
    },
    text: { flexShrink: 1, gap: Spacing["2xs"] },
    title: {
      fontSize: FontSize.base,
      lineHeight: LineHeight.base,
      fontWeight: FontWeight.semibold,
    },
    body: {
      fontSize: FontSize.sm,
      lineHeight: LineHeight.sm,
    },
    bodyMine: {
      color: Colors.textInverse,
      opacity: INVERSE_SECONDARY_OPACITY,
    },
    bodyTheirs: { color: Colors.textSecondary },
  });
}
