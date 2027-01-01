import {
  getT,
  LANGUAGES,
  loadCatalog,
  localizedPath,
  useLanguage,
  type LanguageCode,
} from "@/i18n";
import { rememberLanguage, suggestLanguage } from "@/lib/language-hint";
import { ArrowLeft, ArrowRight, Languages, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function LanguageSuggestion() {
  const current = useLanguage();
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const [suggested, setSuggested] = useState<LanguageCode | null>(null);

  useEffect(() => {
    const next = suggestLanguage(current);
    if (next === null) return;

    let canceled = false;
    void loadCatalog(next).then(() => {
      if (!canceled) setSuggested(next);
    });

    return () => {
      canceled = true;
    };
  }, [current]);

  function dismiss() {
    rememberLanguage(current);
    setSuggested(null);
  }

  const spec = suggested === null ? null : LANGUAGES[suggested];
  const T = getT(suggested ?? current);
  const rtl = spec?.direction === "rtl";
  const ForwardArrow = rtl ? ArrowLeft : ArrowRight;
  const nudge = rtl
    ? "group-hover:-translate-x-0.5"
    : "group-hover:translate-x-0.5";

  return (
    <AnimatePresence>
      {suggested !== null && spec !== null && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
        >
          <aside
            aria-label={T("settings.language.label")}
            lang={spec.code}
            dir={spec.direction}
            className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-line bg-card py-1.5 ps-4 pe-1.5 text-[13px] text-secondary"
          >
            <Languages
              size={14}
              className="shrink-0 text-mute"
              aria-hidden="true"
            />
            <a
              href={localizedPath(suggested, pathname)}
              hrefLang={suggested}
              onClick={() => rememberLanguage(suggested)}
              className="group inline-flex min-w-0 items-center gap-1.5 self-stretch truncate transition-colors duration-150 hover:text-ink"
            >
              <span className="truncate">
                {T("settings.language.suggestion")}
              </span>
              <ForwardArrow
                size={13}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-150 ${nudge}`}
              />
            </a>
            <button
              type="button"
              onClick={dismiss}
              aria-label={T("settings.language.dismiss")}
              className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-mute transition-colors duration-150 after:absolute after:-inset-2 after:content-[''] hover:bg-inner hover:text-ink"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
