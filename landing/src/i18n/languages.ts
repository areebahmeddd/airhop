export type LanguageCode =
  | "en"
  | "am"
  | "ar"
  | "as"
  | "bn"
  | "my"
  | "zh-Hans"
  | "zh-Hant"
  | "nl"
  | "fil"
  | "fr"
  | "ka"
  | "de"
  | "el"
  | "gu"
  | "ht"
  | "ha"
  | "hi"
  | "id"
  | "it"
  | "ja"
  | "kn"
  | "km"
  | "ko"
  | "ku"
  | "ckb"
  | "lo"
  | "mg"
  | "ms"
  | "ml"
  | "mr"
  | "ne"
  | "or"
  | "om"
  | "ps"
  | "fa"
  | "pl"
  | "pt-BR"
  | "pt-PT"
  | "pa"
  | "ru"
  | "si"
  | "so"
  | "es"
  | "sw"
  | "sv"
  | "ta"
  | "te"
  | "th"
  | "ti"
  | "tr"
  | "uk"
  | "ur"
  | "vi";

type ScriptClass =
  | "arabic"
  | "bengali"
  | "cyrillic"
  | "devanagari"
  | "ethiopic"
  | "georgian"
  | "greek"
  | "gujarati"
  | "gurmukhi"
  | "han"
  | "hangul"
  | "japanese"
  | "kannada"
  | "khmer"
  | "lao"
  | "latin"
  | "malayalam"
  | "myanmar"
  | "odia"
  | "sinhala"
  | "tamil"
  | "telugu"
  | "thai";

export interface LanguageSpec {
  code: LanguageCode;
  shortCode: string;
  endonym: string;
  direction: "ltr" | "rtl";
  script: ScriptClass;
  ogLocale: string;
  intlLocale: string;
  segment: string;
}

export const DEFAULT_LANGUAGE = "en" as const satisfies LanguageCode;

export const LANGUAGES: Record<LanguageCode, LanguageSpec> = {
  en: {
    code: "en",
    shortCode: "EN",
    endonym: "english",
    direction: "ltr",
    script: "latin",
    ogLocale: "en_US",
    intlLocale: "en",
    segment: "",
  },
  am: {
    code: "am",
    shortCode: "AM",
    endonym: "አማርኛ",
    direction: "ltr",
    script: "ethiopic",
    ogLocale: "am_ET",
    intlLocale: "am",
    segment: "am",
  },
  ar: {
    code: "ar",
    shortCode: "AR",
    endonym: "العربية",
    direction: "rtl",
    script: "arabic",
    ogLocale: "ar_AR",
    intlLocale: "ar-u-nu-latn",
    segment: "ar",
  },
  as: {
    code: "as",
    shortCode: "AS",
    endonym: "অসমীয়া",
    direction: "ltr",
    script: "bengali",
    ogLocale: "as_IN",
    intlLocale: "as-u-nu-latn",
    segment: "as",
  },
  bn: {
    code: "bn",
    shortCode: "BN",
    endonym: "বাংলা",
    direction: "ltr",
    script: "bengali",
    ogLocale: "bn_BD",
    intlLocale: "bn-u-nu-latn",
    segment: "bn",
  },
  my: {
    code: "my",
    shortCode: "MY",
    endonym: "မြန်မာ",
    direction: "ltr",
    script: "myanmar",
    ogLocale: "my_MM",
    intlLocale: "my-u-nu-latn",
    segment: "my",
  },
  "zh-Hans": {
    code: "zh-Hans",
    shortCode: "ZHS",
    endonym: "简体中文",
    direction: "ltr",
    script: "han",
    ogLocale: "zh_CN",
    intlLocale: "zh-Hans",
    segment: "zh-hans",
  },
  "zh-Hant": {
    code: "zh-Hant",
    shortCode: "ZHT",
    endonym: "繁體中文",
    direction: "ltr",
    script: "han",
    ogLocale: "zh_TW",
    intlLocale: "zh-Hant",
    segment: "zh-hant",
  },
  nl: {
    code: "nl",
    shortCode: "NL",
    endonym: "nederlands",
    direction: "ltr",
    script: "latin",
    ogLocale: "nl_NL",
    intlLocale: "nl",
    segment: "nl",
  },
  fil: {
    code: "fil",
    shortCode: "FIL",
    endonym: "filipino",
    direction: "ltr",
    script: "latin",
    ogLocale: "fil_PH",
    intlLocale: "fil",
    segment: "fil",
  },
  fr: {
    code: "fr",
    shortCode: "FR",
    endonym: "français",
    direction: "ltr",
    script: "latin",
    ogLocale: "fr_FR",
    intlLocale: "fr",
    segment: "fr",
  },
  ka: {
    code: "ka",
    shortCode: "KA",
    endonym: "ქართული",
    direction: "ltr",
    script: "georgian",
    ogLocale: "ka_GE",
    intlLocale: "ka",
    segment: "ka",
  },
  de: {
    code: "de",
    shortCode: "DE",
    endonym: "deutsch",
    direction: "ltr",
    script: "latin",
    ogLocale: "de_DE",
    intlLocale: "de",
    segment: "de",
  },
  el: {
    code: "el",
    shortCode: "EL",
    endonym: "ελληνικά",
    direction: "ltr",
    script: "greek",
    ogLocale: "el_GR",
    intlLocale: "el",
    segment: "el",
  },
  gu: {
    code: "gu",
    shortCode: "GU",
    endonym: "ગુજરાતી",
    direction: "ltr",
    script: "gujarati",
    ogLocale: "gu_IN",
    intlLocale: "gu",
    segment: "gu",
  },
  ht: {
    code: "ht",
    shortCode: "HT",
    endonym: "kreyòl ayisyen",
    direction: "ltr",
    script: "latin",
    ogLocale: "ht_HT",
    intlLocale: "ht",
    segment: "ht",
  },
  ha: {
    code: "ha",
    shortCode: "HA",
    endonym: "hausa",
    direction: "ltr",
    script: "latin",
    ogLocale: "ha_NG",
    intlLocale: "ha",
    segment: "ha",
  },
  hi: {
    code: "hi",
    shortCode: "HI",
    endonym: "हिन्दी",
    direction: "ltr",
    script: "devanagari",
    ogLocale: "hi_IN",
    intlLocale: "hi",
    segment: "hi",
  },
  id: {
    code: "id",
    shortCode: "ID",
    endonym: "bahasa indonesia",
    direction: "ltr",
    script: "latin",
    ogLocale: "id_ID",
    intlLocale: "id",
    segment: "id",
  },
  it: {
    code: "it",
    shortCode: "IT",
    endonym: "italiano",
    direction: "ltr",
    script: "latin",
    ogLocale: "it_IT",
    intlLocale: "it",
    segment: "it",
  },
  ja: {
    code: "ja",
    shortCode: "JA",
    endonym: "日本語",
    direction: "ltr",
    script: "japanese",
    ogLocale: "ja_JP",
    intlLocale: "ja",
    segment: "ja",
  },
  kn: {
    code: "kn",
    shortCode: "KN",
    endonym: "ಕನ್ನಡ",
    direction: "ltr",
    script: "kannada",
    ogLocale: "kn_IN",
    intlLocale: "kn",
    segment: "kn",
  },
  km: {
    code: "km",
    shortCode: "KM",
    endonym: "ខ្មែរ",
    direction: "ltr",
    script: "khmer",
    ogLocale: "km_KH",
    intlLocale: "km",
    segment: "km",
  },
  ko: {
    code: "ko",
    shortCode: "KO",
    endonym: "한국어",
    direction: "ltr",
    script: "hangul",
    ogLocale: "ko_KR",
    intlLocale: "ko",
    segment: "ko",
  },
  ku: {
    code: "ku",
    shortCode: "KMR",
    endonym: "kurdî (kurmancî)",
    direction: "ltr",
    script: "latin",
    ogLocale: "ku_TR",
    intlLocale: "ku",
    segment: "ku",
  },
  ckb: {
    code: "ckb",
    shortCode: "CKB",
    endonym: "کوردی (سۆرانی)",
    direction: "rtl",
    script: "arabic",
    ogLocale: "ckb_IQ",
    intlLocale: "ckb-u-nu-latn",
    segment: "ckb",
  },
  lo: {
    code: "lo",
    shortCode: "LO",
    endonym: "ລາວ",
    direction: "ltr",
    script: "lao",
    ogLocale: "lo_LA",
    intlLocale: "lo",
    segment: "lo",
  },
  mg: {
    code: "mg",
    shortCode: "MG",
    endonym: "malagasy",
    direction: "ltr",
    script: "latin",
    ogLocale: "mg_MG",
    intlLocale: "mg",
    segment: "mg",
  },
  ms: {
    code: "ms",
    shortCode: "MS",
    endonym: "bahasa melayu",
    direction: "ltr",
    script: "latin",
    ogLocale: "ms_MY",
    intlLocale: "ms",
    segment: "ms",
  },
  ml: {
    code: "ml",
    shortCode: "ML",
    endonym: "മലയാളം",
    direction: "ltr",
    script: "malayalam",
    ogLocale: "ml_IN",
    intlLocale: "ml",
    segment: "ml",
  },
  mr: {
    code: "mr",
    shortCode: "MR",
    endonym: "मराठी",
    direction: "ltr",
    script: "devanagari",
    ogLocale: "mr_IN",
    intlLocale: "mr-u-nu-latn",
    segment: "mr",
  },
  ne: {
    code: "ne",
    shortCode: "NE",
    endonym: "नेपाली",
    direction: "ltr",
    script: "devanagari",
    ogLocale: "ne_NP",
    intlLocale: "ne-u-nu-latn",
    segment: "ne",
  },
  or: {
    code: "or",
    shortCode: "OR",
    endonym: "ଓଡ଼ିଆ",
    direction: "ltr",
    script: "odia",
    ogLocale: "or_IN",
    intlLocale: "or",
    segment: "or",
  },
  om: {
    code: "om",
    shortCode: "OM",
    endonym: "afaan oromoo",
    direction: "ltr",
    script: "latin",
    ogLocale: "om_ET",
    intlLocale: "om",
    segment: "om",
  },
  ps: {
    code: "ps",
    shortCode: "PS",
    endonym: "پښتو",
    direction: "rtl",
    script: "arabic",
    ogLocale: "ps_AF",
    intlLocale: "ps-u-nu-latn",
    segment: "ps",
  },
  fa: {
    code: "fa",
    shortCode: "FA",
    endonym: "فارسی",
    direction: "rtl",
    script: "arabic",
    ogLocale: "fa_IR",
    intlLocale: "fa-u-nu-latn",
    segment: "fa",
  },
  pl: {
    code: "pl",
    shortCode: "PL",
    endonym: "polski",
    direction: "ltr",
    script: "latin",
    ogLocale: "pl_PL",
    intlLocale: "pl",
    segment: "pl",
  },
  "pt-BR": {
    code: "pt-BR",
    shortCode: "PTB",
    endonym: "português (brasil)",
    direction: "ltr",
    script: "latin",
    ogLocale: "pt_BR",
    intlLocale: "pt-BR",
    segment: "pt-br",
  },
  "pt-PT": {
    code: "pt-PT",
    shortCode: "PTP",
    endonym: "português (portugal)",
    direction: "ltr",
    script: "latin",
    ogLocale: "pt_PT",
    intlLocale: "pt-PT",
    segment: "pt-pt",
  },
  pa: {
    code: "pa",
    shortCode: "PA",
    endonym: "ਪੰਜਾਬੀ",
    direction: "ltr",
    script: "gurmukhi",
    ogLocale: "pa_IN",
    intlLocale: "pa-u-nu-latn",
    segment: "pa",
  },
  ru: {
    code: "ru",
    shortCode: "RU",
    endonym: "русский",
    direction: "ltr",
    script: "cyrillic",
    ogLocale: "ru_RU",
    intlLocale: "ru",
    segment: "ru",
  },
  si: {
    code: "si",
    shortCode: "SI",
    endonym: "සිංහල",
    direction: "ltr",
    script: "sinhala",
    ogLocale: "si_LK",
    intlLocale: "si",
    segment: "si",
  },
  so: {
    code: "so",
    shortCode: "SO",
    endonym: "soomaali",
    direction: "ltr",
    script: "latin",
    ogLocale: "so_SO",
    intlLocale: "so",
    segment: "so",
  },
  es: {
    code: "es",
    shortCode: "ES",
    endonym: "español",
    direction: "ltr",
    script: "latin",
    ogLocale: "es_ES",
    intlLocale: "es",
    segment: "es",
  },
  sw: {
    code: "sw",
    shortCode: "SW",
    endonym: "kiswahili",
    direction: "ltr",
    script: "latin",
    ogLocale: "sw_KE",
    intlLocale: "sw",
    segment: "sw",
  },
  sv: {
    code: "sv",
    shortCode: "SV",
    endonym: "svenska",
    direction: "ltr",
    script: "latin",
    ogLocale: "sv_SE",
    intlLocale: "sv",
    segment: "sv",
  },
  ta: {
    code: "ta",
    shortCode: "TA",
    endonym: "தமிழ்",
    direction: "ltr",
    script: "tamil",
    ogLocale: "ta_IN",
    intlLocale: "ta",
    segment: "ta",
  },
  te: {
    code: "te",
    shortCode: "TE",
    endonym: "తెలుగు",
    direction: "ltr",
    script: "telugu",
    ogLocale: "te_IN",
    intlLocale: "te",
    segment: "te",
  },
  th: {
    code: "th",
    shortCode: "TH",
    endonym: "ไทย",
    direction: "ltr",
    script: "thai",
    ogLocale: "th_TH",
    intlLocale: "th",
    segment: "th",
  },
  ti: {
    code: "ti",
    shortCode: "TI",
    endonym: "ትግርኛ",
    direction: "ltr",
    script: "ethiopic",
    ogLocale: "ti_ER",
    intlLocale: "ti",
    segment: "ti",
  },
  tr: {
    code: "tr",
    shortCode: "TR",
    endonym: "türkçe",
    direction: "ltr",
    script: "latin",
    ogLocale: "tr_TR",
    intlLocale: "tr",
    segment: "tr",
  },
  uk: {
    code: "uk",
    shortCode: "UK",
    endonym: "українська",
    direction: "ltr",
    script: "cyrillic",
    ogLocale: "uk_UA",
    intlLocale: "uk",
    segment: "uk",
  },
  ur: {
    code: "ur",
    shortCode: "UR",
    endonym: "اردو",
    direction: "rtl",
    script: "arabic",
    ogLocale: "ur_PK",
    intlLocale: "ur-u-nu-latn",
    segment: "ur",
  },
  vi: {
    code: "vi",
    shortCode: "VI",
    endonym: "tiếng việt",
    direction: "ltr",
    script: "latin",
    ogLocale: "vi_VN",
    intlLocale: "vi",
    segment: "vi",
  },
};

export const LANGUAGE_ORDER: LanguageCode[] = [
  "en",
  "am",
  "ar",
  "as",
  "bn",
  "my",
  "zh-Hans",
  "zh-Hant",
  "nl",
  "fil",
  "fr",
  "ka",
  "de",
  "el",
  "gu",
  "ht",
  "ha",
  "hi",
  "id",
  "it",
  "ja",
  "kn",
  "km",
  "ko",
  "ku",
  "ckb",
  "lo",
  "mg",
  "ms",
  "ml",
  "mr",
  "ne",
  "or",
  "om",
  "ps",
  "fa",
  "pl",
  "pt-BR",
  "pt-PT",
  "pa",
  "ru",
  "si",
  "so",
  "es",
  "sw",
  "sv",
  "ta",
  "te",
  "th",
  "ti",
  "tr",
  "uk",
  "ur",
  "vi",
];

const BY_SEGMENT = new Map(
  LANGUAGE_ORDER.filter((code) => LANGUAGES[code].segment !== "").map(
    (code) => [LANGUAGES[code].segment, code],
  ),
);

export function basenameFor(code: LanguageCode): string {
  const { segment } = LANGUAGES[code];
  return segment === "" ? "/" : `/${segment}`;
}

export function resolveLanguage(pathname: string): LanguageCode {
  const segment = pathname.split("/")[1]?.toLowerCase() ?? "";
  return BY_SEGMENT.get(segment) ?? DEFAULT_LANGUAGE;
}

export function localizedPath(code: LanguageCode, route: string): string {
  const trimmed =
    route.length > 1 && route.endsWith("/") ? route.slice(0, -1) : route;
  const base = basenameFor(code);
  const path =
    base === "/" ? trimmed : trimmed === "/" ? base : `${base}${trimmed}`;
  return path === "/" ? "/" : `${path}/`;
}

const TAG_ALIASES: [string, LanguageCode][] = [
  ["zh", "zh-Hans"],
  ["zh-cn", "zh-Hans"],
  ["zh-sg", "zh-Hans"],
  ["zh-tw", "zh-Hant"],
  ["zh-hk", "zh-Hant"],
  ["zh-mo", "zh-Hant"],
  ["pt", "pt-BR"],
  ["pt-ao", "pt-PT"],
  ["pt-mz", "pt-PT"],
  ["in", "id"],
  ["tl", "fil"],
  ["kmr", "ku"],
  ["ku-arab", "ckb"],
  ["kmr-arab", "ckb"],
];

const BY_TAG = new Map<string, LanguageCode>([
  ...LANGUAGE_ORDER.map((code): [string, LanguageCode] => [
    code.toLowerCase(),
    code,
  ]),
  ...TAG_ALIASES,
]);

export function matchLanguage(
  preferred: readonly string[],
): LanguageCode | null {
  for (const tag of preferred) {
    const subtags = tag.toLowerCase().split("-");
    while (subtags.length > 0) {
      const match = BY_TAG.get(subtags.join("-"));
      if (match) return match;
      subtags.pop();
    }
  }
  return null;
}
