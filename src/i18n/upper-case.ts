// Upper case in the reading language, for section headings and badges.
//
// Not `textTransform: "uppercase"`: iOS applies it without a locale and
// Android with the device's, never the app's, so Turkish "Dil" comes out "DIL"
// instead of "DİL". Not `toLocaleUpperCase` either: Hermes does not document
// honoring its locale argument on both platforms. Two shipped languages differ
// from the default mapping. Turkish dotted i keeps its dot. Greek capitals drop
// the accent ("ΡΥΘΜΙΣΕΙΣ", never "ΡΥΘΜΊΣΕΙΣ"), and an accent dropped from the
// first of two vowels turns into a diaeresis on the second, so "Τσάι" stays two
// syllables as "ΤΣΑΪ".
//
// Georgian is left as written. Its capitals (Mtavruli) are not a heading style,
// and older Android fonts lack the glyphs. Scripts without case pass through
// `toUpperCase` untouched anyway.

import { LANGUAGES, type LanguageCode } from "./languages";

// Greek letters only, so a Latin "Café" in a Greek heading keeps its accent.
const GREEK = "[\\u0370-\\u03FF\\u1F00-\\u1FFF]";
const HIATUS = /([ΑΕΗΙΟΥΩ])\u0301([ΙΥ])(?!\u0308)/gu;
const GREEK_ACCENT = new RegExp(`(${GREEK}\\u0308?)\\u0301`, "gu");

function greekUpperCase(text: string): string {
  return text
    .toUpperCase()
    .normalize("NFD")
    .replace(HIATUS, "$1$2\u0308")
    .replace(GREEK_ACCENT, "$1")
    .normalize("NFC");
}

export function upperCase(text: string, language: LanguageCode): string {
  if (LANGUAGES[language].script === "georgian") return text;
  if (language === "el") return greekUpperCase(text);
  const dotted = language === "tr" ? text.replace(/i/g, "İ") : text;
  return dotted.toUpperCase();
}
