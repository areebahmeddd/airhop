// The ID an attachment row is keyed by, the transport its file takes, and the
// status the row settles on. The thread and a retry both go through here, so
// a status pinned here is the one either shows.

let mockMesh = true;
let mockRemote = false;
let mockRemoteResult = "sent";
let mockReached = true;
let mockDirectLink = false;
let mockRunsAirhop: boolean | undefined = undefined;
let mockSettle: ((delivered: boolean) => void) | null = null;
const mockSendDm = jest.fn();
const mockSendAttachment = jest.fn(
  (
    _channel: string,
    _bytes: Uint8Array,
    _meta: unknown,
    settle: (delivered: boolean) => void,
  ) => {
    mockSettle = settle;
    return mockReached;
  },
);

jest.mock("../mesh-service", () => ({
  getMeshService: () =>
    mockMesh
      ? {
          sendAttachment: mockSendAttachment,
          hasDirectLink: () => mockDirectLink,
          mediaRefusal: () => "far",
          peerRunsAirhop: () => mockRunsAirhop,
          sendsMediaRemotely: () => mockRemote,
          sendDm: mockSendDm,
        }
      : null,
}));

jest.mock("../remote-media-send", () => ({
  sendsMediaRemotely: () => mockRemote,
  sendRemoteMedia: () => Promise.resolve(mockRemoteResult),
}));

import { wireMediaName } from "@core/mesh/wire/file-packet";
import { privateMediaStableID } from "@core/mesh/wire/private-media-id";
import { useChatStore, type ChatMessage } from "@store/chat-store";
import { BRIDGE_CHANNEL } from "@utils/media-policy";
import {
  attachmentIdentity,
  deliverAttachment,
  type AttachmentNotice,
} from "../attachment-send";
import type { AttachmentMeta } from "../file-transfer-service";

const SELF = "aaaaaaaaaaaaaaaa";
const PEER = "0123456789abcdef";
const DM = `dm:${PEER}`;

function addRow(channel: string, id: string): void {
  useChatStore.getState().addMessage({
    id,
    channel,
    senderID: SELF,
    senderNickname: "me",
    text: "",
    timestampMs: Date.now(),
    isMine: true,
    status: "sending",
  } as ChatMessage);
}

function statusOf(channel: string, id: string): ChatMessage["status"] {
  return useChatStore.getState().messages[channel]?.find((m) => m.id === id)
    ?.status;
}

const photo = (caption?: string): AttachmentMeta => ({
  type: "image",
  name: "img.jpg",
  mimeType: "image/jpeg",
  durationMs: 0,
  caption,
});

async function deliver(
  channel: string,
  meta: AttachmentMeta,
  heardLive = false,
): Promise<AttachmentNotice[]> {
  addRow(channel, "row");
  const notices: AttachmentNotice[] = [];
  await deliverAttachment(channel, "row", new Uint8Array([1, 2, 3]), meta, {
    heardLive,
    notice: (n) => notices.push(n),
  });
  return notices;
}

beforeEach(() => {
  useChatStore.getState().clearAll();
  mockMesh = true;
  mockRemote = false;
  mockRemoteResult = "sent";
  mockReached = true;
  mockDirectLink = false;
  mockRunsAirhop = undefined;
  mockSettle = null;
  mockSendDm.mockClear();
  mockSendAttachment.mockClear();
});

describe("the row's identity", () => {
  it("keys a DM photo by bitchat's stable ID, and keeps its name", () => {
    const name = wireMediaName("image", "jpg");
    const { id, wireName } = attachmentIdentity(SELF, DM, name);
    expect(id).toBe(privateMediaStableID(SELF, PEER, name));
    expect(wireName).toBe(name);
  });

  it("gives a room photo a fresh ID", () => {
    const name = wireMediaName("image", "jpg");
    const first = attachmentIdentity(SELF, BRIDGE_CHANNEL, name);
    const second = attachmentIdentity(SELF, BRIDGE_CHANNEL, name);
    expect(first.id).not.toBe(second.id);
    expect(first.wireName).toBe(name);
  });

  it("renames a forward into a thread that already holds its ID", () => {
    const name = wireMediaName("image", "jpg");
    addRow(DM, privateMediaStableID(SELF, PEER, name) ?? "");
    const { id, wireName } = attachmentIdentity(SELF, DM, name);
    expect(wireName).not.toBe(name);
    expect(wireName?.startsWith("img_")).toBe(true);
    expect(id).toBe(privateMediaStableID(SELF, PEER, wireName));
  });
});

describe("over the mesh", () => {
  it("stays sending until the radio has taken every fragment", async () => {
    await deliver(DM, photo());
    expect(statusOf(DM, "row")).toBe("sending");
    mockSettle?.(true);
    expect(statusOf(DM, "row")).toBe("sent");
  });

  it("fails with the refusal when no route takes it", async () => {
    mockReached = false;
    const notices = await deliver(DM, photo());
    expect(statusOf(DM, "row")).toBe("failed");
    expect(notices).toEqual(["media-far"]);
  });

  it("says no reach for a room it cannot reach", async () => {
    mockReached = false;
    const notices = await deliver(BRIDGE_CHANNEL, photo());
    expect(notices).toEqual(["no-reach"]);
  });

  it("captions a bitchat peer's photo only once it has left", async () => {
    mockRunsAirhop = false;
    await deliver(DM, photo("look"));
    expect(mockSendDm).not.toHaveBeenCalled();
    mockSettle?.(true);
    expect(mockSendDm).toHaveBeenCalledWith(PEER, "look");
  });

  it("sends no caption to an Airhop peer or after a failed transfer", async () => {
    mockRunsAirhop = true;
    await deliver(DM, photo("look"));
    mockSettle?.(true);
    mockRunsAirhop = false;
    await deliver(DM, photo("look"));
    mockSettle?.(false);
    expect(mockSendDm).not.toHaveBeenCalled();
  });

  it("fails a row with no mesh to carry it", async () => {
    mockMesh = false;
    await deliver(DM, photo());
    expect(statusOf(DM, "row")).toBe("failed");
  });

  it("fails a room that takes no media", async () => {
    await deliver("group:feed", photo());
    expect(statusOf("group:feed", "row")).toBe("failed");
    expect(mockSendAttachment).not.toHaveBeenCalled();
  });
});

describe("through a Blossom server", () => {
  it("leaves the row to the upload when it went", async () => {
    mockRemote = true;
    await deliver(DM, photo());
    expect(statusOf(DM, "row")).toBe("sending");
    expect(mockSendAttachment).not.toHaveBeenCalled();
  });

  it("falls back to the mesh for a DM peer who came into range", async () => {
    mockRemote = true;
    mockRemoteResult = "failed";
    mockDirectLink = true;
    await deliver(DM, photo());
    expect(mockSendAttachment).toHaveBeenCalledTimes(1);
  });

  it("keeps a burst the group heard live sent, and fails anything else", async () => {
    mockRemote = true;
    mockRemoteResult = "failed";
    await deliver("group:feed", photo(), true);
    expect(statusOf("group:feed", "row")).toBe("sent");
    useChatStore.getState().clearAll();
    await deliver(DM, photo());
    expect(statusOf(DM, "row")).toBe("failed");
  });
});
