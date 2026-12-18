// A file shared through a Blossom server, fetched, opened, and handed to the
// row its marker arrived in. The server is a fake XMLHttpRequest, the cache an
// in-memory directory.

import { REMOTE_MEDIA_BLOB_OVERHEAD } from "@core/crypto/remote-media-blob";
import { bytesToBase64Url } from "@core/encoding/base64";
import {
  parseRemoteMediaDescriptor,
  type RemoteMediaDescriptor,
} from "@core/mesh/wire/message-interaction";
import { gcm } from "@noble/ciphers/aes.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { useChatStore } from "@store/chat-store";
import { useSettingsStore } from "@store/settings-store";
import { Platform } from "react-native";
import {
  cancelRemoteMediaDownloads,
  loadRemoteMedia,
  remoteMediaStatus,
} from "../remote-media-fetch";
import { bumpWipeGeneration } from "../wipe-generation";

jest.mock("../media-retention", () => ({ sweepMediaIfDue: jest.fn() }));

interface Served {
  bytes: Uint8Array;
  // Reported as the transfer runs, before it completes.
  progress?: { loaded: number; total: number };
}
declare global {
  var __rmDisk: Map<string, Uint8Array>;
}
globalThis.__rmDisk = new Map();
const served = new Map<string, Served>();
let requests: string[] = [];
// A request waits here, when set, until the test lets it finish.
let gate: Promise<void> | null = null;

class FakeXHR {
  responseType = "";
  timeout = 0;
  status = 0;
  response: unknown = null;
  onprogress: ((p: { loaded: number; total: number }) => void) | null = null;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  ontimeout: (() => void) | null = null;
  onabort: (() => void) | null = null;
  private url = "";
  private done = false;
  open(_method: string, url: string): void {
    this.url = url;
  }
  abort(): void {
    if (this.done) return;
    this.done = true;
    this.onabort?.();
  }
  send(): void {
    requests.push(this.url);
    void (async () => {
      if (gate !== null) await gate;
      if (this.done) return;
      const reply = served.get(this.url);
      if (reply === undefined) {
        this.done = true;
        this.onerror?.();
        return;
      }
      if (reply.progress !== undefined) this.onprogress?.(reply.progress);
      if (this.done) return;
      this.done = true;
      this.status = 200;
      this.response = reply.bytes.slice().buffer;
      this.onload?.();
    })();
  }
}
globalThis.XMLHttpRequest = FakeXHR as unknown as typeof XMLHttpRequest;

jest.mock("expo-file-system", () => {
  class File {
    readonly name: string;
    // `new File(dir, name)`, or `new File(uri)` as the cleanup builds one.
    constructor(dirOrUri: unknown, name?: string) {
      this.name = name ?? String(dirOrUri).replace("file:///cache/", "");
    }
    get uri(): string {
      return `file:///cache/${this.name}`;
    }
    get exists(): boolean {
      return globalThis.__rmDisk.has(this.name);
    }
    get size(): number {
      return globalThis.__rmDisk.get(this.name)?.length ?? 0;
    }
    get lastModified(): number | null {
      return null;
    }
    get creationTime(): number | null {
      return null;
    }
    create(): void {
      globalThis.__rmDisk.set(this.name, new Uint8Array(0));
    }
    writeSync(bytes: Uint8Array): void {
      globalThis.__rmDisk.set(this.name, bytes);
    }
    delete(): void {
      if (!globalThis.__rmDisk.delete(this.name)) throw new Error("ENOENT");
    }
  }
  class Directory {
    get exists(): boolean {
      return true;
    }
    list(): File[] {
      return [...globalThis.__rmDisk.keys()].map((n) => new File(null, n));
    }
  }
  return { File, Directory, Paths: { cache: { uri: "file:///cache/" } } };
});

const CHANNEL = "dm:aabbccdd00112233";
const URL = "https://blossom.example.com/blob";
// A JPEG's magic, then filler.
const PHOTO = new Uint8Array([
  0xff,
  0xd8,
  0xff,
  0xe0,
  ...new Array(60).fill(1),
]);

function share(
  plaintext: Uint8Array,
  overrides: Record<string, unknown> = {},
): { marker: string; media: RemoteMediaDescriptor; blob: Uint8Array } {
  const key = new Uint8Array(32).fill(3);
  const nonce = new Uint8Array(12).fill(5);
  const blob = new Uint8Array([
    ...nonce,
    ...gcm(key, nonce).encrypt(plaintext),
  ]);
  const json = {
    h: bytesToHex(sha256(blob)),
    k: bytesToBase64Url(key),
    m: "image/jpeg",
    n: "photo.jpg",
    p: bytesToHex(sha256(plaintext)),
    s: plaintext.length,
    u: URL,
    v: 1,
    ...overrides,
  };
  const marker = `[bitchat-media:v1:${bytesToBase64Url(new TextEncoder().encode(JSON.stringify(json)))}]`;
  const media = parseRemoteMediaDescriptor(marker);
  if (media === null) throw new Error("marker did not parse");
  return { marker, media, blob };
}

function addRow(id: string, text: string): void {
  useChatStore.getState().addChannel(CHANNEL);
  useChatStore.getState().addMessage({
    id,
    channel: CHANNEL,
    senderID: "aabbccdd00112233",
    senderNickname: "bob",
    text,
    timestampMs: Date.now(),
    isMine: false,
  });
}

function row(id: string) {
  return useChatStore.getState().messages[CHANNEL]?.find((m) => m.id === id);
}

function cachedNames(): string[] {
  return [...globalThis.__rmDisk.keys()];
}

beforeEach(() => {
  globalThis.__rmDisk.clear();
  served.clear();
  requests = [];
  gate = null;
  cancelRemoteMediaDownloads();
  useChatStore.getState().clearAll();
  useSettingsStore.setState({ internetEnabled: true, torEnabled: false });
  jest.replaceProperty(Platform, "OS", "android");
});

describe("loadRemoteMedia", () => {
  it("fetches, opens and attaches the file to its row", async () => {
    const { marker, media, blob } = share(PHOTO);
    served.set(URL, { bytes: blob });
    addRow("m1", marker);

    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("loaded");

    const attachment = row("m1")?.attachment;
    expect(attachment).toMatchObject({
      type: "image",
      mimeType: "image/jpeg",
      sizeBytes: PHOTO.length,
    });
    // The plaintext under the private received prefix, and nothing else.
    const names = cachedNames();
    expect(names).toHaveLength(1);
    expect(names[0]).toMatch(/^airhop_in_dm_\d+_photo\.jpg$/);
    expect(globalThis.__rmDisk.get(names[0])).toEqual(PHOTO);
    expect(remoteMediaStatus(CHANNEL, "m1")).toBeNull();
  });

  it("refuses bytes the marker does not describe, and keeps nothing", async () => {
    const { marker, media, blob } = share(PHOTO);
    const tampered = blob.slice();
    tampered[tampered.length - 1] ^= 1;
    served.set(URL, { bytes: tampered });
    addRow("m1", marker);

    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("failed");
    expect(row("m1")?.attachment).toBeUndefined();
    expect(cachedNames()).toEqual([]);
    expect(remoteMediaStatus(CHANNEL, "m1")).toBe("failed");
  });

  it("refuses a photo whose bytes are not the type it claims", async () => {
    const { marker, media, blob } = share(new Uint8Array(64).fill(1));
    served.set(URL, { bytes: blob });
    addRow("m1", marker);

    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("failed");
    expect(cachedNames()).toEqual([]);
  });

  it("cuts off a transfer larger than the blob the marker sizes", async () => {
    const { marker, media, blob } = share(PHOTO);
    const limit = PHOTO.length + REMOTE_MEDIA_BLOB_OVERHEAD;
    served.set(URL, {
      bytes: blob,
      progress: { loaded: limit + 1, total: -1 },
    });
    addRow("m1", marker);

    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("failed");
    expect(cachedNames()).toEqual([]);
  });

  it("never fetches a kind bitchat does not render", async () => {
    const { marker, media } = share(PHOTO, { m: "application/pdf" });
    addRow("m1", marker);

    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("failed");
    expect(requests).toEqual([]);
  });

  it("stays off the network with the internet off, and on iOS under Tor", async () => {
    const { marker, media } = share(PHOTO);
    addRow("m1", marker);

    useSettingsStore.setState({ internetEnabled: false });
    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe(
      "internet-off",
    );
    expect(remoteMediaStatus(CHANNEL, "m1")).toBe("internet-off");

    useSettingsStore.setState({ internetEnabled: true, torEnabled: true });
    jest.replaceProperty(Platform, "OS", "ios");
    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("tor");
    expect(requests).toEqual([]);
  });

  it("goes through Tor on Android rather than refusing", async () => {
    const { marker, media, blob } = share(PHOTO);
    served.set(URL, { bytes: blob });
    addRow("m1", marker);
    useSettingsStore.setState({ torEnabled: true });

    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("loaded");
  });

  // Asked for outside Tor, its name would go to the system resolver.
  it("reaches an onion server only through Tor on Android", async () => {
    const ONION = "https://blossomexampleonionaddress.onion/blob";
    const { marker, media, blob } = share(PHOTO, { u: ONION });
    served.set(ONION, { bytes: blob });
    addRow("m1", marker);

    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("failed");
    expect(requests).toEqual([]);

    useSettingsStore.setState({ torEnabled: true });
    await expect(loadRemoteMedia(CHANNEL, "m1", media)).resolves.toBe("loaded");
  });

  it("joins a load already running for the row", async () => {
    const { marker, media, blob } = share(PHOTO);
    served.set(URL, { bytes: blob });
    addRow("m1", marker);

    const first = loadRemoteMedia(CHANNEL, "m1", media);
    expect(remoteMediaStatus(CHANNEL, "m1")).toBe("loading");
    const second = loadRemoteMedia(CHANNEL, "m1", media);
    expect(second).toBe(first);
    await first;
    expect(requests).toHaveLength(1);
  });

  it("drops the file when its row went while it downloaded", async () => {
    const { marker, media, blob } = share(PHOTO);
    served.set(URL, { bytes: blob });
    addRow("m1", marker);
    let open = (): void => undefined;
    gate = new Promise((resolve) => {
      open = resolve;
    });

    const load = loadRemoteMedia(CHANNEL, "m1", media);
    useChatStore.getState().removeMessage(CHANNEL, "m1");
    open();
    await load;
    expect(cachedNames()).toEqual([]);
  });

  it("writes nothing once a panic wipe has run", async () => {
    const { marker, media, blob } = share(PHOTO);
    served.set(URL, { bytes: blob });
    addRow("m1", marker);
    let open = (): void => undefined;
    gate = new Promise((resolve) => {
      open = resolve;
    });

    const load = loadRemoteMedia(CHANNEL, "m1", media);
    bumpWipeGeneration();
    cancelRemoteMediaDownloads();
    open();
    await expect(load).resolves.toBe("failed");
    expect(cachedNames()).toEqual([]);
    expect(remoteMediaStatus(CHANNEL, "m1")).toBeNull();
  });
});
