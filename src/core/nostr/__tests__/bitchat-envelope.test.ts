// Round-trip tests for the "bitchat1:" Nostr DM envelope.
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { encodeRemoteMediaMarker } from "../../mesh/wire/message-interaction";
import { NoisePayloadType } from "../../mesh/wire/noise-payload";
import {
  decodeBitchatEnvelope,
  encodeBitchatAckEnvelope,
  encodeBitchatCardEnvelope,
  encodeBitchatDmEnvelope,
  encodeBitchatGroupStateEnvelope,
} from "../bitchat-envelope";
import { unwrapDm, wrapDm } from "../gift-wrap";

const SENDER = "aabbccdd00112233";
const RECIP = "1122334455667788";

describe("bitchat-envelope", () => {
  it("round-trips a private message and starts with bitchat1:", () => {
    const env = encodeBitchatDmEnvelope(SENDER, RECIP, "msg-1", "hello there")!;
    expect(env.startsWith("bitchat1:")).toBe(true);
    const dec = decodeBitchatEnvelope(env)!;
    expect(dec.type).toBe(NoisePayloadType.PRIVATE_MESSAGE);
    expect(dec.messageID).toBe("msg-1");
    expect(dec.content).toBe("hello there");
  });

  it("round-trips a delivered receipt", () => {
    const env = encodeBitchatAckEnvelope(
      SENDER,
      RECIP,
      NoisePayloadType.DELIVERED,
      "orig-99",
    );
    const dec = decodeBitchatEnvelope(env)!;
    expect(dec.type).toBe(NoisePayloadType.DELIVERED);
    expect(dec.messageID).toBe("orig-99");
    expect(dec.content).toBe("");
  });

  it("hands back the peer ID the sender names, on messages and receipts", () => {
    const msg = encodeBitchatDmEnvelope(SENDER, null, "m-2", "hi")!;
    expect(decodeBitchatEnvelope(msg)?.senderPeerID).toBe(SENDER);
    const ack = encodeBitchatAckEnvelope(
      SENDER,
      null,
      NoisePayloadType.READ_RECEIPT,
      "m-2",
    );
    expect(decodeBitchatEnvelope(ack)?.senderPeerID).toBe(SENDER);
  });

  it("returns null for content longer than 255 bytes", () => {
    expect(
      encodeBitchatDmEnvelope(SENDER, RECIP, "m", "x".repeat(256)),
    ).toBeNull();
  });

  it("carries a remote media marker past 255 bytes", () => {
    const marker = encodeRemoteMediaMarker({
      kind: "image",
      mimeType: "image/jpeg",
      sizeBytes: 1234,
      fileName: "photo.jpg",
      url: `https://blossom.example.com/${"ab".repeat(32)}`,
      key: new Uint8Array(32).fill(7),
      cipherSha256: "ab".repeat(32),
      plainSha256: "cd".repeat(32),
    });
    expect(marker.length).toBeGreaterThan(255);
    const env = encodeBitchatDmEnvelope(SENDER, RECIP, "m", marker)!;
    expect(decodeBitchatEnvelope(env)?.content).toBe(marker);
  });

  it("carries a full group's state through a gift wrap", () => {
    // More than the largest state the 64-member cap allows (group-protocol's
    // full group test holds it under this).
    const state = crypto.getRandomValues(new Uint8Array(16 * 1024));
    const env = encodeBitchatGroupStateEnvelope(
      SENDER,
      RECIP,
      NoisePayloadType.GROUP_KEY_UPDATE,
      state,
    );
    const sender = generateSecretKey();
    const recipient = generateSecretKey();
    const { event } = wrapDm(env, sender, getPublicKey(recipient));
    const dm = unwrapDm(event, recipient, Number.POSITIVE_INFINITY);
    const dec = decodeBitchatEnvelope(dm.content)!;
    expect(dec.type).toBe(NoisePayloadType.GROUP_KEY_UPDATE);
    expect([...dec.body!]).toEqual([...state]);
  });

  it("returns null for a non-envelope string", () => {
    expect(decodeBitchatEnvelope("hello raw text")).toBeNull();
  });
});

// A contact card handed over inside a location-channel DM, which is how two
// people who met under per-cell pseudonyms can choose to become durable
// contacts. The envelope is the ordinary one; only the payload type differs.
describe("the contact-card envelope", () => {
  const CARD = Uint8Array.from({ length: 138 }, (_, i) => i & 0xff);

  // It is still a bitchat1 envelope, so a bitchat client parses the packet and
  // then drops it on the unknown payload type, which is the right outcome for
  // a client with no concept of keeping someone from a geohash. What must NOT
  // happen is it being mistaken for a message, which the exact type pins.
  it("round-trips the card bytes untouched", () => {
    const wire = encodeBitchatCardEnvelope("aabbccdd00112233", null, CARD);
    const env = decodeBitchatEnvelope(wire)!;
    expect(env.type).toBe(NoisePayloadType.CONTACT_CARD);
    expect(Array.from(env.body!)).toEqual(Array.from(CARD));
  });

  // Not a message: no id, no text. So it renders no bubble and earns no
  // delivery or read receipt: a card is something you accept, not something
  // that arrives in the conversation.
  it("carries no message identity", () => {
    const env = decodeBitchatEnvelope(
      encodeBitchatCardEnvelope("aabbccdd00112233", null, CARD),
    )!;
    expect(env.messageID).toBe("");
    expect(env.content).toBe("");
  });

  // The other direction: every existing type must keep reading exactly as it
  // did, with no stray body attached. A null recipient is the geohash DM form.
  it("leaves ordinary messages and receipts alone", () => {
    const msg = decodeBitchatEnvelope(
      encodeBitchatDmEnvelope("aabbccdd00112233", null, "m-1", "hello")!,
    )!;
    expect(msg.content).toBe("hello");
    expect(msg.body).toBeUndefined();

    const ack = decodeBitchatEnvelope(
      encodeBitchatAckEnvelope(
        "aabbccdd00112233",
        null,
        NoisePayloadType.DELIVERED,
        "m-1",
      ),
    )!;
    expect(ack.messageID).toBe("m-1");
    expect(ack.body).toBeUndefined();
  });
});
