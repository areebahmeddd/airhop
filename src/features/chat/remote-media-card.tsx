// A file shared through a Blossom server, drawn in place of the marker text
// that points at it until it is fetched. A photo or voice note loads on a tap,
// or on sight when the thread trusts the sender; once it lands the row holds it
// as a received file and the bubble draws that instead. Any other kind is never
// fetched, as bitchat-ios renders only those two.

import type {
  RemoteMediaDescriptor,
  RemoteMediaKind,
} from "@core/mesh/wire/message-interaction";
import { useT, type TranslationKey } from "@i18n";
import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import {
  loadRemoteMedia,
  remoteMediaStatus,
  subscribeRemoteMedia,
  type RemoteMediaStatus,
} from "@services/remote-media-fetch";
import {
  FontSize,
  FontWeight,
  INVERSE_SECONDARY_OPACITY,
  LineHeight,
  LONG_PRESS_MS,
  MIN_TOUCH,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import React, { useEffect, useMemo, useSyncExternalStore } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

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

const BODY: Record<RemoteMediaStatus | "idle", TranslationKey> = {
  idle: "chat.remote_media.tap_load",
  loading: "chat.remote_media.loading",
  failed: "chat.remote_media.failed",
  "internet-off": "chat.remote_media.internet_off",
  tor: "chat.remote_media.tor_paused",
};

interface Props {
  media: RemoteMediaDescriptor;
  channel: string;
  messageId: string;
  isMine: boolean;
  autoLoad: boolean;
  // A tap is the reader asking to see it, so the photo it brings needs no
  // second tap to reveal.
  onLoadedByTap: () => void;
  // The bubble's own gestures: the card fills it, so it must pass on a hold,
  // and a tap while messages are being selected.
  onLongPress: () => void;
  onSelect?: () => void;
}

export default function RemoteMediaCard({
  media,
  channel,
  messageId,
  isMine,
  autoLoad,
  onLoadedByTap,
  onLongPress,
  onSelect,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const ink = isMine ? Colors.textInverse : Colors.textPrimary;
  const fetchable = media.kind !== "file";
  const status = useSyncExternalStore(subscribeRemoteMedia, () =>
    remoteMediaStatus(channel, messageId),
  );

  useEffect(() => {
    if (
      fetchable &&
      autoLoad &&
      remoteMediaStatus(channel, messageId) === null
    ) {
      void loadRemoteMedia(channel, messageId, media);
    }
  }, [fetchable, autoLoad, channel, messageId, media]);

  function load(): void {
    void loadRemoteMedia(channel, messageId, media).then((result) => {
      if (result === "loaded") onLoadedByTap();
    });
  }

  const loading = status === "loading";

  return (
    <Pressable
      style={styles.card}
      onPress={onSelect ?? (fetchable && !loading ? load : undefined)}
      onLongPress={onLongPress}
      delayLongPress={LONG_PRESS_MS}
      accessibilityRole={fetchable ? "button" : undefined}
      accessibilityState={{ busy: loading }}
    >
      <View style={styles.icon}>
        {loading ? (
          <ActivityIndicator size="small" color={ink} />
        ) : (
          <Feather
            name={status === "failed" ? "refresh-cw" : ICON[media.kind]}
            size={20}
            color={ink}
          />
        )}
      </View>
      <View style={styles.text}>
        <Text style={[styles.title, { color: ink }]}>
          {T(TITLE[media.kind])}
        </Text>
        <Text
          style={[styles.body, isMine ? styles.bodyMine : styles.bodyTheirs]}
        >
          {fetchable ? T(BODY[status ?? "idle"]) : T("chat.remote_media.body")}
        </Text>
      </View>
    </Pressable>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      minHeight: MIN_TOUCH,
      paddingVertical: Spacing.xs,
    },
    // The spinner and the icons differ in size; a fixed box keeps the text
    // from shifting when one replaces the other.
    icon: { width: 20, alignItems: "center" },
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
