import { useDismiss } from "@/hooks/useDismiss";
import { useT, type TranslationKey } from "@/i18n";
import { REPO_LINKS } from "@/lib/links";
import {
  ChevronDown,
  CircleQuestionMark,
  Layers,
  Newspaper,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const RESOURCES: {
  labelKey: TranslationKey;
  href: string;
  Icon: LucideIcon;
}[] = [
  { labelKey: "nav.architecture", href: "/architecture/", Icon: Layers },
  {
    labelKey: "nav.whitepaper",
    href: REPO_LINKS.airhopWhitepaper,
    Icon: ScrollText,
  },
  { labelKey: "footer.link.blog", href: "/blog/", Icon: Newspaper },
  { labelKey: "nav.faq", href: "/faq/", Icon: CircleQuestionMark },
];

const ROW =
  "flex min-h-11 items-center gap-2.5 rounded-[10px] px-3 text-[13px] font-medium text-secondary transition-colors duration-150 hover:bg-inner hover:text-ink active:bg-hover aria-[current=page]:bg-inner aria-[current=page]:text-ink";

function isCurrent(pathname: string, href: string): boolean {
  return `${pathname}/`.startsWith(href);
}

export default function ResourcesMenu() {
  const T = useT();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);
  const active =
    open || RESOURCES.some(({ href }) => isCurrent(pathname, href));

  useDismiss(open, close, wrapper, toggleRef);

  return (
    <div ref={wrapper} className="relative">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex min-h-11 items-center gap-1 rounded-full px-3 text-[13px] font-medium transition-colors duration-150 hover:text-ink active:bg-inner ${active ? "text-ink" : "text-secondary"}`}
      >
        {T("footer.group.resources")}
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`text-mute transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={panelId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute -end-[17px] top-full z-40 mt-[15px] w-max min-w-[calc(100%+24px)] space-y-0.5 rounded-2xl border border-line bg-card p-1.5 md:-end-[25px] md:min-w-[calc(100%+32px)]"
          >
            {RESOURCES.map(({ labelKey, href, Icon }) => {
              const body = (
                <>
                  <Icon
                    size={16}
                    strokeWidth={1.75}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  {T(labelKey)}
                </>
              );

              return (
                <li key={href}>
                  {href.startsWith("/") ? (
                    <Link
                      to={href}
                      onClick={close}
                      aria-current={
                        isCurrent(pathname, href) ? "page" : undefined
                      }
                      className={ROW}
                    >
                      {body}
                    </Link>
                  ) : (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={close}
                      className={ROW}
                    >
                      {body}
                    </a>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
