import CardTexture from "@/components/ui/CardTexture";
import SectionHeader from "@/components/ui/SectionHeader";
import { localizedPath, useLanguage, useT } from "@/i18n";
import { SITE_URL, SPONSOR_URL } from "@/lib/links";
import { ArrowUpRight, HandCoins, Heart, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";

const DODO_PRODUCT_ID = "pdt_0NkbLWhlAvN1028Lzqwed";

function checkoutUrl(returnTo: string): string {
  return (
    `https://checkout.dodopayments.com/buy/${DODO_PRODUCT_ID}` +
    `?quantity=1&redirect_url=${encodeURIComponent(returnTo)}`
  );
}

const BUTTON_BASE =
  "group/btn inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium select-none";
const BUTTON_PRIMARY = `${BUTTON_BASE} bg-ink text-canvas transition-opacity duration-150 hover:opacity-90 active:opacity-80`;
const BUTTON_QUIET = `${BUTTON_BASE} border border-line bg-inner text-ink transition-colors duration-150 hover:border-line-strong hover:bg-hover active:bg-hover`;

function SupportLink({
  href,
  label,
  Icon,
  className,
}: {
  href: string;
  label: string;
  Icon: LucideIcon;
  className: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <Icon size={16} aria-hidden="true" />
      {label}
      <ArrowUpRight
        size={14}
        aria-hidden="true"
        className="transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
      />
    </a>
  );
}

export default function Contribute() {
  const T = useT();
  const language = useLanguage();

  return (
    <section id="support" className="px-6 py-12 md:px-10 md:py-16">
      <div className="group relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-line bg-card px-6 py-14 transition-colors duration-200 hover:border-line-strong sm:px-12 sm:py-20">
        <CardTexture Icon={Heart} />

        <div className="relative">
          <SectionHeader
            eyebrow={T("home.contribute.eyebrow")}
            title={T("home.contribute.title")}
            sub={T("home.contribute.sub")}
          />

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.25, delay: 0.05, ease: "easeOut" }}
            className="mx-auto mt-8 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
          >
            <SupportLink
              href={checkoutUrl(
                `${SITE_URL}${localizedPath(language, "/")}#support`,
              )}
              label={T("home.contribute.sponsor.donate")}
              Icon={HandCoins}
              className={BUTTON_PRIMARY}
            />
            <SupportLink
              href={SPONSOR_URL}
              label={T("home.contribute.sponsor.github")}
              Icon={Heart}
              className={BUTTON_QUIET}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
