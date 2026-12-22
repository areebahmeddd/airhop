// What a device transfer carries: the old phone's snapshot, what it leaves
// behind, and the new phone installing it in an order a crash cannot leave half
// set up, refusing an identity or a section it was not promised. The session
// around it is move-session.test.ts.
import { generateIdentity, saveIdentity } from "@core/crypto/identity";
import { KEYCHAIN_ITEMS, readSecret, writeSecret } from "@core/crypto/keychain";
import { getStorage } from "@store/mmkv";
import { useSettingsStore } from "@store/settings-store";
import * as SecureStore from "expo-secure-store";
import { readMoveMarker } from "../move-marker";
import {
  applyMove,
  isKnownSection,
  MoveApplyError,
  snapshotForMove,
} from "../move-snapshot";
import { MMKV_STORE_IDS } from "../panic-wipe";
import { bumpWipeGeneration } from "../wipe-generation";
import { condemnIdentity, isIdentityCondemned } from "../wipe-marker";

// The same three the panic wipe test replaces: each reaches a native runtime
// at import, and none of them is what a move does.
jest.mock("../attachment-cache", () => ({
  wipeCacheDirectory: jest.fn().mockResolvedValue(undefined),
}));
jest.mock("../notification-service", () => ({
  dismissAllNotifications: jest.fn().mockResolvedValue(undefined),
}));
jest.mock("../notification-pipeline", () => ({
  stopNotificationPipeline: jest.fn(),
}));

// The same instance keychain.ts imports: the module mapper points both here.
const secureStore = SecureStore as unknown as { __reset: () => void };

const dec = new TextDecoder();

// Each store's own persist version, as its real writes carry it: a mismatched
// one is refused on rehydrate.
function persisted(state: Record<string, unknown>, version = 0): string {
  return JSON.stringify({ state, version });
}

function stateOf(id: string, key: string): Record<string, unknown> {
  const raw = getStorage(id).getString(key);
  return (JSON.parse(raw ?? "{}") as { state: Record<string, unknown> }).state;
}

// Everything a new phone starts without.
function freshPhone(): void {
  for (const id of MMKV_STORE_IDS) getStorage(id).clearAll();
  secureStore.__reset();
}

async function oldPhone() {
  freshPhone();
  const identity = await generateIdentity();
  await saveIdentity(identity);
  await writeSecret(KEYCHAIN_ITEMS.walletRecoveryPhrase, "twelve words here");
  await writeSecret(KEYCHAIN_ITEMS.walletP2pkKey, "ab".repeat(32));
  await writeSecret(KEYCHAIN_ITEMS.localPrekeys, "b25lLXRpbWUga2V5cw==");
  await writeSecret(KEYCHAIN_ITEMS.walletEncryptionKey, "cd".repeat(32));
  getStorage("contacts-store").set(
    "contacts-store",
    persisted({ contacts: { "0011223344556677": { nickname: "sam" } } }),
  );
  getStorage("chat-store").set(
    "airhop-chat",
    persisted({
      channels: ["dm:0011223344556677", "#treehouse"],
      unreadCounts: { "dm:0011223344556677": 1 },
      lastThread: "dm:0011223344556677",
      channelKeys: { "#treehouse": "a2V5" },
    }),
  );
  getStorage("chat-store").set(
    "messages:dm:0011223344556677",
    JSON.stringify([{ id: "m1" }]),
  );
  getStorage("outbox-store").set(
    "outbox-store",
    persisted({ entries: [{ id: "m2" }] }),
  );
  getStorage("settings-store").set(
    "settings-store",
    persisted(
      {
        theme: "dark",
        stayInvisible: true,
        permissionPrimerSeen: true,
        autoStartOnBoot: true,
        backgroundMeshEnabled: false,
      },
      1,
    ),
  );
  getStorage("prekey-store").set("local", '{"prekeys":["secret"]}');
  getStorage("activity-store").set("activity", persisted({ entries: [] }));
  return identity;
}

function asMap(sections: { name: string; data: Uint8Array }[]) {
  return new Map(sections.map((s) => [s.name, s.data]));
}

describe("transfer snapshot", () => {
  it("carries the identity and the stores that move, and nothing else", async () => {
    await oldPhone();
    const names = (await snapshotForMove(true)).map((s) => s.name);
    expect(names).toContain("secret:identity");
    expect(names).toContain("secret:walletRecoveryPhrase");
    expect(names).toContain("secret:walletP2pkKey");
    expect(names).toContain("mmkv:contacts-store");
    expect(names).toContain("mmkv:outbox-store");
    // One-time prekey privates never leave the phone that made them.
    expect(names).not.toContain("mmkv:prekey-store");
    expect(names).not.toContain("secret:localPrekeys");
    expect(names).not.toContain("mmkv:activity-store");
    expect(names).not.toContain("secret:walletEncryptionKey");
    expect(names[names.length - 1]).toBe("secret:identity");
  });

  it("leaves messages behind but keeps rooms when history stays", async () => {
    await oldPhone();
    const sections = asMap(await snapshotForMove(false));
    expect(sections.has("mmkv:outbox-store")).toBe(false);
    const chat = JSON.parse(
      dec.decode(sections.get("mmkv:chat-store")),
    ) as Record<string, string>;
    const state = (
      JSON.parse(chat["airhop-chat"]) as {
        state: Record<string, unknown>;
      }
    ).state;
    expect(Object.keys(chat)).toEqual(["airhop-chat"]);
    expect(state.unreadCounts).toEqual({});
    expect(state.lastThread).toBe("");
    expect(state.channelKeys).toEqual({ "#treehouse": "a2V5" });
  });

  it("carries each thread as it is stored when history moves", async () => {
    await oldPhone();
    const chat = JSON.parse(
      dec.decode(asMap(await snapshotForMove(true)).get("mmkv:chat-store")),
    ) as Record<string, string>;
    expect(chat["messages:dm:0011223344556677"]).toBe('[{"id":"m1"}]');
  });

  it("strips the settings that describe the old phone", async () => {
    await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    const settings = JSON.parse(
      dec.decode(sections.get("mmkv:settings-store")),
    ) as Record<string, string>;
    const state = (
      JSON.parse(settings["settings-store"]) as {
        state: Record<string, unknown>;
      }
    ).state;
    expect(state.theme).toBe("dark");
    // The identity is what was hidden, so it arrives hidden.
    expect(state.stayInvisible).toBe(true);
    expect(state).not.toHaveProperty("permissionPrimerSeen");
    expect(state).not.toHaveProperty("autoStartOnBoot");
    // An iPhone has no row to undo an Android phone's choice.
    expect(state).not.toHaveProperty("backgroundMeshEnabled");
  });
});

describe("transfer apply", () => {
  it("installs everything on a fresh phone and commits last", async () => {
    const identity = await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    freshPhone();

    const peerID = await applyMove(sections, identity.noiseStaticPubKey);

    expect(peerID).toBe(identity.peerID);
    expect(readMoveMarker()).toBe("committed");
    expect(await readSecret(KEYCHAIN_ITEMS.walletRecoveryPhrase)).toBe(
      "twelve words here",
    );
    expect(stateOf("contacts-store", "contacts-store")).toHaveProperty(
      "contacts",
    );
    expect(getStorage("prekey-store").getString("local")).toBeUndefined();
  });

  it("writes this phone's own device settings back beside what arrived", async () => {
    const identity = await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    freshPhone();
    useSettingsStore.setState({ backgroundMeshEnabled: false });

    await applyMove(sections, identity.noiseStaticPubKey);
    await new Promise((resolve) => setTimeout(resolve, 0));

    // On disk, so a relaunch before the next settings write keeps them.
    const settings = stateOf("settings-store", "settings-store");
    expect(settings.theme).toBe("dark");
    expect(settings.backgroundMeshEnabled).toBe(false);
  });

  it("clears a condemned identity's flag once the moved one is written over it", async () => {
    const identity = await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    freshPhone();
    // An earlier wipe on this phone could not delete its identity.
    condemnIdentity();

    await applyMove(sections, identity.noiseStaticPubKey);

    // Otherwise the next launch would delete the identity that just arrived.
    expect(isIdentityCondemned()).toBe(false);
  });

  it("leaves no identity behind when a wipe begins during its write", async () => {
    const identity = await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    freshPhone();
    // Already a mock, which freshPhone puts back to its defaults.
    const setItem = jest.mocked(SecureStore.setItemAsync);
    const write = setItem.getMockImplementation();
    setItem.mockImplementation(async (key, value) => {
      // The wipe's delete has already run by the time this lands.
      if (key === KEYCHAIN_ITEMS.identity) bumpWipeGeneration();
      await write?.(key, value);
    });

    await expect(
      applyMove(sections, identity.noiseStaticPubKey),
    ).rejects.toBeInstanceOf(MoveApplyError);
    expect(await readSecret(KEYCHAIN_ITEMS.identity)).toBeNull();
    expect(readMoveMarker()).not.toBe("committed");
  });

  it("never writes the identity once a wipe has begun", async () => {
    const identity = await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    freshPhone();
    // The prekey deletes, the last step before the identity's write.
    const deleteItem = jest.mocked(SecureStore.deleteItemAsync);
    const remove = deleteItem.getMockImplementation();
    deleteItem.mockImplementation(async (key) => {
      bumpWipeGeneration();
      await remove?.(key);
    });
    const setItem = jest.mocked(SecureStore.setItemAsync);
    setItem.mockClear();

    await expect(
      applyMove(sections, identity.noiseStaticPubKey),
    ).rejects.toBeInstanceOf(MoveApplyError);
    expect(setItem.mock.calls.map(([key]) => key)).not.toContain(
      KEYCHAIN_ITEMS.identity,
    );
  });

  it("commits nothing when a wipe begins while the identity is read back", async () => {
    const identity = await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    freshPhone();
    const getItem = jest.mocked(SecureStore.getItemAsync);
    const read = getItem.getMockImplementation();
    getItem.mockImplementation(async (key) => {
      if (key === KEYCHAIN_ITEMS.identity) bumpWipeGeneration();
      return (await read?.(key)) ?? null;
    });

    await expect(
      applyMove(sections, identity.noiseStaticPubKey),
    ).rejects.toBeInstanceOf(MoveApplyError);
    expect(readMoveMarker()).not.toBe("committed");
  });

  it("refuses an identity that is not the one the handshake proved", async () => {
    await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    freshPhone();
    const stranger = await generateIdentity();

    await expect(
      applyMove(sections, stranger.noiseStaticPubKey),
    ).rejects.toBeInstanceOf(MoveApplyError);
    // Refused before the first write, so there is nothing to wipe.
    expect(readMoveMarker()).toBeNull();
    expect(await readSecret(KEYCHAIN_ITEMS.identity)).toBeNull();
    expect(
      getStorage("contacts-store").getString("contacts-store"),
    ).toBeUndefined();
  });

  it("refuses a section it would not know where to put", async () => {
    const identity = await oldPhone();
    const sections = asMap(await snapshotForMove(true));
    sections.set("mmkv:prekey-store", new TextEncoder().encode("{}"));
    freshPhone();
    await expect(
      applyMove(sections, identity.noiseStaticPubKey),
    ).rejects.toBeInstanceOf(MoveApplyError);
  });

  it("knows exactly which sections a move may carry", () => {
    expect(isKnownSection("secret:identity")).toBe(true);
    expect(isKnownSection("wallet")).toBe(true);
    expect(isKnownSection("mmkv:group-store")).toBe(true);
    expect(isKnownSection("secret:walletEncryptionKey")).toBe(false);
    expect(isKnownSection("secret:localPrekeys")).toBe(false);
    expect(isKnownSection("mmkv:courier-store")).toBe(false);
    expect(isKnownSection("mmkv:move-marker")).toBe(false);
    expect(isKnownSection("mmkv:constructor")).toBe(false);
  });
});
