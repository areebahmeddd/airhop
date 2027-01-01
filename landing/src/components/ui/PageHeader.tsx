import BackLink from "@/components/ui/BackLink";
import { useT } from "@/i18n";

export default function PageHeader({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
}) {
  const T = useT();

  return (
    <header className="max-w-3xl">
      <BackLink to="/" label={T("common.back_to_home")} />

      <p className="label mt-6 text-[11px] font-semibold tracking-[0.2em] text-secondary">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      {meta ? <p className="mt-2 text-sm text-secondary">{meta}</p> : null}
    </header>
  );
}
