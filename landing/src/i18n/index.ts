import { createContext, useContext } from "react";
import { DEFAULT_LANGUAGE, LANGUAGES, type LanguageCode } from "./languages.ts";
import { en } from "./locales/en.ts";
import type { Locale, PluralKey, TranslationKey } from "./locales/types.ts";

export {
  basenameFor,
  LANGUAGE_ORDER,
  LANGUAGES,
  localizedPath,
  matchLanguage,
  resolveLanguage,
  type LanguageCode,
  type LanguageSpec,
} from "./languages.ts";
export type { TranslationKey } from "./locales/types.ts";

const LOADERS: Record<
  Exclude<LanguageCode, "en">,
  () => Promise<{ locale: Locale }>
> = {
  am: () => import("./locales/am.ts"),
  ar: () => import("./locales/ar.ts"),
  as: () => import("./locales/as.ts"),
  bn: () => import("./locales/bn.ts"),
  my: () => import("./locales/my.ts"),
  "zh-Hans": () => import("./locales/zh-Hans.ts"),
  "zh-Hant": () => import("./locales/zh-Hant.ts"),
  nl: () => import("./locales/nl.ts"),
  fil: () => import("./locales/fil.ts"),
  fr: () => import("./locales/fr.ts"),
  ka: () => import("./locales/ka.ts"),
  de: () => import("./locales/de.ts"),
  el: () => import("./locales/el.ts"),
  gu: () => import("./locales/gu.ts"),
  ht: () => import("./locales/ht.ts"),
  ha: () => import("./locales/ha.ts"),
  hi: () => import("./locales/hi.ts"),
  id: () => import("./locales/id.ts"),
  it: () => import("./locales/it.ts"),
  ja: () => import("./locales/ja.ts"),
  kn: () => import("./locales/kn.ts"),
  km: () => import("./locales/km.ts"),
  ko: () => import("./locales/ko.ts"),
  ku: () => import("./locales/ku.ts"),
  ckb: () => import("./locales/ckb.ts"),
  lo: () => import("./locales/lo.ts"),
  mg: () => import("./locales/mg.ts"),
  ms: () => import("./locales/ms.ts"),
  ml: () => import("./locales/ml.ts"),
  mr: () => import("./locales/mr.ts"),
  ne: () => import("./locales/ne.ts"),
  or: () => import("./locales/or.ts"),
  om: () => import("./locales/om.ts"),
  ps: () => import("./locales/ps.ts"),
  fa: () => import("./locales/fa.ts"),
  pl: () => import("./locales/pl.ts"),
  "pt-BR": () => import("./locales/pt-BR.ts"),
  "pt-PT": () => import("./locales/pt-PT.ts"),
  pa: () => import("./locales/pa.ts"),
  ru: () => import("./locales/ru.ts"),
  si: () => import("./locales/si.ts"),
  so: () => import("./locales/so.ts"),
  es: () => import("./locales/es.ts"),
  sw: () => import("./locales/sw.ts"),
  sv: () => import("./locales/sv.ts"),
  ta: () => import("./locales/ta.ts"),
  te: () => import("./locales/te.ts"),
  th: () => import("./locales/th.ts"),
  ti: () => import("./locales/ti.ts"),
  tr: () => import("./locales/tr.ts"),
  uk: () => import("./locales/uk.ts"),
  ur: () => import("./locales/ur.ts"),
  vi: () => import("./locales/vi.ts"),
};

const CATALOGS = new Map<LanguageCode, Locale>([[DEFAULT_LANGUAGE, en]]);

export async function loadCatalog(language: LanguageCode): Promise<void> {
  if (language === DEFAULT_LANGUAGE || CATALOGS.has(language)) return;
  CATALOGS.set(language, (await LOADERS[language]()).locale);
}

function catalog(language: LanguageCode): Locale {
  return CATALOGS.get(language) ?? en;
}

export type TranslationVars = Record<string, string | number>;

export const PLACEHOLDER = /\{(\w+)\}/g;

function interpolate(template: string, vars?: TranslationVars): string {
  if (vars === undefined) return template;
  return template.replace(PLACEHOLDER, (match, name: string) => {
    const value = vars[name];
    return value === undefined ? match : String(value);
  });
}

export interface Translator {
  readonly language: LanguageCode;
  (key: TranslationKey, vars?: TranslationVars): string;
}

export interface PluralTranslator {
  (key: PluralKey, count: number, vars?: TranslationVars): string;
}

function intlLocale(
  language: LanguageCode,
  formatter: { supportedLocalesOf(locales: string): string[] },
): string {
  return formatter.supportedLocalesOf(language).length > 0
    ? LANGUAGES[language].intlLocale
    : LANGUAGES[DEFAULT_LANGUAGE].intlLocale;
}

const PLURAL_RULES = new Map<LanguageCode, Intl.PluralRules>();

function pluralRules(language: LanguageCode): Intl.PluralRules {
  let rules = PLURAL_RULES.get(language);
  if (!rules) {
    rules = new Intl.PluralRules(intlLocale(language, Intl.PluralRules));
    PLURAL_RULES.set(language, rules);
  }
  return rules;
}

const NUMBER_FORMATS = new Map<LanguageCode, Intl.NumberFormat>();

function formatNumber(language: LanguageCode, value: number): string {
  let format = NUMBER_FORMATS.get(language);
  if (!format) {
    format = new Intl.NumberFormat(intlLocale(language, Intl.NumberFormat));
    NUMBER_FORMATS.set(language, format);
  }
  return format.format(value);
}

const DATE_FORMATS = new Map<string, Intl.DateTimeFormat>();

function formatIsoDate(
  language: LanguageCode,
  iso: string,
  month: "long" | "short",
): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;

  const key = `${language}:${month}`;
  let format = DATE_FORMATS.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat(
      intlLocale(language, Intl.DateTimeFormat),
      {
        year: "numeric",
        month,
        day: "numeric",
        timeZone: "UTC",
      },
    );
    DATE_FORMATS.set(key, format);
  }
  return format.format(date);
}

export function formatDate(language: LanguageCode, iso: string): string {
  return formatIsoDate(language, iso, "long");
}

export function formatShortDate(language: LanguageCode, iso: string): string {
  return formatIsoDate(language, iso, "short");
}

const TRANSLATORS = new Map<LanguageCode, Translator>();

export function getT(language: LanguageCode): Translator {
  let translator = TRANSLATORS.get(language);
  if (!translator) {
    translator = Object.assign(
      (key: TranslationKey, vars?: TranslationVars): string =>
        interpolate(catalog(language).strings[key], vars),
      { language },
    );
    TRANSLATORS.set(language, translator);
  }
  return translator;
}

const PLURAL_TRANSLATORS = new Map<LanguageCode, PluralTranslator>();

function getTPlural(language: LanguageCode): PluralTranslator {
  let translator = PLURAL_TRANSLATORS.get(language);
  if (!translator) {
    translator = (key, count, vars) => {
      const forms = catalog(language).plurals[key];
      const template =
        forms[pluralRules(language).select(count)] ?? forms.other;
      return interpolate(template, {
        count: formatNumber(language, count),
        ...vars,
      });
    };
    PLURAL_TRANSLATORS.set(language, translator);
  }
  return translator;
}

export const LanguageContext = createContext<LanguageCode>(DEFAULT_LANGUAGE);

export function useLanguage(): LanguageCode {
  return useContext(LanguageContext);
}

export function useT(): Translator {
  return getT(useContext(LanguageContext));
}

export function useTPlural(): PluralTranslator {
  return getTPlural(useContext(LanguageContext));
}

export function useDirection(): "ltr" | "rtl" {
  return LANGUAGES[useContext(LanguageContext)].direction;
}

const DISPLAY_NAMES = new Map<LanguageCode, Intl.DisplayNames>();

export function languageName(
  inLanguage: LanguageCode,
  of: LanguageCode,
): string {
  let names = DISPLAY_NAMES.get(inLanguage);
  if (!names) {
    names = new Intl.DisplayNames([intlLocale(inLanguage, Intl.DisplayNames)], {
      type: "language",
    });
    DISPLAY_NAMES.set(inLanguage, names);
  }
  return names.of(of) ?? LANGUAGES[of].endonym;
}
