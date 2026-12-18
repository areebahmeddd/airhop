// Who spoke in a cell belongs to that cell. Leaving it forgets them, so the
// map holds the cells in use, not every cell visited in a session.

import {
  deriveGeohashIdentity,
  deriveGeohashSeed,
} from "@core/nostr/geohash-identity";
import type { NostrClient } from "@core/nostr/nostr-client";
import { ed25519 } from "@noble/curves/ed25519.js";
import { useChatStore } from "@store/chat-store";
import { finalizeEvent, type Event as NostrEvent } from "nostr-tools";
import { GeohashChannelService } from "../geohash-channel-service";

jest.mock("../location-service", () => ({
  getCoarseLocation: async () => null,
}));

// Teleported, so it subscribes with a fixed geohash and no location fix.
const GEOHASH = "u4pruy";
const CHANNEL = `geohash:${GEOHASH}`;

function speak(
  text: string,
  {
    privKey = deriveGeohashIdentity(
      deriveGeohashSeed(ed25519.utils.randomSecretKey()),
      GEOHASH,
    ).privKey,
    nick = "someone",
    agoMs = 0,
  }: { privKey?: Uint8Array; nick?: string; agoMs?: number } = {},
): NostrEvent {
  return finalizeEvent(
    {
      kind: 20000,
      created_at: Math.floor((Date.now() - agoMs) / 1000),
      tags: [
        ["g", GEOHASH],
        ["n", nick],
      ],
      content: text,
    },
    privKey,
  );
}

// A joined channel whose relay events, and the end of its stored history, the
// test delivers by hand.
async function joined(): Promise<{
  service: GeohashChannelService;
  deliver: (event: NostrEvent) => void;
  endOfHistory: () => void;
}> {
  let onEvent: ((event: NostrEvent) => void) | null = null;
  let onEose: (() => void) | undefined;
  const client = {
    subscribe: (
      filters: { kinds: number[] }[],
      handler: (event: NostrEvent) => void,
      eose?: () => void,
    ): { close: () => void } => {
      if (filters[0]?.kinds.includes(20000)) {
        onEvent = handler;
        onEose = eose;
      }
      return { close: () => undefined };
    },
    publish: async () => ({ relay: "", ok: true }),
  } as unknown as NostrClient;
  const service = new GeohashChannelService(
    client,
    ed25519.utils.randomSecretKey(),
    "me",
  );
  useChatStore.getState().clearAll();
  useChatStore.getState().addChannel(CHANNEL);
  await service.refresh();
  return {
    service,
    deliver: (event) => onEvent!(event),
    endOfHistory: () => onEose?.(),
  };
}

it("forgets a cell's speakers once the cell is left", async () => {
  const { service, deliver } = await joined();
  deliver(speak("hello"));
  expect(service.participantsFor(CHANNEL)).toHaveLength(1);

  // Left and rejoined well inside the five-minute window: a speaker only
  // filtered by age would still be listed.
  useChatStore.getState().removeChannel(CHANNEL);
  await service.refresh();
  useChatStore.getState().addChannel(CHANNEL);
  await service.refresh();
  expect(service.participantsFor(CHANNEL)).toEqual([]);
});

it("keeps a flooded cell to its cap, dropping whoever spoke longest ago", () => {
  const service = new GeohashChannelService(
    {} as NostrClient,
    ed25519.utils.randomSecretKey(),
    "me",
  );
  const track = (
    service as unknown as {
      trackParticipant(channel: string, pubkey: string, nickname: string): void;
    }
  ).trackParticipant.bind(service);

  track(CHANNEL, "first", "a");
  for (let i = 0; i < 1337; i++) track(CHANNEL, `key-${i}`, "b");
  track(CHANNEL, "key-0", "c");

  const keys = service.participantsFor(CHANNEL).map((p) => p.pubkey);
  expect(keys).toHaveLength(1337);
  expect(keys).not.toContain("first");
  expect(keys).toContain("key-0");
});

// Joining replays the last hour. Someone who spoke 50 minutes ago and left is
// not here now, and must not be listed as if they had just spoken.
it("dates a replayed post from when it was posted", async () => {
  const { service, deliver, endOfHistory } = await joined();
  deliver(speak("earlier", { agoMs: 50 * 60 * 1000 }));
  expect(service.participantsFor(CHANNEL)).toEqual([]);

  endOfHistory();
  deliver(speak("now", { agoMs: 50 * 60 * 1000 }));
  // Live, arrival is what counts: a sender's clock may run behind.
  expect(service.participantsFor(CHANNEL)).toHaveLength(1);
});

it("keeps the newest name when history replays out of order", async () => {
  const { service, deliver } = await joined();
  const { privKey } = deriveGeohashIdentity(
    deriveGeohashSeed(ed25519.utils.randomSecretKey()),
    GEOHASH,
  );
  deliver(speak("new", { privKey, nick: "renamed", agoMs: 60_000 }));
  deliver(speak("old", { privKey, nick: "original", agoMs: 120_000 }));

  const [who] = service.participantsFor(CHANNEL);
  expect(who?.nickname).toMatch(/^renamed#/);
  expect(Date.now() - (who?.lastSeenMs ?? 0)).toBeLessThan(120_000);
});

// Not listed, but still known: a DM from them carries the name they posted
// under.
it("still names a DM from someone heard only in the replay", async () => {
  const { service, deliver } = await joined();
  const who = deriveGeohashIdentity(
    deriveGeohashSeed(ed25519.utils.randomSecretKey()),
    GEOHASH,
  );
  deliver(
    speak("earlier", {
      privKey: who.privKey,
      nick: "wren",
      agoMs: 50 * 60 * 1000,
    }),
  );
  deliver(speak("later"));

  const nameIn = (
    service as unknown as {
      nameIn: (geohash: string, pubkey: string) => string | undefined;
    }
  ).nameIn.bind(service);
  expect(nameIn(GEOHASH, who.pubKeyHex)).toMatch(/^wren#/);
});
