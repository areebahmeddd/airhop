// The search index is hand-written, so this is what stops it drifting from the
// screens it describes. A renamed row or a mistargeted entry both fail silently
// at runtime, so both are checked here by reading the screens' source.

import { t, translatorFor } from "@i18n";
import {
  searchSettings,
  SETTINGS_INDEX,
  type SettingsEntry,
} from "../settings-index";

// Declared rather than pulled in via @types/node, as conformance.test.ts does:
// the app ships with no Node type dependency, and one readFileSync in a test is
// not a reason to add one.
declare const __dirname: string;
declare function require(id: string): unknown;

interface NodeFs {
  readFileSync(path: string, encoding: string): string;
}
interface NodePath {
  join(...parts: string[]): string;
}
const fs = require("fs") as NodeFs;
const path = require("path") as NodePath;

const SETTINGS_DIR = path.join(__dirname, "..");

// Where each destination's rows are rendered. The hub's own rows are split
// across it and the connectivity group and Appearance sheet it embeds.
const SOURCE_FILES: Record<string, string[]> = {
  root: [
    "profile-screen.tsx",
    "connectivity-group.tsx",
    "appearance-sheet.tsx",
  ],
  general: ["sections/general-screen.tsx"],
  security: ["sections/security-screen.tsx"],
  network: ["sections/network-screen.tsx"],
  tor: ["sections/tor-screen.tsx"],
  permissions: ["sections/permissions-screen.tsx"],
  storage: ["sections/storage-screen.tsx"],
  diagnostics: ["sections/diagnostics-screen.tsx"],
  help: ["sections/help-screen.tsx"],
  support: ["sections/support-screen.tsx"],
  about: ["sections/about-screen.tsx"],
  version: ["sections/version-screen.tsx"],
  licenses: ["sections/licenses-screen.tsx"],
  // Terms and Privacy are the same component twice, told apart by a prop.
  terms: ["sections/legal-doc-screen.tsx"],
  privacy: ["sections/legal-doc-screen.tsx"],
};

function sourceOf(view: string): string {
  const files = SOURCE_FILES[view];
  if (files === undefined) throw new Error(`no source mapped for view ${view}`);
  return files
    .map((f) => fs.readFileSync(path.join(SETTINGS_DIR, f), "utf8"))
    .join("\n");
}

// A screen or sheet entry's own row is drawn by whatever navigates to it: Terms
// under Help, Version under About, the sheets on the hub.
const SECTION_VIEW: Record<string, string> = {
  "nav.tab.profile": "root",
  "settings.section.appearance": "root",
  "settings.section.help": "help",
  "settings.section.about": "about",
  "settings.conn.tor": "tor",
};

const ENTRIES: readonly SettingsEntry[] = SETTINGS_INDEX;

describe("settings index", () => {
  it("gives every entry a unique key", () => {
    const keys = ENTRIES.map((e) => e.key);
    expect(keys).toEqual([...new Set(keys)]);
  });

  it("points every row entry at a row that carries its id", () => {
    const missing: string[] = [];
    for (const entry of ENTRIES) {
      if (entry.target.kind !== "row") continue;
      if (!sourceOf(entry.target.view).includes(`"${entry.target.id}"`)) {
        missing.push(`${entry.key} -> ${entry.target.view}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("names a label the destination still renders", () => {
    const missing: string[] = [];
    for (const entry of ENTRIES) {
      // A row's label is on the screen it points at; everything else is
      // labeled by the screen its section names.
      const view =
        entry.target.kind === "row"
          ? entry.target.view
          : SECTION_VIEW[entry.sectionKey];
      if (view === undefined) {
        throw new Error(`no section source mapped for ${entry.sectionKey}`);
      }
      const source = sourceOf(view);
      if (!source.includes(`"${entry.labelKey}"`)) {
        missing.push(`${entry.key}: ${entry.labelKey}`);
      }
    }
    expect(missing).toEqual([]);
  });
});

describe("searchSettings", () => {
  const labels = (q: string): string[] =>
    searchSettings(q, t).map((h) => t(h.entry.labelKey));

  it("ranks a name match above a section match above a description match", () => {
    // "relays" lands on all three fields: the section's own row by name, its
    // rows by section, and Bluetooth by description. Ties sort by label.
    expect(searchSettings("relays", t).map((h) => h.entry.key)).toEqual([
      "section-network",
      "bitchat",
      "relay-discovery",
      "internet",
      "lan",
      "wifi-aware",
      "perm-bluetooth",
    ]);
  });

  it("matches every word of a query, in any order", () => {
    expect(labels("storage data")[0]).toBe(t("settings.section.storage"));
    expect(labels("data storage")[0]).toBe(t("settings.section.storage"));
    expect(labels("report bug")[0]).toBe(t("settings.help.bug"));
  });

  it("finds Tor bridges by transport name", () => {
    const keys = (q: string): string[] =>
      searchSettings(q, t).map((h) => h.entry.key);
    expect(keys("snowflake")).toContain("tor-snowflake");
    expect(keys("obfs4")).toContain("tor-obfs4");
    expect(keys("webtunnel")).toContain("tor-custom");
    expect(keys("bridges")).toContain("tor-custom");
  });

  it("returns nothing for a word that lands on no entry", () => {
    expect(labels("storage zzzz")).toEqual([]);
    expect(labels("   ")).toEqual([]);
  });

  // Han and kana put no space between words, so a two-character word is
  // always found mid-word and has to count.
  it("finds a short word inside unspaced Chinese and Japanese", () => {
    const keys = (q: string, code: "zh-Hans" | "ja"): string[] =>
      searchSettings(q, translatorFor(code)).map((h) => h.entry.key);
    // "隐藏通知预览": "preview" is the last two characters.
    expect(keys("预览", "zh-Hans")).toContain("hide-previews");
    // "通知のプレビューを隠す": "hide" closes the sentence.
    expect(keys("隠す", "ja")).toContain("hide-previews");
  });
});
