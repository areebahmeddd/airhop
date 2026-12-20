import { useT } from "@/i18n";

export default function SwipeHint() {
  const T = useT();

  return (
    <p
      dir="ltr"
      className="label mb-2 text-center text-[10px] font-semibold tracking-widest text-secondary lg:hidden"
    >
      <span aria-hidden="true">&#8592;</span> <bdi>{T("common.swipe")}</bdi>{" "}
      <span aria-hidden="true">&#8594;</span>
    </p>
  );
}
