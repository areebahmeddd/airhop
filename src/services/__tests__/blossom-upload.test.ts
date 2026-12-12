// BUD-02 uploads against a fake fetch: the request bitchat-ios makes, the
// checks on the reply, and moving on from a server that fails.

import { useSettingsStore } from "@store/settings-store";

import { cancelBlossomUploads, uploadBlossomBlob } from "../blossom-upload";

const HASH = "ab".repeat(32);
const BLOB = new Uint8Array([1, 2, 3]);

type Reply = { status: number; body: unknown } | "throw" | "hang";

let replies: Map<string, Reply>;
let requests: { url: string; init: RequestInit }[];

function server(url: string): string {
  return new URL(url).origin;
}

// Each test starts past every cooldown the one before it set.
let clock = Date.now();

beforeEach(() => {
  clock += 10 * 60_000;
  jest.useFakeTimers({ now: clock });
  replies = new Map();
  requests = [];
  globalThis.fetch = jest.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    requests.push({ url, init: init ?? {} });
    const reply = replies.get(server(url)) ?? { status: 500, body: {} };
    if (reply === "throw") return Promise.reject(new Error("offline"));
    if (reply === "hang") {
      return new Promise<Response>((_, reject) => {
        init?.signal?.addEventListener("abort", () =>
          reject(new Error("aborted")),
        );
      });
    }
    return Promise.resolve({
      ok: reply.status >= 200 && reply.status < 300,
      status: reply.status,
      text: () => Promise.resolve(JSON.stringify(reply.body)),
    } as Response);
  });
});

afterEach(() => {
  jest.useRealTimers();
});

const ok = (url: string, sha256: unknown = HASH): Reply => ({
  status: 200,
  body: { url, sha256 },
});

describe("uploadBlossomBlob", () => {
  it("PUTs the blob to /upload with a Nostr authorization", async () => {
    replies.set("https://nostr.download", ok("https://nostr.download/x"));

    await expect(uploadBlossomBlob(BLOB, HASH)).resolves.toBe(
      "https://nostr.download/x",
    );
    expect(requests).toHaveLength(1);
    const { url, init } = requests[0];
    expect(url).toBe("https://nostr.download/upload");
    expect(init.method).toBe("PUT");
    expect(init.body).toBe(BLOB);
    const headers = init.headers as Record<string, string>;
    expect(headers["Content-Type"]).toBe("application/octet-stream");
    expect(headers.Authorization).toMatch(/^Nostr [A-Za-z0-9+/=]+$/);
  });

  it("moves to the next server when one fails, and passes it over after", async () => {
    replies.set("https://nostr.download", "throw");
    replies.set("https://blossom.ditto.pub", ok("https://blossom.ditto.pub/x"));

    await expect(uploadBlossomBlob(BLOB, HASH)).resolves.toBe(
      "https://blossom.ditto.pub/x",
    );
    requests = [];
    await uploadBlossomBlob(BLOB, HASH);
    expect(requests.map((r) => server(r.url))).toEqual([
      "https://blossom.ditto.pub",
    ]);
  });

  it("refuses a reply with the wrong digest or a URL the recipient would refuse", async () => {
    replies.set("https://nostr.download", ok("https://nostr.download/x", "00"));
    replies.set("https://blossom.ditto.pub", ok("https://10.0.0.1/x"));
    replies.set("https://blossom.yakihonne.com", ok("http://cdn.example/x"));
    replies.set("https://blossom.data.haus", {
      status: 413,
      body: {},
    });

    await expect(uploadBlossomBlob(BLOB, HASH)).resolves.toBeNull();
    expect(requests).toHaveLength(4);
  });

  it("accepts a reply that leaves the digest out", async () => {
    replies.set("https://nostr.download", {
      status: 201,
      body: { url: "https://cdn.example.com/x" },
    });
    await expect(uploadBlossomBlob(BLOB, HASH)).resolves.toBe(
      "https://cdn.example.com/x",
    );
  });

  it("tries no further server once the internet is switched off", async () => {
    globalThis.fetch = jest.fn((input: RequestInfo | URL) => {
      requests.push({ url: String(input), init: {} });
      useSettingsStore.setState({ internetEnabled: false });
      return Promise.reject(new Error("offline"));
    });

    await expect(uploadBlossomBlob(BLOB, HASH)).resolves.toBeNull();
    expect(requests).toHaveLength(1);
    useSettingsStore.setState({ internetEnabled: true });
  });

  it("stops outright when the panic wipe cancels it", async () => {
    replies.set("https://nostr.download", "hang");
    const upload = uploadBlossomBlob(BLOB, HASH);
    await Promise.resolve();
    cancelBlossomUploads();
    await expect(upload).resolves.toBeNull();
    expect(requests).toHaveLength(1);
  });
});
