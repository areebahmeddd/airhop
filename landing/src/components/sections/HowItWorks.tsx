import CardTexture from "@/components/ui/CardTexture";
import LeaderLabel from "@/components/ui/LeaderLabel";
import SectionHeader from "@/components/ui/SectionHeader";
import SwipeHint from "@/components/ui/SwipeHint";
import { useInView } from "@/hooks/useInView";
import { useT, type TranslationKey } from "@/i18n";
import { motion } from "motion/react";
import { lazy, Suspense } from "react";

const RelayMap = lazy(() => import("./RelayMap"));

const RELAY_MAP_FALLBACK = (
  <div className="px-6 pt-5 pb-3">
    <div className="mb-2 h-4" />
    <div style={{ aspectRatio: "800 / 356" }} />
  </div>
);

const STEPS: {
  n: string;
  titleKey: TranslationKey;
  lineKey: TranslationKey;
}[] = [
  {
    n: "01",
    titleKey: "home.how.discover.title",
    lineKey: "home.how.discover.line",
  },
  { n: "02", titleKey: "home.how.relay.title", lineKey: "home.how.relay.line" },
  { n: "03", titleKey: "home.how.reach.title", lineKey: "home.how.reach.line" },
];

const LEGEND_KEYS: TranslationKey[] = [
  "home.how.legend.node",
  "home.how.legend.relay",
  "home.how.legend.bitchat",
  "home.how.legend.nostr",
];

export default function HowItWorks() {
  const T = useT();
  const { ref: meshRef, inView: meshInView } =
    useInView<HTMLDivElement>("-60px");
  const { ref: relayMapRef, inView: relayMapInView } =
    useInView<HTMLDivElement>();

  const ink = "var(--dg-ink)";
  const mute = "var(--dg-mute)";
  const line = "var(--dg-line)";
  const fill = "var(--dg-fill)";
  const relay = "var(--relay)";

  return (
    <section id="how-it-works" className="px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={T("home.how.eyebrow")}
          title={T("home.how.title")}
          sub={T("home.how.sub")}
        />

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.2, delay: i * 0.05, ease: "easeOut" }}
              className="group relative flex min-h-[228px] flex-col overflow-hidden rounded-2xl border border-line bg-card p-6 transition-colors duration-200 hover:border-line-strong"
            >
              <CardTexture numeral={step.n} />

              <div className="relative mt-auto">
                <LeaderLabel as="h3" label={T(step.titleKey)} />
              </div>

              <p className="relative mt-3 text-sm leading-relaxed text-secondary">
                {T(step.lineKey)}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="mx-auto mt-4 max-w-6xl select-none"
        >
          <SwipeHint />

          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            <div className="border-b border-line px-6 py-3 select-none">
              <p className="label text-[10px] font-bold tracking-widest text-secondary">
                <span aria-hidden="true">&#9679;</span> {T("home.how.diagram")}
              </p>
            </div>

            <div
              ref={meshRef}
              role="group"
              aria-label={T("home.how.diagram")}
              tabIndex={0}
              className="overflow-x-auto p-6 [contain:layout] focus-visible:-outline-offset-2! sm:p-8"
              dir="ltr"
            >
              <svg
                width="850"
                height="380"
                viewBox="0 0 850 380"
                className="mx-auto block"
                lang="en"
                aria-hidden="true"
              >
                <style>{`
                  @keyframes bleForward { to { stroke-dashoffset: -32; } }
                  @keyframes bleReturn { to { stroke-dashoffset: 20; } }
                  @keyframes bleHop { from { opacity: 1; } to { opacity: 1; transform: translateX(188px); } }
                  .ble-f { animation: bleForward 4.8s linear; }
                  .ble-r { animation: bleReturn 4s linear; }
                  .ble-hop { animation: bleHop 1.8s linear 2; }
                `}</style>

                <path
                  d="M 191,184 H 379"
                  fill="none"
                  stroke={ink}
                  strokeWidth="2"
                  strokeDasharray="5 3"
                  className={meshInView ? "ble-f" : undefined}
                />
                <path
                  d="M 191,196 H 379"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                  strokeDasharray="3 7"
                  className={meshInView ? "ble-r" : undefined}
                />
                <path
                  d="M 471,184 H 659"
                  fill="none"
                  stroke={ink}
                  strokeWidth="2"
                  strokeDasharray="5 3"
                  className={meshInView ? "ble-f" : undefined}
                />
                <path
                  d="M 471,196 H 659"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                  strokeDasharray="3 7"
                  className={meshInView ? "ble-r" : undefined}
                />

                <circle
                  cx="191"
                  cy="184"
                  r="3.5"
                  fill={ink}
                  opacity="0"
                  className={meshInView ? "ble-hop" : undefined}
                />
                <circle
                  cx="471"
                  cy="184"
                  r="3.5"
                  fill={ink}
                  opacity="0"
                  className={meshInView ? "ble-hop" : undefined}
                  style={{ animationDelay: "0.9s" }}
                />

                <line
                  x1="94"
                  y1="83"
                  x2="128"
                  y2="154"
                  stroke={line}
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />
                <line
                  x1="425"
                  y1="72"
                  x2="425"
                  y2="150"
                  stroke={line}
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />
                <line
                  x1="756"
                  y1="83"
                  x2="722"
                  y2="154"
                  stroke={relay}
                  strokeWidth="1.5"
                  strokeDasharray="2 4"
                  opacity="0.7"
                />
                <line
                  x1="190"
                  y1="292"
                  x2="161"
                  y2="227"
                  stroke={line}
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />
                <line
                  x1="660"
                  y1="292"
                  x2="689"
                  y2="227"
                  stroke={line}
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />

                <rect
                  x="199"
                  y="148"
                  width="172"
                  height="18"
                  rx="2"
                  fill={fill}
                  stroke={line}
                  strokeWidth="1"
                />
                <text
                  x="285"
                  y="161"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                  fill={mute}
                >
                  &#9670; BLE RELAY (UP TO 7 HOPS)
                </text>

                <circle
                  cx="85"
                  cy="65"
                  r="20"
                  fill={fill}
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <circle
                  cx="85"
                  cy="58"
                  r="5"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <path
                  d="M 78,68 Q 78,66 85,66 Q 92,66 92,68"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                <circle
                  cx="425"
                  cy="52"
                  r="20"
                  fill={fill}
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <circle
                  cx="425"
                  cy="45"
                  r="5"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <path
                  d="M 418,55 Q 418,53 425,53 Q 432,53 432,55"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <text
                  x="425"
                  y="88"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                  fill={mute}
                >
                  RELAY
                </text>

                <text
                  x="765"
                  y="28"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                  fontWeight="bold"
                  fill={relay}
                >
                  NOSTR (ONLINE)
                </text>
                <circle
                  cx="765"
                  cy="65"
                  r="20"
                  fill={fill}
                  stroke={relay}
                  strokeWidth="1.5"
                />
                <circle cx="765" cy="70" r="2" fill={relay} />
                <path
                  d="M 758,64 A 10,10 0 0 1 772,64"
                  fill="none"
                  stroke={relay}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 753,58 A 17,17 0 0 1 777,58"
                  fill="none"
                  stroke={relay}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.55"
                />

                <circle
                  cx="198"
                  cy="310"
                  r="20"
                  fill={fill}
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <circle
                  cx="198"
                  cy="303"
                  r="5"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <path
                  d="M 191,313 Q 191,311 198,311 Q 205,311 205,313"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <text
                  x="198"
                  y="346"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                  fill={mute}
                >
                  CONTACT
                </text>

                <circle
                  cx="652"
                  cy="310"
                  r="20"
                  fill={fill}
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <circle
                  cx="652"
                  cy="303"
                  r="5"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                />
                <path
                  d="M 645,313 Q 645,311 652,311 Q 659,311 659,313"
                  fill="none"
                  stroke={mute}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {(
                  [
                    { cx: 145, label: "Node 1" },
                    { cx: 425, label: "Node 2" },
                    { cx: 705, label: "Node 3" },
                  ] as { cx: number; label: string }[]
                ).map(({ cx, label }) => (
                  <g key={cx}>
                    <circle
                      cx={cx}
                      cy="190"
                      r="40"
                      fill={fill}
                      stroke={ink}
                      strokeWidth="2"
                    />
                    <circle
                      cx={cx}
                      cy="190"
                      r="37"
                      fill="none"
                      stroke={line}
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <rect
                      x={cx - 11}
                      y="173"
                      width="22"
                      height="34"
                      rx="2.5"
                      fill="none"
                      stroke={ink}
                      strokeWidth="1.8"
                    />
                    <circle
                      cx={cx}
                      cy="202"
                      r="2"
                      fill="none"
                      stroke={ink}
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y="248"
                      textAnchor="middle"
                      fontSize="12"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                      fontWeight="bold"
                      fill={ink}
                    >
                      {label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-line border-t border-line select-none sm:grid-cols-4 sm:divide-y-0 max-sm:[&>:nth-child(2)]:border-e-0 max-sm:[&>:nth-child(3)]:border-b-0">
              <div className="mono flex items-center justify-center gap-2.5 px-4 py-4 text-[11px] text-secondary">
                <span className="h-3 w-3 shrink-0 rounded-full border-2 border-ink bg-card" />
                <span>{T(LEGEND_KEYS[0])}</span>
              </div>
              <div className="mono flex items-center justify-center gap-2.5 px-4 py-4 text-[11px] text-secondary">
                <svg
                  width="32"
                  height="8"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="4"
                    x2="32"
                    y2="4"
                    stroke={ink}
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                </svg>
                <span>{T(LEGEND_KEYS[1])}</span>
              </div>
              <div className="mono flex items-center justify-center gap-2.5 px-4 py-4 text-[11px] text-secondary">
                <svg
                  width="32"
                  height="8"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="4"
                    x2="32"
                    y2="4"
                    stroke={mute}
                    strokeWidth="1.5"
                    strokeDasharray="3 7"
                  />
                </svg>
                <span>{T(LEGEND_KEYS[2])}</span>
              </div>
              <div className="mono flex items-center justify-center gap-2.5 px-4 py-4 text-[11px] text-secondary">
                <svg
                  width="32"
                  height="8"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="4"
                    x2="32"
                    y2="4"
                    stroke={relay}
                    strokeWidth="1.5"
                    strokeDasharray="2 4"
                    opacity="0.7"
                  />
                </svg>
                <span>{T(LEGEND_KEYS[3])}</span>
              </div>
            </div>
          </div>

          <div
            ref={relayMapRef}
            className="mt-4 overflow-hidden rounded-2xl border border-line bg-card"
          >
            {relayMapInView ? (
              <Suspense fallback={RELAY_MAP_FALLBACK}>
                <RelayMap />
              </Suspense>
            ) : (
              RELAY_MAP_FALLBACK
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
