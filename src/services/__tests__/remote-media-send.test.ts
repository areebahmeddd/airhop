// A photo or voice note sent through a Blossom server: what is uploaded, the
// marker that leaves in its place, and the row it settles. The server and the
// mesh are fakes; the marker is opened the way a recipient opens it.

let mockUploaded: Uint8Array | null = null;
let mockUploadURL: string | null = "https://blossom.example.com/blob";
const mockSendDm = jest.fn((..._args: unknown[]) => "sent-nostr");
const mockSendGroup = jest.fn((..._args: unknown[]) => ({
  sealed: true,
  meshLinks: 0,
  relayMembers: 1,
}));

jest.mock("../blossom-upload", () => ({
  uploadBlossomBlob: (blob: Uint8Array) => {
    mockUploaded = blob;
    return Promise.resolve(mockUploadURL);
  },
}));
jest.mock("../mesh-service", () => ({
  getMeshService: () => ({
    sendDm: mockSendDm,
    sendGroupMessage: mockSendGroup,
    sendsMediaRemotely: () => true,
  }),
}));
jest.mock("../geohash-channel-service", () => ({
  isGeoChannel: () => false,
}));

import { openRemoteMediaBlob } from "@core/crypto/remote-media-blob";
import { parseRemoteMediaDescriptor } from "@core/mesh/wire/message-interaction";
import { useChatStore } from "@store/chat-store";
import { sendRemoteMedia } from "../remote-media-send";
import { bumpWipeGeneration } from "../wipe-generation";

const DM = "dm:aabbccdd00112233";
const GROUP = "group:0011";
const PHOTO = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
const META = { name: "photo.jpg", mimeType: "image/jpeg" };

function addRow(channel: string, id: string, text = ""): void {
  useChatStore.getState().addMessage({
    id,
    channel,
    senderID: "self",
    senderNickname: "me",
    text,
    timestampMs: Date.now(),
    isMine: true,
    status: "sending",
    attachment: { type: "image", uri: "file:///cache/p.jpg" },
  });
}

function row(channel: string, id: string) {
  return useChatStore.getState().messages[channel]?.find((m) => m.id === id);
}

beforeEach(() => {
  useChatStore.getState().clearAll();
  mockUploaded = null;
  mockUploadURL = "https://blossom.example.com/blob";
  mockSendDm.mockClear();
  mockSendGroup.mockClear();
});

describe("sendRemoteMedia", () => {
  it("uploads ciphertext and sends a marker that opens to the file", async () => {
    addRow(DM, "m1", "look");

    await expect(sendRemoteMedia(DM, "m1", PHOTO, META, "look")).resolves.toBe(
      "sent",
    );

    const [peer, marker, id] = mockSendDm.mock.calls[0] as [
      string,
      string,
      string,
    ];
    expect([peer, id]).toEqual(["aabbccdd00112233", "m1"]);
    const media = parseRemoteMediaDescriptor(marker)!;
    expect(media).toMatchObject({
      url: "https://blossom.example.com/blob",
      mimeType: "image/jpeg",
      fileName: "photo.jpg",
      sizeBytes: PHOTO.length,
    });
    // What the server got is not the photo, and the marker opens it.
    expect(mockUploaded).not.toEqual(PHOTO);
    expect(openRemoteMediaBlob(mockUploaded!, media)).toEqual(PHOTO);
    // The caption follows as a DM of its own; the row keeps its own text.
    expect(mockSendDm.mock.calls[1]).toEqual(["aabbccdd00112233", "look"]);
    expect(row(DM, "m1")).toMatchObject({ text: "look", status: "sent" });
  });

  it("posts a group voice note as a sealed group message", async () => {
    addRow(GROUP, "g1");
    const voice = new Uint8Array([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70]);

    await sendRemoteMedia(
      GROUP,
      "g1",
      voice,
      { name: "voice.m4a", mimeType: "audio/mp4" },
      "",
    );

    const [groupID, marker, id] = mockSendGroup.mock.calls[0] as [
      string,
      string,
      string,
    ];
    expect([groupID, id]).toEqual(["0011", "g1"]);
    expect(parseRemoteMediaDescriptor(marker)?.kind).toBe("audio");
    expect(mockSendDm).not.toHaveBeenCalled();
  });

  it("sends nothing when no server took the file", async () => {
    addRow(DM, "m1");
    mockUploadURL = null;

    await expect(sendRemoteMedia(DM, "m1", PHOTO, META, "")).resolves.toBe(
      "failed",
    );
    expect(mockSendDm).not.toHaveBeenCalled();
    expect(row(DM, "m1")?.status).toBe("sending");
  });

  it("sends nothing for a row deleted, or a phone wiped, during the upload", async () => {
    await expect(sendRemoteMedia(DM, "gone", PHOTO, META, "")).resolves.toBe(
      "dropped",
    );
    expect(mockSendDm).not.toHaveBeenCalled();

    addRow(DM, "m1");
    const pending = sendRemoteMedia(DM, "m1", PHOTO, META, "");
    bumpWipeGeneration();
    await expect(pending).resolves.toBe("dropped");
    expect(mockSendDm).not.toHaveBeenCalled();
  });

  it("uploads only a photo or voice note a recipient would fetch", async () => {
    addRow(DM, "m1");
    await expect(
      sendRemoteMedia(
        DM,
        "m1",
        PHOTO,
        { name: "a.pdf", mimeType: "application/pdf" },
        "",
      ),
    ).resolves.toBe("failed");
    expect(mockUploaded).toBeNull();
  });
});
