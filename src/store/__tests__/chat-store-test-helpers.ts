// What the chat-store suites share: the store's current state, and a message
// row whose defaults a test overrides only where they matter.

import { useChatStore, type ChatMessage } from "../chat-store";

export function state(): ReturnType<typeof useChatStore.getState> {
  return useChatStore.getState();
}

export function makeMessage(overrides: Partial<ChatMessage> = {}): ChatMessage {
  return {
    id: "aabbccdd00112233-1700000000-deadbeef",
    channel: "#test",
    senderID: "aabbccdd00112233",
    senderNickname: "alice",
    text: "hello",
    timestampMs: 1_700_000_000_000,
    isMine: false,
    ...overrides,
  };
}
