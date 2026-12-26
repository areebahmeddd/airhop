import EnglishContent from "@/components/ui/EnglishContent";
import PageHeader from "@/components/ui/PageHeader";
import PixelBird from "@/components/ui/PixelBird";
import TextLink from "@/components/ui/TextLink";
import { useSEO } from "@/hooks/useSEO";
import { useT } from "@/i18n";
import { REPO_LINKS, REPO_URL, SITE_URL } from "@/lib/links";
import { SEO } from "@/lib/seo";
import { Check, Copy, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CORE_COLORS = [
  {
    name: "Ink",
    hex: "#1C2024",
    use: "Text, the mark, every interactive surface",
  },
  { name: "Body", hex: "#60646C", use: "Supporting copy" },
  { name: "Mute", hex: "#6E7178", use: "Timestamps, labels, placeholders" },
  { name: "Line", hex: "#D9D9E0", use: "Hairline dividers and card borders" },
  { name: "Border", hex: "#CDCED6", use: "Emphasized borders and focus edges" },
  { name: "Raised", hex: "#F0F0F3", use: "Inputs, segmented controls, pills" },
  { name: "Hover", hex: "#E8E8EC", use: "Hover and pressed fills" },
  { name: "Surface", hex: "#FCFCFD", use: "Cards, rows, sheets" },
  { name: "Paper", hex: "#FFFFFF", use: "App background" },
];

const DARK_COLORS = [
  { name: "Ink Inverse", hex: "#EDEEF0", use: "Text and the mark on dark" },
  { name: "Body Dark", hex: "#B0B4BA", use: "Supporting copy on dark" },
  {
    name: "Mute Dark",
    hex: "#878B94",
    use: "Timestamps, labels, placeholders on dark",
  },
  { name: "Line Dark", hex: "#363A3F", use: "Dividers on dark" },
  { name: "Border Dark", hex: "#43484E", use: "Emphasized borders on dark" },
  {
    name: "Raised Dark",
    hex: "#282A2D",
    use: "Inputs, segmented controls, pills on dark",
  },
  {
    name: "Hover Dark",
    hex: "#2F3134",
    use: "Hover and pressed fills on dark",
  },
  { name: "Surface Dark", hex: "#17181A", use: "Cards on dark" },
  { name: "Paper Dark", hex: "#0C0D0E", use: "App background, dark" },
];

const SEMANTIC_COLORS = [
  { name: "Green", hex: "#147638", use: "In range, and end-to-end encrypted" },
  {
    name: "Blue",
    hex: "#2563EB",
    use: "Verified contact, and traffic over a relay",
  },
  { name: "Violet", hex: "#7C3AED", use: "Onion-routed traffic (Tor)" },
  {
    name: "Teal",
    hex: "#0D9488",
    use: "This device is acting as an internet gateway",
  },
  { name: "Indigo", hex: "#4F46E5", use: "Mesh bridge is linking two crowds" },
  { name: "Amber", hex: "#D97706", use: "Scanning, reconnecting, degraded" },
  {
    name: "Red",
    hex: "#DC2626",
    use: "Destructive actions and the panic wipe",
  },
];

const DOWNLOADS = [
  {
    label: "Mark",
    detail: "SVG, white",
    href: "/brand/airhop-mark-inverse.svg",
  },
  { label: "Mark", detail: "SVG, black", href: "/brand/airhop-mark.svg" },
  { label: "Mark", detail: "PNG, 512px", href: "/brand/airhop-mark-512.png" },
  {
    label: "Lockup",
    detail: "SVG, white",
    href: "/brand/airhop-lockup-inverse.svg",
  },
  { label: "Lockup", detail: "SVG, black", href: "/brand/airhop-lockup.svg" },
  { label: "App icon", detail: "SVG, 1024px", href: "/brand/airhop-icon.svg" },
  {
    label: "Social card",
    detail: "PNG, 1200x630",
    href: "/brand/airhop-og.png",
  },
];

const FACTS = [
  { k: "Name", v: "Airhop" },
  { k: "Category", v: "Messaging" },
  { k: "Platforms", v: "iOS 17.0 and later, Android 12.0 and later" },
  { k: "Price", v: "Free. No ads, no subscriptions, no in-app purchases" },
  { k: "License", v: "MIT" },
  { k: "Maintainer", v: "Areeb Ahmed, independent" },
  { k: "Site", v: SITE_URL.replace("https://", "") },
  { k: "Source", v: REPO_URL.replace("https://", "") },
  { k: "Press contact", v: "hi@areeb.dev" },
];

const BOILERPLATE_SHORT =
  "Airhop is a free, open-source messenger that works with no internet: nearby phones form a Bluetooth mesh and relay messages for each other.";

const BOILERPLATE_LONG =
  "Airhop is a free, open-source messenger for iOS and Android that keeps working when the network does not. Phones near each other form a Bluetooth mesh and pass messages along, up to 7 hops deep, with no towers, no servers and no accounts. Identity is a key pair generated on the device, and direct messages are end-to-end encrypted with Noise XX and Double Ratchet. Cashu ecash can move device to device with neither phone online. When the internet is available, Nostr relays extend location channels beyond Bluetooth range. Airhop is wire-compatible with bitchat and is maintained independently by Areeb Ahmed under the MIT license.";

const COPIED_MS = 1500;

function CopyRow({
  value,
  label = value,
  children,
}: {
  value: string;
  label?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
    };
  }, []);

  function copy() {
    if (!navigator.clipboard) return;
    void navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopied(true);
        if (timer.current !== null) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), COPIED_MS);
      })
      .catch(() => {});
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group flex w-full items-center gap-3 border-b border-line py-2.5 text-start transition-colors hover:bg-card-subtle active:bg-inner"
      aria-label={`Copy ${label}`}
    >
      {children}
      <span className="relative h-3.5 w-3.5 shrink-0 text-mute transition-colors group-hover:text-secondary">
        <Copy
          className={`absolute inset-0 h-3.5 w-3.5 transition-opacity duration-200 ${copied ? "opacity-0" : "opacity-100"}`}
        />
        <Check
          className={`absolute inset-0 h-3.5 w-3.5 text-ok transition-opacity duration-200 ${copied ? "opacity-100" : "opacity-0"}`}
        />
      </span>
    </button>
  );
}

function Swatch({
  name,
  hex,
  use,
}: {
  name: string;
  hex: string;
  use: string;
}) {
  return (
    <CopyRow value={hex}>
      <span
        className="h-8 w-8 shrink-0 border border-line"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold text-ink">{name}</span>
        <span className="block truncate text-[11px] text-secondary">{use}</span>
      </span>
      <span className="w-20 shrink-0 text-end font-mono text-[11px] tracking-wider text-mute uppercase">
        {hex}
      </span>
    </CopyRow>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-12 first:border-t-0 first:pt-0">
      <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function BrandPage() {
  const T = useT();

  useSEO(SEO["/brand"]);

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <PageHeader
          eyebrow={T("page.brand.eyebrow")}
          title={T("page.brand.title")}
          meta={T("page.brand.meta")}
        />

        <EnglishContent className="mt-14 space-y-12">
          <Panel title="The mark">
            <div className="grid grid-cols-2 gap-3">
              <div
                className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-line"
                style={{ backgroundColor: "#ffffff" }}
              >
                <PixelBird className="h-auto w-32" fill="#1C2024" />
              </div>
              <div
                className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-line"
                style={{ backgroundColor: "#0C0D0E" }}
              >
                <PixelBird className="h-auto w-32" fill="#EDEEF0" />
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              A bird on an 11 by 6 pixel grid, and the only mark Airhop has.
              Black on light, white on dark.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-line p-4">
                <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                  Clear space
                </p>
                <p className="mt-2 text-xs leading-relaxed text-secondary">
                  Two grid cells on every side. At a 110px mark, 20px. Nothing
                  crosses it, including the wordmark.
                </p>
              </div>
              <div className="rounded-2xl border border-line p-4">
                <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                  Minimum size
                </p>
                <p className="mt-2 text-xs leading-relaxed text-secondary">
                  22px on screen, 6mm in print. Below that the single-pixel tail
                  closes up.
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="The lockup">
            <div className="flex items-center justify-center rounded-2xl border border-line bg-canvas px-6 py-10">
              <div className="flex items-center gap-5">
                <PixelBird className="h-auto w-16 text-ink" />
                <span className="-me-[0.34em] font-mono text-xl font-bold tracking-[0.34em] text-ink">
                  AIRHOP
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              Mark left, wordmark right, centered on the wordmark's cap height,
              gap about a quarter of the mark's width. The wordmark is always
              capitals, system mono bold, 0.34em tracking. Where the mark alone
              is understood, use the mark alone.
            </p>
          </Panel>

          <Panel title="Color">
            <p className="text-sm leading-relaxed text-secondary">
              Slightly cool neutrals, shared by the app and this site. One ramp
              covers light and dark, and depth comes from stepping surfaces, not
              shadows. These values are the source of truth for both the app and
              the site. Semantic hues are never decorative, and every value is
              contrast-checked against its surface.
            </p>
            <div className="mt-6 space-y-8">
              <div>
                <p className="mb-1 font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                  Core
                </p>
                <div className="border-t border-line">
                  {CORE_COLORS.map((c) => (
                    <Swatch key={c.hex} {...c} />
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                  Dark
                </p>
                <div className="border-t border-line">
                  {DARK_COLORS.map((c) => (
                    <Swatch key={c.hex} {...c} />
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                  Semantic
                </p>
                <div className="border-t border-line">
                  {SEMANTIC_COLORS.map((c) => (
                    <Swatch key={c.hex} {...c} />
                  ))}
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Type">
            <div className="space-y-4">
              <div className="rounded-2xl border border-line p-5">
                <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                  Primary
                </p>
                <p className="mt-2 font-sans text-2xl font-bold tracking-tight text-ink">
                  Platform system sans
                </p>
                <p className="mt-2 text-xs leading-relaxed text-secondary">
                  SF Pro on iOS, Roboto on Android. All in-product text and
                  every store headline. The app ships no custom UI face: it
                  should read like the phone it runs on.
                </p>
              </div>
              <div className="rounded-2xl border border-line p-5">
                <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                  Secondary
                </p>
                <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-ink">
                  Platform system mono
                </p>
                <p className="mt-2 text-xs leading-relaxed text-secondary">
                  The wordmark, every label, and anything a machine produced:
                  peer IDs, geohashes, keys, mint URLs, sat amounts. Also the
                  face of this site.
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-line p-5">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                Scale
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:grid-cols-3">
                {[
                  ["Display", "38 / 30"],
                  ["Title", "24 / 20"],
                  ["Body", "17 / 15"],
                  ["Small", "13 / 11"],
                  ["Micro", "10"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3">
                    <dt className="text-secondary">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Panel>

          <Panel title="Downloads">
            <div className="grid gap-2 sm:grid-cols-2">
              {DOWNLOADS.map((d, i) => (
                <a
                  key={`${d.label}-${d.detail}`}
                  href={d.href}
                  download
                  className={`group flex items-center gap-3 rounded-[10px] border border-line px-4 py-3 transition-colors hover:border-line-strong hover:bg-card-subtle ${
                    i === DOWNLOADS.length - 1
                      ? "sm:col-span-2 sm:justify-center"
                      : ""
                  }`}
                >
                  <Download className="h-3.5 w-3.5 shrink-0 text-mute transition-colors group-hover:text-ink" />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-ink">
                      {d.label}
                    </span>
                    <span className="block text-[11px] text-secondary">
                      {d.detail}
                    </span>
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-secondary">
              Store screenshots, the feature graphic and the social banners,
              light and dark, are on the{" "}
              <TextLink href={REPO_LINKS.pressAssets}>
                press kit branch
              </TextLink>{" "}
              of the repository.
            </p>
          </Panel>

          <Panel title="Facts and boilerplate">
            <dl className="border-t border-line">
              {FACTS.map((f) => (
                <div
                  key={f.k}
                  className="flex gap-4 border-b border-line py-2.5"
                >
                  <dt className="w-32 shrink-0 text-xs text-secondary">
                    {f.k}
                  </dt>
                  <dd className="text-xs text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 space-y-3">
              <CopyRow value={BOILERPLATE_SHORT} label="one line">
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                    One line
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-secondary">
                    {BOILERPLATE_SHORT}
                  </span>
                </span>
              </CopyRow>
              <CopyRow value={BOILERPLATE_LONG} label="full paragraph">
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] font-bold tracking-[0.18em] text-mute uppercase">
                    Full paragraph
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-secondary">
                    {BOILERPLATE_LONG}
                  </span>
                </span>
              </CopyRow>
            </div>
          </Panel>

          <Panel title="Using these">
            <p className="text-sm leading-relaxed text-secondary">
              The code is MIT licensed. The assets here may be used to write
              about, link to or review Airhop, including in app directories and
              store listings. They may not imply endorsement or a partnership
              that does not exist, or sit on a modified build presented as the
              original. Airhop is independent and is not affiliated with
              permissionlesstech or the bitchat project.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              For anything not covered here, or if you need an asset that is not
              included, contact{" "}
              <TextLink href="mailto:hi@areeb.dev">hi@areeb.dev</TextLink>.
            </p>
          </Panel>
        </EnglishContent>
      </div>
    </main>
  );
}
