import SectionHeader from "@/components/ui/SectionHeader";
import { useTheme } from "@/hooks/useTheme";
import { useT, type TranslationKey } from "@/i18n";
import { motion, useReducedMotion } from "motion/react";
import { useState, type CSSProperties } from "react";

const SCREENS: {
  base: string;
  titleKey: TranslationKey;
  captionKey: TranslationKey;
  altKey: TranslationKey;
}[] = [
  {
    base: "01-offline-mesh",
    titleKey: "home.showcase.mesh.title",
    captionKey: "home.showcase.mesh.caption",
    altKey: "home.showcase.mesh.alt",
  },
  {
    base: "02-encrypted",
    titleKey: "home.showcase.chats.title",
    captionKey: "home.showcase.chats.caption",
    altKey: "home.showcase.chats.alt",
  },
  {
    base: "03-channels",
    titleKey: "home.showcase.channels.title",
    captionKey: "home.showcase.channels.caption",
    altKey: "home.showcase.channels.alt",
  },
  {
    base: "04-payments",
    titleKey: "home.showcase.wallet.title",
    captionKey: "home.showcase.wallet.caption",
    altKey: "home.showcase.wallet.alt",
  },
  {
    base: "05-no-accounts",
    titleKey: "home.showcase.identity.title",
    captionKey: "home.showcase.identity.caption",
    altKey: "home.showcase.identity.alt",
  },
];

const STACK_DEPTH = 2;

function cardStyle(depth: number, index: number): CSSProperties {
  if (depth < 0)
    return { zIndex: index, opacity: 0, transform: "translateY(1.5rem)" };
  const step = Math.min(depth, STACK_DEPTH);
  return {
    zIndex: index,
    opacity: depth > STACK_DEPTH ? 0 : 1 - 0.25 * step,
    transform: `translateY(${-0.75 * step}rem) scale(${1 - 0.06 * step})`,
  };
}

export default function AppShowcase() {
  const T = useT();
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<number[]>([0]);
  const reduceMotion = useReducedMotion();
  const theme = useTheme();

  function select(index: number) {
    setActive(index);
    setLoaded((prev) => {
      const stack = Array.from(
        { length: STACK_DEPTH + 1 },
        (_, d) => index - d,
      ).filter((i) => i >= 0 && !prev.includes(i));
      return stack.length ? [...prev, ...stack] : prev;
    });
  }

  return (
    <section id="app" className="px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={T("home.showcase.eyebrow")}
          title={T("home.showcase.title")}
          sub={T("home.showcase.sub")}
        />

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:hidden">
            <div className="no-scrollbar flex overflow-x-auto border-b border-line">
              {SCREENS.map((screen, i) => (
                <button
                  key={screen.base}
                  type="button"
                  aria-pressed={i === active}
                  onClick={(e) => {
                    select(i);
                    e.currentTarget.scrollIntoView({
                      block: "nearest",
                      inline: "nearest",
                      behavior: reduceMotion ? "auto" : "smooth",
                    });
                  }}
                  className={`label relative flex min-h-11 shrink-0 grow items-center justify-center px-2 text-[10px] font-semibold tracking-widest transition-colors duration-150 ${
                    i === active
                      ? "text-ink"
                      : "text-secondary hover:text-ink active:opacity-80"
                  }`}
                >
                  {T(screen.titleKey)}
                  {i === active ? (
                    <motion.span
                      layoutId="showcase-tab"
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-ink"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.25, ease: "easeOut" }
                      }
                    />
                  ) : null}
                </button>
              ))}
            </div>
            <p
              aria-live="polite"
              className="mx-auto mt-4 min-h-[2lh] max-w-sm text-center text-sm leading-snug text-secondary"
            >
              {T(SCREENS[active].captionKey)}
            </p>
          </div>

          <div className="flex flex-col gap-2 max-lg:hidden lg:col-span-5">
            {SCREENS.map((screen, i) => (
              <button
                key={screen.base}
                type="button"
                aria-pressed={i === active}
                onClick={() => select(i)}
                className={`relative flex min-h-11 flex-col items-start gap-1 rounded-2xl border p-5 text-start transition-colors duration-200 ${
                  i === active
                    ? "border-line bg-inner"
                    : "border-transparent bg-transparent hover:bg-card-subtle active:bg-inner"
                }`}
              >
                {i === active ? (
                  <motion.span
                    layoutId="showcase-indicator"
                    aria-hidden="true"
                    className="absolute start-0 top-5 bottom-5 w-[3px] rounded-full bg-ink"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.25, ease: "easeOut" }
                    }
                  />
                ) : null}
                <span className="label text-[11px] font-semibold tracking-widest text-ink">
                  {T(screen.titleKey)}
                </span>
                <span className="text-sm leading-snug text-secondary">
                  {T(screen.captionKey)}
                </span>
              </button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div
              className="relative mx-auto mt-6 w-full max-w-[360px]"
              style={{ aspectRatio: "1290 / 2000" }}
            >
              {SCREENS.map((screen, i) => (
                <div
                  key={screen.base}
                  aria-hidden={i === active ? undefined : true}
                  className="absolute inset-0 origin-top overflow-hidden rounded-2xl border border-line bg-card-subtle transition-[transform,opacity] duration-300 ease-out"
                  style={cardStyle(active - i, i)}
                >
                  {loaded.includes(i) ? (
                    <img
                      src={`/screens/${screen.base}-${theme}.webp`}
                      alt={i === active ? T(screen.altKey) : ""}
                      width={1080}
                      height={2341}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-x-0 bottom-0 w-full"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
