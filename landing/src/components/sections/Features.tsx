import CardTexture from "@/components/ui/CardTexture";
import Chip from "@/components/ui/Chip";
import SectionHeader from "@/components/ui/SectionHeader";
import { useT, type TranslationKey } from "@/i18n";
import type { LucideIcon } from "lucide-react";
import {
  Bluetooth,
  Globe,
  KeyRound,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react";
import { motion } from "motion/react";

interface FeatureGroup {
  titleKey: TranslationKey;
  summaryKey: TranslationKey;
  span: string;
  cols: string;
  Icon: LucideIcon;
  items: { nameKey: TranslationKey; lineKey: TranslationKey }[];
}

const GROUPS: FeatureGroup[] = [
  {
    titleKey: "home.features.messaging.title",
    summaryKey: "home.features.messaging.summary",
    span: "lg:col-span-12",
    cols: "sm:grid-cols-2 lg:grid-cols-3",
    Icon: MessageCircle,
    items: [
      {
        nameKey: "home.features.messaging.dms.name",
        lineKey: "home.features.messaging.dms.line",
      },
      {
        nameKey: "home.features.messaging.groups.name",
        lineKey: "home.features.messaging.groups.line",
      },
      {
        nameKey: "home.features.messaging.location.name",
        lineKey: "home.features.messaging.location.line",
      },
      {
        nameKey: "home.features.messaging.board.name",
        lineKey: "home.features.messaging.board.line",
      },
      {
        nameKey: "home.features.messaging.files.name",
        lineKey: "home.features.messaging.files.line",
      },
      {
        nameKey: "home.features.messaging.notes.name",
        lineKey: "home.features.messaging.notes.line",
      },
      {
        nameKey: "home.features.messaging.voice.name",
        lineKey: "home.features.messaging.voice.line",
      },
      {
        nameKey: "home.features.messaging.ring.name",
        lineKey: "home.features.messaging.ring.line",
      },
      {
        nameKey: "home.features.messaging.forward.name",
        lineKey: "home.features.messaging.forward.line",
      },
    ],
  },
  {
    titleKey: "home.features.identity.title",
    summaryKey: "home.features.identity.summary",
    span: "lg:col-span-6",
    cols: "sm:grid-cols-2",
    Icon: KeyRound,
    items: [
      {
        nameKey: "home.features.identity.keys.name",
        lineKey: "home.features.identity.keys.line",
      },
      {
        nameKey: "home.features.identity.names.name",
        lineKey: "home.features.identity.names.line",
      },
      {
        nameKey: "home.features.identity.qr.name",
        lineKey: "home.features.identity.qr.line",
      },
      {
        nameKey: "home.features.identity.forward.name",
        lineKey: "home.features.identity.forward.line",
      },
      {
        nameKey: "home.features.identity.move.name",
        lineKey: "home.features.identity.move.line",
      },
      {
        nameKey: "home.features.identity.panic.name",
        lineKey: "home.features.identity.panic.line",
      },
    ],
  },
  {
    titleKey: "home.features.networking.title",
    summaryKey: "home.features.networking.summary",
    span: "lg:col-span-6",
    cols: "sm:grid-cols-2",
    Icon: Bluetooth,
    items: [
      {
        nameKey: "home.features.networking.mesh.name",
        lineKey: "home.features.networking.mesh.line",
      },
      {
        nameKey: "home.features.networking.hops.name",
        lineKey: "home.features.networking.hops.line",
      },
      {
        nameKey: "home.features.networking.wifi.name",
        lineKey: "home.features.networking.wifi.line",
      },
      {
        nameKey: "home.features.networking.lan.name",
        lineKey: "home.features.networking.lan.line",
      },
      {
        nameKey: "home.features.networking.bridge.name",
        lineKey: "home.features.networking.bridge.line",
      },
      {
        nameKey: "home.features.networking.bitchat.name",
        lineKey: "home.features.networking.bitchat.line",
      },
    ],
  },
  {
    titleKey: "home.features.internet.title",
    summaryKey: "home.features.internet.summary",
    span: "lg:col-span-7",
    cols: "sm:grid-cols-2",
    Icon: Globe,
    items: [
      {
        nameKey: "home.features.internet.nostr.name",
        lineKey: "home.features.internet.nostr.line",
      },
      {
        nameKey: "home.features.internet.relays.name",
        lineKey: "home.features.internet.relays.line",
      },
      {
        nameKey: "home.features.internet.gateway.name",
        lineKey: "home.features.internet.gateway.line",
      },
      {
        nameKey: "home.features.internet.tor.name",
        lineKey: "home.features.internet.tor.line",
      },
    ],
  },
  {
    titleKey: "home.features.optional.title",
    summaryKey: "home.features.optional.summary",
    span: "lg:col-span-5",
    cols: "sm:grid-cols-2",
    Icon: SlidersHorizontal,
    items: [
      {
        nameKey: "home.features.optional.cashu.name",
        lineKey: "home.features.optional.cashu.line",
      },
      {
        nameKey: "home.features.optional.lightning.name",
        lineKey: "home.features.optional.lightning.line",
      },
      {
        nameKey: "home.features.optional.nutzaps.name",
        lineKey: "home.features.optional.nutzaps.line",
      },
      {
        nameKey: "home.features.optional.recovery.name",
        lineKey: "home.features.optional.recovery.line",
      },
    ],
  },
];

export default function Features() {
  const T = useT();

  return (
    <section id="features" className="px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={T("home.features.eyebrow")}
          title={T("home.features.title")}
          sub={T("home.features.sub")}
        />

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-12">
          {GROUPS.map((group, gi) => (
            <motion.div
              key={group.titleKey}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.2, delay: gi * 0.04, ease: "easeOut" }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card p-6 transition-colors duration-200 hover:border-line-strong sm:p-8 ${group.span}`}
            >
              <CardTexture Icon={group.Icon} />

              <div className="relative">
                <Chip as="h3" label={T(group.titleKey)} />
                <p className="mt-3 text-[13px] leading-snug text-secondary">
                  {T(group.summaryKey)}
                </p>
              </div>
              <dl
                className={`relative mt-5 grid flex-1 gap-x-10 gap-y-4 border-t border-line pt-5 ${group.cols}`}
              >
                {group.items.map((item) => (
                  <div key={item.nameKey} className="flex flex-col gap-0.5">
                    <dt className="text-sm font-medium text-ink">
                      {T(item.nameKey)}
                    </dt>
                    <dd className="text-[13px] leading-snug text-secondary">
                      {T(item.lineKey)}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
