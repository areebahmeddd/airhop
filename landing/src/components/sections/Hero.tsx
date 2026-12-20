import DitherWave from "@/components/ui/DitherWave";
import {
  formatShortDate,
  useDirection,
  useLanguage,
  useT,
  type TranslationKey,
} from "@/i18n";
import { useRichText } from "@/i18n/rich-text";
import { REPO_LINKS, STORE_LINKS } from "@/lib/links";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Download,
  Laptop,
  Monitor,
  Play,
  RadioTower,
  Smartphone,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

interface DownloadOption {
  label?: string;
  labelKey?: TranslationKey;
  description?: string;
  descriptionKey?: TranslationKey;
  icon: LucideIcon;
  href?: string;
}

interface DownloadGroup {
  headingKey: TranslationKey;
  options: DownloadOption[];
}

const DOWNLOAD_GROUPS: DownloadGroup[] = [
  {
    headingKey: "home.hero.group.mobile",
    options: [
      {
        label: "App Store",
        description: "iOS 17.0+",
        icon: Smartphone,
        href: STORE_LINKS.appStore,
      },
      {
        label: "Google Play",
        description: "Android 12.0+",
        icon: Play,
        href: STORE_LINKS.playStore,
      },
      {
        label: "Zapstore",
        descriptionKey: "home.hero.option.zapstore",
        icon: Zap,
        href: STORE_LINKS.zapstore,
      },
      {
        label: "APK",
        descriptionKey: "home.hero.option.apk",
        icon: Download,
        href: REPO_LINKS.apk,
      },
    ],
  },
  {
    headingKey: "home.hero.group.other",
    options: [
      { label: "macOS", descriptionKey: "home.hero.option.soon", icon: Laptop },
      {
        label: "Windows",
        descriptionKey: "home.hero.option.soon",
        icon: Monitor,
      },
      {
        labelKey: "home.hero.option.relay",
        description: "ESP32 · LoRa",
        icon: RadioTower,
        href: REPO_LINKS.firmwareReleases,
      },
      {
        label: "CLI",
        description: "Linux · Raspberry Pi",
        icon: Terminal,
        href: STORE_LINKS.npm,
      },
    ],
  },
];

const DOWNLOAD_ROW =
  "flex min-h-13 items-center gap-2.5 rounded-lg px-2 py-2 text-start sm:gap-3 sm:rounded-sm sm:px-3";

const RELEASE_BIRDS: Record<string, string> = {
  "1": "Albatross",
};

const RELEASE_VERSION = `v${__APP_VERSION__}`;

const RELEASE_BIRD = RELEASE_BIRDS[__APP_VERSION__.split(".")[0]] ?? null;

function Underlined({
  delay,
  children,
}: {
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <span className="relative whitespace-nowrap text-ink">
      {children}
      <svg
        className="absolute start-0 -bottom-1 h-[5px] w-full"
        viewBox="0 0 100 6"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 2 3 L 98 3"
          pathLength={100}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className="hero-underline"
          style={{ animationDelay: `${delay}s` }}
        />
      </svg>
    </span>
  );
}

const DOWNLOAD_PANEL_ID = "download-options";

function DownloadDropdown() {
  const T = useT();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={DOWNLOAD_PANEL_ID}
        className="flex h-12 items-center gap-3 rounded-full bg-ink ps-7 pe-2 text-sm font-medium text-canvas transition-opacity duration-150 select-none hover:opacity-90 active:opacity-80"
      >
        {T("home.hero.download")}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-canvas/15">
          <ChevronDown
            size={14}
            strokeWidth={2.25}
            className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {open ? (
        <motion.div
          id={DOWNLOAD_PANEL_ID}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute top-full left-1/2 z-20 mt-2 grid max-h-[min(70vh,32rem)] w-[22rem] max-w-[calc(100vw-3rem)] -translate-x-1/2 grid-cols-2 gap-2 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-card p-2 sm:w-[32rem] sm:gap-4 sm:p-3"
        >
          {DOWNLOAD_GROUPS.map((group, gi) => (
            <div
              key={group.headingKey}
              className={`min-w-0 ${gi > 0 ? "border-s border-line ps-2 sm:ps-4" : ""}`}
            >
              <p className="label px-2 pt-1.5 pb-2 text-start text-[10px] font-semibold tracking-[0.18em] text-secondary sm:px-3">
                {T(group.headingKey)}
              </p>
              {group.options.map((option) => {
                const Icon = option.icon;
                const label = option.labelKey
                  ? T(option.labelKey)
                  : (option.label ?? "");
                const description = option.descriptionKey
                  ? T(option.descriptionKey)
                  : (option.description ?? "");
                const body = (
                  <>
                    <Icon
                      size={16}
                      strokeWidth={1.75}
                      className={
                        option.href
                          ? "shrink-0 text-secondary"
                          : "shrink-0 text-mute"
                      }
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span
                        className={`block truncate text-sm leading-5 font-medium ${option.href ? "text-ink" : "text-secondary"}`}
                      >
                        {label}
                      </span>
                      <span
                        className={`mono block truncate text-[11px] leading-4 ${option.href ? "text-secondary" : "text-mute"}`}
                      >
                        {description}
                      </span>
                    </span>
                  </>
                );

                return option.href ? (
                  <a
                    key={label}
                    href={option.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={`${DOWNLOAD_ROW} transition-colors duration-150 hover:bg-inner active:bg-hover`}
                  >
                    {body}
                  </a>
                ) : (
                  <div key={label} className={`${DOWNLOAD_ROW} select-none`}>
                    {body}
                  </div>
                );
              })}
            </div>
          ))}
        </motion.div>
      ) : null}
    </div>
  );
}

function HeroBody() {
  const T = useT();
  const nodes = useMemo(
    () => ({
      no_servers: (
        <Underlined delay={0.7}>{T("home.hero.body.no_servers")}</Underlined>
      ),
      no_accounts: (
        <Underlined delay={1.0}>{T("home.hero.body.no_accounts")}</Underlined>
      ),
      no_tracking: (
        <Underlined delay={1.3}>{T("home.hero.body.no_tracking")}</Underlined>
      ),
    }),
    [T],
  );

  return <>{useRichText("home.hero.body", nodes)}</>;
}

export default function Hero() {
  const T = useT();
  const language = useLanguage();
  const ForwardArrow = useDirection() === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--nav-h))] flex-col px-6 md:px-10">
      <DitherWave />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center pt-10 pb-[max(11rem,9vw)] text-center md:pt-14"
      >
        <div className="mb-7 flex h-7 items-center">
          <a
            href={REPO_LINKS.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-7 items-center gap-2 rounded-full border border-line bg-card-subtle ps-0.5 pe-2.5 transition-colors duration-150 hover:border-line-strong active:bg-inner"
          >
            <span className="sr-only">{T("home.hero.release")}</span>
            <span
              className="flex h-[22px] items-center gap-1.5 rounded-full bg-inner px-2.5 font-mono text-[10px] font-medium text-ink"
              dir="ltr"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-50 [animation-iteration-count:3]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
              </span>
              {RELEASE_VERSION}
              {RELEASE_BIRD ? (
                <span className="text-secondary">{RELEASE_BIRD}</span>
              ) : null}
            </span>
            <span className="mono text-[10px] tracking-wide whitespace-nowrap text-secondary">
              {formatShortDate(language, __RELEASE_DATE__)}
            </span>
            <ForwardArrow
              size={11}
              strokeWidth={2}
              className="shrink-0 text-mute transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <h1 className="text-4xl leading-[1.06] font-semibold tracking-tight text-balance text-ink sm:text-5xl lg:text-[64px]">
          {T("home.hero.title")}
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
          <HeroBody />
        </p>

        <div className="mt-8 flex justify-center">
          <DownloadDropdown />
        </div>

        <p className="label mt-7 text-[11px] tracking-wider text-secondary">
          {T("home.hero.badges")}
        </p>
      </motion.div>
    </section>
  );
}
