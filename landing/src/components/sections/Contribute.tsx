import CardTexture from "@/components/ui/CardTexture";
import SectionHeader from "@/components/ui/SectionHeader";
import { useT } from "@/i18n";
import { SPONSOR_URL } from "@/lib/links";
import { ArrowUpRight, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function Contribute() {
  const T = useT();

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
            className="mt-8 flex justify-center"
          >
            <a
              href={SPONSOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-canvas transition-opacity duration-150 select-none hover:opacity-90 active:opacity-80"
            >
              <Heart size={16} aria-hidden="true" />
              {T("home.contribute.sponsor.github")}
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
