// Notification policy: the pure rules for whether and how to notify.
//
// These decide when a message pulls the user out of whatever they are doing, so
// the truth table matters: notify in the background, stay quiet on the chat you
// are reading, never notify for your own messages or local system notices.

// Notification copy substitutes a sender, a room and a count, so it carries the
// directional isolates `interpolate` adds. A lock screen is where those matter
// most, being the one surface that shows a stranger's nickname inside Airhop's
// own sentence, so the isolation is asserted rather than stripped.
import { getEncodedToken, type Token } from "@cashu/cashu-ts";
import { RingRefusalReason } from "@core/mesh/wire/ring-payload";
import { toProofLike } from "@core/payments/cashu";
import { stripIsolates } from "@i18n";
import type { ChatMessage } from "@store/chat-store";
import { RING_COOLDOWN_MS, RING_STALENESS_MS } from "@store/ring-store";
import {
  attachmentSummary,
  isOpenRoom,
  isReplayedRoomMessage,
  isRoomAlertRepeat,
  NEARBY_COOLDOWN_MS,
  nearbyNotificationContent,
  notificationContentFor,
  offersQuickActions,
  paymentNotificationContent,
  ringNotificationContent,
  ringVerdict,
  ROOM_ALERT_COOLDOWN_MS,
  ROOM_REPLAY_WINDOW_MS,
  shouldHapticPing,
  shouldNotifyNearby,
  shouldSystemNotify,
} from "../notification-policy";

// A value wrapped the way `interpolate` wraps every substitution. Composed with
// `fromCodePoint` because the literal characters are refused in source and
// Prettier rewrites the escape back into them.
const FIRST_STRONG_ISOLATE = String.fromCodePoint(0x2068);
const POP_ISOLATE = String.fromCodePoint(0x2069);
const isolated = (value: string): string =>
  FIRST_STRONG_ISOLATE + value + POP_ISOLATE;
// A line built only from values leads with its language's direction mark, so it
// reads the right way on a phone whose own direction is the other one.
const LEFT_TO_RIGHT_MARK = String.fromCodePoint(0x200e);

function msg(overrides: Partial<ChatMessage>): ChatMessage {
  return {
    id: "m1",
    channel: "dm:abc",
    senderID: "abc",
    senderNickname: "alice",
    text: "hello",
    timestampMs: 1000,
    isMine: false,
    ...overrides,
  };
}

describe("shouldSystemNotify", () => {
  it("notifies for an inbound message while backgrounded", () => {
    expect(shouldSystemNotify({ isMine: false, appActive: false })).toBe(true);
  });

  it("stays quiet while the app is foregrounded", () => {
    expect(shouldSystemNotify({ isMine: false, appActive: true })).toBe(false);
  });

  it("never notifies for my own message", () => {
    expect(shouldSystemNotify({ isMine: true, appActive: false })).toBe(false);
  });

  it("never notifies for a local system notice", () => {
    expect(
      shouldSystemNotify({ isMine: false, isSystem: true, appActive: false }),
    ).toBe(false);
  });
});

describe("paymentNotificationContent", () => {
  it("names the amount and the payer", () => {
    expect(
      paymentNotificationContent("1.50", "USD", "npub1abc", false),
    ).toEqual({
      title: `${LEFT_TO_RIGHT_MARK}+${isolated("1.50")} ${isolated("USD")}`,
      body: expect.stringContaining(isolated("npub1abc")),
    });
  });

  // Money arriving is exactly what a lock screen should not announce.
  it("says neither with previews hidden", () => {
    const hidden = paymentNotificationContent("1.50", "USD", "npub1abc", true);
    expect(hidden.title).toBe("Airhop");
    expect(`${hidden.title} ${hidden.body}`).not.toMatch(/1\.50|npub1abc/);
  });
});

describe("shouldHapticPing", () => {
  const base = {
    isMine: false,
    appActive: true,
    channel: "#city",
    activeChannel: "#other",
  };

  it("pings when foregrounded on a different conversation", () => {
    expect(shouldHapticPing(base)).toBe(true);
  });

  it("stays silent on the conversation you are reading", () => {
    expect(shouldHapticPing({ ...base, activeChannel: "#city" })).toBe(false);
  });

  it("does not ping while backgrounded (a banner handles that)", () => {
    expect(shouldHapticPing({ ...base, appActive: false })).toBe(false);
  });

  it("never pings for my own message", () => {
    expect(shouldHapticPing({ ...base, isMine: true })).toBe(false);
  });
});

describe("notificationContentFor", () => {
  it("shows sender as the title for a DM", () => {
    // The hide argument defaults to off, so a call without it shows the content.
    expect(notificationContentFor(msg({ text: "yo" }))).toEqual({
      title: "alice",
      body: "yo",
    });
  });

  it("leads with the channel and names the sender in the body", () => {
    expect(
      notificationContentFor(msg({ channel: "#city", text: "hi all" })),
    ).toEqual({
      title: "#city",
      body: LEFT_TO_RIGHT_MARK + isolated("alice") + ": " + isolated("hi all"),
    });
  });

  it("uses the resolved channel label for the title when provided", () => {
    expect(
      notificationContentFor(
        msg({ channel: "group:abc123", text: "meet up" }),
        "Weekend Crew",
      ),
    ).toEqual({
      title: "Weekend Crew",
      body: LEFT_TO_RIGHT_MARK + isolated("alice") + ": " + isolated("meet up"),
    });
  });

  it("falls back to the raw channel key when no label is given", () => {
    expect(
      notificationContentFor(msg({ channel: "group:abc123", text: "hi" }))
        .title,
    ).toBe("group:abc123");
  });

  it("summarizes an attachment when there is no text", () => {
    const content = notificationContentFor(
      msg({ text: "", attachment: { type: "image", uri: "x" } }),
    );
    expect(content.body).toBe("📷 Photo");
  });
});

// The lock screen renders these without the phone being unlocked, so with
// previews hidden nothing identifying may appear in either field.
describe("notificationContentFor with previews hidden", () => {
  it("a DM names neither the sender nor the message", () => {
    const content = notificationContentFor(
      msg({ senderNickname: "alice", text: "meet at the north gate" }),
      undefined,
      true,
    );
    expect(content.title).not.toContain("alice");
    expect(content.body).not.toContain("alice");
    expect(content.body).not.toContain("north gate");
  });

  it("a DM still says something arrived", () => {
    const content = notificationContentFor(
      msg({ text: "yo" }),
      undefined,
      true,
    );
    expect(content.title.length).toBeGreaterThan(0);
    expect(content.body.length).toBeGreaterThan(0);
  });

  it("a channel keeps its name but drops the sender and the message", () => {
    const content = notificationContentFor(
      msg({ channel: "group:abc123", senderNickname: "alice", text: "hi all" }),
      "Weekend Crew",
      true,
    );
    // The room is worth keeping: without it no notification is worth tapping.
    expect(content.title).toBe("Weekend Crew");
    expect(content.body).not.toContain("alice");
    expect(content.body).not.toContain("hi all");
  });

  it("an attachment is not summarized either", () => {
    // A "📷 Photo" body still discloses that a photo arrived, and from whom
    // once combined with the title.
    const content = notificationContentFor(
      msg({ text: "", attachment: { type: "image", uri: "x" } }),
      undefined,
      true,
    );
    expect(content.body).not.toBe("📷 Photo");
  });
});

describe("attachment previews", () => {
  it("labels each media type the way a chat app does", () => {
    expect(attachmentSummary({ type: "image", uri: "x" })).toBe("📷 Photo");
    expect(attachmentSummary({ type: "voice", uri: "x" })).toBe(
      "🎤 Voice note",
    );
    expect(attachmentSummary({ type: "video", uri: "x" })).toBe("🎥 Video");
    expect(
      stripIsolates(
        attachmentSummary({ type: "document", uri: "x", name: "spec.pdf" }),
      ),
    ).toBe("📄 spec.pdf");
  });

  // A filename is text Airhop did not write and cannot predict the direction
  // of, so it goes through a placeholder like any nickname.
  it("isolates a document's filename", () => {
    expect(
      attachmentSummary({ type: "document", uri: "x", name: "تقرير.pdf" }),
    ).toContain(isolated("تقرير.pdf"));
  });

  // A lock screen is readable by anyone holding the phone, and a token is money
  // to whoever copies it.
  it("names an ecash token by its amount, never by the token", () => {
    const token = getEncodedToken({
      mint: "https://mint.example.com",
      unit: "sat",
      proofs: [16, 4, 1].map((amount, i) =>
        toProofLike({
          id: "00ad268c4d1f5826",
          amount,
          secret: `secret-${String(i)}`,
          C: "02" + "ab".repeat(32),
        }),
      ),
    } as unknown as Token);
    const { body } = notificationContentFor(msg({ text: token }));
    expect(stripIsolates(body)).toBe("Ecash · 21 sat");
  });
});

describe("shouldNotifyNearby", () => {
  const base = {
    appActive: false,
    peerCount: 1,
    previousPeerCount: 0,
    nowMs: 10_000_000,
    lastNotifiedAtMs: null,
    cooldownMs: NEARBY_COOLDOWN_MS,
  };

  it("notifies when an empty mesh comes alive in the background", () => {
    expect(shouldNotifyNearby(base)).toBe(true);
  });

  it("stays quiet in the foreground, where the Mesh tab already shows them", () => {
    expect(shouldNotifyNearby({ ...base, appActive: true })).toBe(false);
  });

  it("stays quiet when peers join a mesh that already had someone", () => {
    expect(
      shouldNotifyNearby({ ...base, peerCount: 3, previousPeerCount: 2 }),
    ).toBe(false);
  });

  it("stays quiet when the last peer leaves", () => {
    expect(
      shouldNotifyNearby({ ...base, peerCount: 0, previousPeerCount: 1 }),
    ).toBe(false);
  });

  it("holds the cooldown when a radio flaps", () => {
    // Peer drops out and comes back: a genuine 0 -> 1 edge, twice, minutes
    // apart. The second one must not buzz.
    expect(
      shouldNotifyNearby({
        ...base,
        lastNotifiedAtMs: base.nowMs - 5 * 60 * 1000,
      }),
    ).toBe(false);
  });

  it("notifies again once the cooldown has passed", () => {
    expect(
      shouldNotifyNearby({
        ...base,
        lastNotifiedAtMs: base.nowMs - NEARBY_COOLDOWN_MS - 1,
      }),
    ).toBe(true);
  });
});

describe("nearbyNotificationContent", () => {
  it("counts people and never names them", () => {
    expect(nearbyNotificationContent(1).title).toBe("Someone nearby");
    expect(stripIsolates(nearbyNotificationContent(4).title)).toBe(
      "4 people nearby",
    );
    expect(nearbyNotificationContent(1).body).toBe(
      "In Bluetooth range now. Tap to open the mesh.",
    );
  });
});

// A mention is the only thing allowed past a muted conversation, so it has to
// be findable on a lock screen holding a dozen identical room notifications.
describe("notificationContentFor a mention", () => {
  it("names the sender rather than the room", () => {
    expect(
      notificationContentFor(
        msg({ channel: "#city", text: "@bob look at this" }),
        "#city",
        false,
        true,
      ),
    ).toEqual({
      title: isolated("alice") + " mentioned you",
      body: "@bob look at this",
    });
  });

  it("still says it was a mention when previews are hidden", () => {
    const content = notificationContentFor(
      msg({ channel: "#city", text: "@bob secret plan" }),
      "#city",
      true,
      true,
    );
    expect(content.body).toBe("You were mentioned");
    // Neither the sender, the room, nor the text may reach the lock screen.
    expect(`${content.title} ${content.body}`).not.toContain("alice");
    expect(`${content.title} ${content.body}`).not.toContain("#city");
    expect(`${content.title} ${content.body}`).not.toContain("secret");
  });

  it("leaves the same message alone when it is not a mention of the user", () => {
    // The text above, flagged as no mention: the flag, not an "@", is what
    // changes the form.
    expect(
      notificationContentFor(
        msg({ channel: "#city", text: "@bob look at this" }),
        "#city",
        false,
        false,
      ),
    ).toEqual({
      title: "#city",
      body:
        LEFT_TO_RIGHT_MARK +
        isolated("alice") +
        ": " +
        isolated("@bob look at this"),
    });
  });

  it("does not apply to a DM, which already names the sender", () => {
    expect(
      notificationContentFor(msg({ text: "@bob hey" }), undefined, false, true),
    ).toEqual({ title: "alice", body: "@bob hey" });
  });
});

// A ring rings through mute, so every rule here is a reason to refuse one,
// and each refusal names itself so the sender can be told.
describe("ringVerdict", () => {
  const base = {
    globallyEnabled: true,
    senderMayRing: true,
    isSnoozed: false,
    msSinceLastReceived: null,
    ringAgeMs: 0,
  };

  it("allows a fresh ring from a permitted, unsnoozed contact", () => {
    expect(ringVerdict(base)).toBe("allow");
  });

  it("refuses when the global master switch is off, regardless of permission", () => {
    expect(ringVerdict({ ...base, globallyEnabled: false })).toBe(
      RingRefusalReason.NOT_ALLOWED,
    );
  });

  it("refuses a sender never granted the permission (the default)", () => {
    expect(ringVerdict({ ...base, senderMayRing: false })).toBe(
      RingRefusalReason.NOT_ALLOWED,
    );
  });

  it("refuses while snoozed, even from a permitted contact", () => {
    expect(ringVerdict({ ...base, isSnoozed: true })).toBe(
      RingRefusalReason.SNOOZED,
    );
  });

  it("drops a ring that took too long in transit, and tells nobody", () => {
    expect(ringVerdict({ ...base, ringAgeMs: RING_STALENESS_MS + 1 })).toBe(
      "stale",
    );
    // Stale outranks every other answer: a replay must not learn whether its
    // sender is still permitted.
    expect(
      ringVerdict({
        ...base,
        ringAgeMs: RING_STALENESS_MS + 1,
        senderMayRing: false,
      }),
    ).toBe("stale");
  });

  it("allows a ring right at the staleness boundary", () => {
    expect(ringVerdict({ ...base, ringAgeMs: RING_STALENESS_MS })).toBe(
      "allow",
    );
  });

  it("refuses a repeat from the same sender inside the cooldown", () => {
    expect(
      ringVerdict({ ...base, msSinceLastReceived: RING_COOLDOWN_MS - 1 }),
    ).toBe(RingRefusalReason.COOLDOWN);
  });

  it("allows again once the cooldown has fully elapsed", () => {
    expect(
      ringVerdict({ ...base, msSinceLastReceived: RING_COOLDOWN_MS }),
    ).toBe("allow");
  });
});

describe("ringNotificationContent", () => {
  it("names the sender and says to check messages", () => {
    expect(ringNotificationContent("alice")).toEqual({
      title: isolated("alice") + " is ringing you",
      body: "Check your messages",
    });
  });

  it("names nobody and shows nothing once previews are hidden", () => {
    const content = ringNotificationContent("alice", true);
    expect(content.title).not.toContain("alice");
    expect(content.body).not.toContain("alice");
  });
});

describe("isReplayedRoomMessage", () => {
  const nowMs = 1_700_000_000_000;
  const old = nowMs - ROOM_REPLAY_WINDOW_MS - 1;
  const replayed = (
    channel: string,
    timestampMs = old,
    hasChannelKey = false,
  ) => isReplayedRoomMessage({ channel, timestampMs, hasChannelKey, nowMs });

  it("treats old messages in public rooms as replayed", () => {
    expect(replayed("#bluetooth")).toBe(true);
    expect(replayed("#city")).toBe(true);
    expect(replayed("geohash:u4pruy")).toBe(true);
  });

  it("lets a recent public message through", () => {
    expect(replayed("#city", nowMs - 1000)).toBe(false);
  });

  it("never holds back late private mail", () => {
    expect(replayed("dm:0123456789abcdef")).toBe(false);
    expect(replayed("group:abc")).toBe(false);
    expect(replayed("#secret", old, true)).toBe(false);
  });
});

describe("isRoomAlertRepeat", () => {
  const nowMs = 1_700_000_000_000;
  const repeat = (p: {
    channel?: string;
    hasChannelKey?: boolean;
    mentionsMe?: boolean;
    lastAlertAtMs?: number;
  }) =>
    isRoomAlertRepeat({
      openRoom: isOpenRoom(p.channel ?? "#bluetooth", p.hasChannelKey ?? false),
      mentionsMe: p.mentionsMe ?? false,
      lastAlertAtMs: p.lastAlertAtMs,
      nowMs,
    });

  it("holds a public room's next line inside the window", () => {
    expect(repeat({ lastAlertAtMs: nowMs - 1000 })).toBe(true);
    expect(
      repeat({ channel: "geohash:u4pruy", lastAlertAtMs: nowMs - 1000 }),
    ).toBe(true);
  });

  it("rings again once the window has passed", () => {
    expect(repeat({ lastAlertAtMs: nowMs - ROOM_ALERT_COOLDOWN_MS })).toBe(
      false,
    );
    expect(repeat({})).toBe(false);
  });

  it("never holds a mention or private mail", () => {
    const recent = nowMs - 1000;
    expect(repeat({ mentionsMe: true, lastAlertAtMs: recent })).toBe(false);
    expect(
      repeat({ channel: "dm:0123456789abcdef", lastAlertAtMs: recent }),
    ).toBe(false);
    expect(repeat({ channel: "group:abc", lastAlertAtMs: recent })).toBe(false);
    expect(
      repeat({
        channel: "#secret",
        hasChannelKey: true,
        lastAlertAtMs: recent,
      }),
    ).toBe(false);
  });
});

describe("offersQuickActions", () => {
  const offers = (
    channel: string,
    opts: {
      hasChannelKey?: boolean;
      hidePreviews?: boolean;
      appLockEnabled?: boolean;
    } = {},
  ) =>
    offersQuickActions({
      channel,
      hasChannelKey: opts.hasChannelKey ?? false,
      hidePreviews: opts.hidePreviews ?? false,
      appLockEnabled: opts.appLockEnabled ?? false,
    });

  it("offers a reply where the audience is known", () => {
    expect(offers("dm:0123456789abcdef")).toBe(true);
    expect(offers("dm:nostr_abc")).toBe(true);
    expect(offers("group:abc")).toBe(true);
    expect(offers("#secret", { hasChannelKey: true })).toBe(true);
  });

  it("never offers one into a public room or a location cell", () => {
    expect(offers("#bluetooth")).toBe(false);
    expect(offers("#city")).toBe(false);
    expect(offers("geohash:u4pruy")).toBe(false);
  });

  it("offers nothing with previews hidden or behind the app lock", () => {
    expect(offers("dm:0123456789abcdef", { hidePreviews: true })).toBe(false);
    expect(offers("dm:0123456789abcdef", { appLockEnabled: true })).toBe(false);
  });
});
