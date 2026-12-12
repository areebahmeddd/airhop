// The chat store folding one person's two threads into one: the messages, what
// points at the thread, its settings, and the contact-card exchange that decides
// when to merge.
//
// Uses the in-memory MMKV mock: no native module required.

import { useActivityStore } from "../activity-store";
import { useChatStore, type ChatMessage } from "../chat-store";
import { loadDraft, saveDraft } from "../composer-drafts";
import { makeMessage, state } from "./chat-store-test-helpers";

beforeEach(() => {
  useChatStore.getState().clearAll();
});

describe("mergeChannel", () => {
  const T = 1_700_000_000_000;

  it("folds a Nostr-keyed thread into the real peer thread, in time order", () => {
    const from = "dm:nostr_abc";
    const to = "dm:aabbccdd00112233";
    state().addChannel(from);
    state().addMessage(
      makeMessage({ id: "n1", channel: from, timestampMs: T }),
    );
    state().addChannel(to);
    state().addMessage(
      makeMessage({ id: "b1", channel: to, timestampMs: T + 1000 }),
    );

    state().mergeChannel(from, to);

    expect(state().channels).not.toContain(from);
    expect(state().messages[from]).toBeUndefined();
    expect(state().messages[to].map((m) => m.id)).toEqual(["n1", "b1"]);
    // Moved messages must be re-keyed to their new channel.
    expect(state().messages[to].every((m) => m.channel === to)).toBe(true);
  });

  it("combines unread counts", () => {
    const from = "dm:nostr_abc";
    const to = "dm:aabbccdd00112233";
    state().setActiveChannel("");
    state().addMessage(makeMessage({ id: "n1", channel: from }));
    state().addMessage(makeMessage({ id: "b1", channel: to }));

    state().mergeChannel(from, to);

    expect(state().unreadCounts[to]).toBe(2);
    expect(state().unreadCounts[from]).toBeUndefined();
  });

  it("is a no-op when merging a channel into itself", () => {
    state().addMessage(makeMessage({ id: "m1", channel: "#test" }));
    state().mergeChannel("#test", "#test");
    expect(state().messages["#test"]).toHaveLength(1);
  });
});

// Merging two threads for the same person.
//
// A DM is reachable under two keys: `dm:nostr_<pubkey>` before the sender is
// identified, and `dm:<peerID>` after their announce. onAnnounce folds the
// first into the second, and it fires when they walk into Bluetooth range,
// which can be while the user is reading the thread being folded. So the merge
// moves the pointers with the messages: the open thread, activeChannel,
// lastThread and the bell rows all name the surviving channel.
describe("mergeChannel and what points at the thread", () => {
  const NOSTR = `dm:nostr_${"ab".repeat(32)}`;
  const MESH = "dm:aabbccdd00112233";

  function inbound(id: string, channel: string, at: number): ChatMessage {
    return {
      id,
      channel,
      senderID: "aabbccdd00112233",
      senderNickname: "sam",
      text: id,
      timestampMs: at,
      isMine: false,
    };
  }

  beforeEach(() => {
    useActivityStore.getState().clearAll();
  });

  it("moves the open thread with it", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.addMessage(inbound("m0", NOSTR, 1));
    s.setActiveChannel(NOSTR);
    s.setLastThread(NOSTR);
    s.mergeChannel(NOSTR, MESH);

    const st = useChatStore.getState();
    expect(st.activeChannel).toBe(MESH);
    expect(st.lastThread).toBe(MESH);
    expect(st.resolveChannel(NOSTR)).toBe(MESH);
  });

  // The open thread remounts under the new key, so the text must go with it.
  it("keeps what was being typed in the open thread", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.setActiveChannel(NOSTR);
    saveDraft(NOSTR, "see you at");
    s.mergeChannel(NOSTR, MESH);
    expect(loadDraft(MESH)).toBe("see you at");
    expect(loadDraft(NOSTR)).toBe("");
  });

  // The unread count must not climb in a conversation being read.
  it("does not make the thread you are reading unread", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.addMessage(inbound("m0", NOSTR, 1));
    s.setActiveChannel(NOSTR);
    s.markChannelRead(NOSTR);
    s.mergeChannel(NOSTR, MESH);
    // Their next message arrives over the mesh, under the peer-ID key.
    useChatStore.getState().addMessage(inbound("m1", MESH, 2));

    expect(useChatStore.getState().unreadCounts[MESH] ?? 0).toBe(0);
  });

  it("still counts unread when you are reading something else", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.addMessage(inbound("m0", NOSTR, 1));
    s.setActiveChannel("#bluetooth");
    s.mergeChannel(NOSTR, MESH);

    expect(useChatStore.getState().unreadCounts[MESH]).toBe(1);
  });

  it("re-points a bell row at the surviving thread", () => {
    useActivityStore.getState().record({
      id: "m0",
      channel: NOSTR,
      isDM: true,
      senderID: "x",
      senderNickname: "sam",
      preview: "hey",
      timestampMs: 1,
    });
    useChatStore.getState().mergeChannel(NOSTR, MESH);
    expect(useActivityStore.getState().entries[0].channel).toBe(MESH);
  });

  // Identity for anything never merged, so the same call is safe on every
  // ordinary DM.
  it("leaves an unmerged conversation exactly where it is", () => {
    expect(useChatStore.getState().resolveChannel(NOSTR)).toBe(NOSTR);
  });

  // Two merges in a row must not leave an alias pointing at another alias.
  it("collapses a chained merge to one hop", () => {
    const s = useChatStore.getState();
    s.mergeChannel(NOSTR, MESH);
    s.mergeChannel(MESH, "dm:1122334455667788");
    const st = useChatStore.getState();
    expect(st.resolveChannel(NOSTR)).toBe("dm:1122334455667788");
    expect(st.resolveChannel(MESH)).toBe("dm:1122334455667788");
  });
});

// Settings are choices about the person, not the transport, so folding their
// Nostr thread into the mesh one keeps them.
describe("mergeChannel carries per-thread settings", () => {
  const NOSTR = "dm:nostr_" + "ab".repeat(32);
  const MESH = "dm:aabbccdd00112233";

  it("keeps a mute and a pin from the absorbed thread", () => {
    state().addChannel(NOSTR);
    state().toggleMuteChannel(NOSTR);
    state().togglePinChannel(NOSTR);
    state().mergeChannel(NOSTR, MESH);
    expect(state().mutedChannels).toContain(MESH);
    expect(state().mutedChannels).not.toContain(NOSTR);
    expect(state().pinnedChannels).toEqual([MESH]);
  });

  it("does not duplicate a setting both threads had", () => {
    state().toggleMuteChannel(NOSTR);
    state().toggleMuteChannel(MESH);
    state().mergeChannel(NOSTR, MESH);
    expect(state().mutedChannels.filter((c) => c === MESH)).toHaveLength(1);
  });

  it("keeps the later clear, so the absorbed thread's replays stay gone", () => {
    useChatStore.setState({ clearedAt: { [NOSTR]: 2000, [MESH]: 1000 } });
    state().mergeChannel(NOSTR, MESH);
    expect(state().clearedAt[MESH]).toBe(2000);

    useChatStore.setState({ clearedAt: { [NOSTR]: 500, [MESH]: 1000 } });
    state().mergeChannel(NOSTR, MESH);
    expect(state().clearedAt[MESH]).toBe(1000);
  });
});

// The exchange only counts when both cards have crossed.
//
// Merging is what moves replies off the pseudonymous per-cell rail onto the
// durable one, and the durable inbox files a message by the Nostr key it came
// from. Until the other side holds our card they cannot know that key is us, so
// crossing over early lands our messages in a second, unattributed thread on
// their side: the exact split this feature exists to heal.
//
// Both halves are recorded here, and the merge decision reads them from here.
describe("the contact-card exchange state", () => {
  const PEER_CELL_KEY = "dd".repeat(32);
  const THEIR_PEER_ID = "1122334455667788";

  it("records each half independently", () => {
    const chat = useChatStore.getState();
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });
    expect(useChatStore.getState().geoCardExchange[PEER_CELL_KEY]).toEqual({
      sentMine: true,
    });

    chat.noteGeoCardExchange(PEER_CELL_KEY, { theirPeerID: THEIR_PEER_ID });
    // Merged, not replaced: recording one half must never forget the other,
    // whichever order they arrive in.
    expect(useChatStore.getState().geoCardExchange[PEER_CELL_KEY]).toEqual({
      sentMine: true,
      theirPeerID: THEIR_PEER_ID,
    });
  });

  it("records the halves the other way round just as well", () => {
    const chat = useChatStore.getState();
    chat.noteGeoCardExchange(PEER_CELL_KEY, { theirPeerID: THEIR_PEER_ID });
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });
    expect(useChatStore.getState().geoCardExchange[PEER_CELL_KEY]).toEqual({
      sentMine: true,
      theirPeerID: THEIR_PEER_ID,
    });
  });

  // Completing the exchange takes the bookkeeping AND the cell with it: once the
  // conversation is durable, where we happened to meet is a location breadcrumb
  // with nothing left to do.
  it("drops the cell binding along with the bookkeeping when it completes", () => {
    const chat = useChatStore.getState();
    chat.setGeoDmCell(PEER_CELL_KEY, "u4pruy");
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });

    chat.clearGeoCardExchange(PEER_CELL_KEY);

    const after = useChatStore.getState();
    expect(after.geoCardExchange[PEER_CELL_KEY]).toBeUndefined();
    expect(after.geoDmCells[PEER_CELL_KEY]).toBeUndefined();
  });

  // A half-finished exchange is exactly the state that must not survive a
  // delete, since the conversation it belongs to is gone.
  it("is dropped when the conversation is deleted", () => {
    const chat = useChatStore.getState();
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });
    chat.removeChannel(`dm:nostr_${PEER_CELL_KEY}`);
    expect(
      useChatStore.getState().geoCardExchange[PEER_CELL_KEY],
    ).toBeUndefined();
  });

  it("is destroyed with everything else on a wipe", () => {
    useChatStore
      .getState()
      .noteGeoCardExchange(PEER_CELL_KEY, { theirPeerID: THEIR_PEER_ID });
    useChatStore.getState().clearAll();
    expect(
      useChatStore.getState().geoCardExchange[PEER_CELL_KEY],
    ).toBeUndefined();
  });
});
