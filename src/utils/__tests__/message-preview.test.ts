// A chat row must never render blank.
//
// The list shows `messagePreviewText` under every conversation. An attachment
// sent with no caption has an empty `text`, so without a fallback the row is an
// empty line and the conversation looks like nothing happened. Every branch
// below is a shape that reaches the list in normal use.
import { getEncodedToken, type Token } from "@cashu/cashu-ts";
import { bytesToBase64Url } from "@core/encoding/base64";
import {
  encodeReaction,
  encodeReply,
} from "@core/mesh/wire/message-interaction";
import { toProofLike } from "@core/payments/cashu";
import { stripIsolates, t } from "@i18n";
import type { ChatAttachment, ChatMessage } from "@store/chat-store";
import { messagePreviewEntry, messagePreviewText } from "../message-preview";

function message(over: Partial<ChatMessage> = {}): ChatMessage {
  return {
    id: "m1",
    channel: "#bluetooth",
    senderID: "0123456789abcdef",
    senderNickname: "swift-falcon-0123",
    text: "",
    timestampMs: 1_700_000_000_000,
    isMine: false,
    ...over,
  };
}

const attachment = (over: Partial<ChatAttachment> = {}): ChatAttachment => ({
  type: "image",
  uri: "file:///tmp/a.jpg",
  ...over,
});

describe("messagePreviewText", () => {
  it("prefers the text when there is any", () => {
    expect(messagePreviewText(message({ text: "hello" }))).toBe("hello");
  });

  it("strips inline formatting, since a preview line is not the thread", () => {
    expect(messagePreviewText(message({ text: "say *bold* now" }))).toBe(
      "say bold now",
    );
  });

  it("prefers the caption over the attachment kind", () => {
    expect(
      messagePreviewText(
        message({ text: "on the roof", attachment: attachment() }),
      ),
    ).toBe("on the roof");
  });

  // The reason this module exists: no caption must not mean no row.
  it.each([
    ["voice", "transfer.kind.voice_preview"],
    ["image", "transfer.kind.photo_preview"],
    ["video", "transfer.kind.video_preview"],
  ] as const)("names a captionless %s attachment", (type, key) => {
    const preview = messagePreviewText(
      message({ attachment: attachment({ type }) }),
    );
    expect(preview).toBe(t(key));
    expect(preview).not.toBe("");
  });

  // A document is the one kind that carries a human-chosen name worth showing.
  it("shows a document's own filename", () => {
    expect(
      messagePreviewText(
        message({
          attachment: attachment({ type: "document", name: "budget.pdf" }),
        }),
      ),
    ).toBe("budget.pdf");
  });

  it("falls back to the generic label for a nameless document", () => {
    expect(
      messagePreviewText(
        message({ attachment: attachment({ type: "document" }) }),
      ),
    ).toBe(t("transfer.kind.document_preview"));
  });

  // Nothing to show is the only case allowed to be empty, and it cannot happen
  // for a message that carries either half.
  it("returns empty only when there is neither text nor attachment", () => {
    expect(messagePreviewText(message())).toBe("");
  });

  // A token is money to whoever reads it, so no preview may show one.
  describe("an ecash token", () => {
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

    it("previews a message that is only a token as its amount", () => {
      const preview = messagePreviewText(message({ text: token }));
      expect(preview).toBe(
        t("notif.preview.ecash", { amount: "21", unit: "sat" }),
      );
      expect(preview).not.toContain("cashu");
    });

    it("logs the bell entry by key, so it re-reads after a switch", () => {
      const entry = messagePreviewEntry(message({ text: token }));
      expect(entry.previewKey).toBe("notif.preview.ecash");
      expect(entry.previewVars).toEqual({ amount: "21", unit: "sat" });
      expect(entry.preview).not.toContain("cashu");
    });

    it("names a token inside a sentence rather than showing it", () => {
      const text = `for lunch ${token}`;
      const preview = messagePreviewText(message({ text }));
      expect(preview).toBe(t("chat.preview.ecash"));
      expect(preview).not.toContain("cashu");
    });
  });

  // bitchat's in-text conventions, which never show their raw form.
  describe("reactions, replies and shared media", () => {
    it("reads a reaction as one", () => {
      const entry = messagePreviewEntry(
        message({ text: encodeReaction("👍", "0123456789abcdef") }),
      );
      expect(entry.previewKey).toBe("chat.preview.reaction");
      expect(entry.previewVars).toEqual({ emoji: "👍" });
      // Stored without isolates, as the bell stores everything.
      expect(entry.preview).toBe(
        stripIsolates(t("chat.preview.reaction", { emoji: "👍" })),
      );
    });

    it("previews a reply as its body", () => {
      const text = encodeReply("alice", "where are you", "by the *gate*");
      expect(messagePreviewText(message({ text }))).toBe("by the gate");
    });

    it("names a Blossom file by its kind and never shows the marker", () => {
      const b64 = (value: Uint8Array | string): string =>
        bytesToBase64Url(
          typeof value === "string" ? new TextEncoder().encode(value) : value,
        );
      const descriptor = {
        v: 1,
        u: "https://blossom.example.com/abc",
        k: b64(new Uint8Array(32).fill(7)),
        h: "a".repeat(64),
        p: "b".repeat(64),
        m: "audio/mp4",
        n: "note.m4a",
        s: 1000,
      };
      const text = `[bitchat-media:v1:${b64(JSON.stringify(descriptor))}]`;
      expect(messagePreviewText(message({ text }))).toBe(
        t("transfer.kind.voice_preview"),
      );
    });

    it("lets an attachment name itself under a blank caption", () => {
      expect(
        messagePreviewText(message({ text: "  ", attachment: attachment() })),
      ).toBe(t("transfer.kind.photo_preview"));
    });
  });
});
