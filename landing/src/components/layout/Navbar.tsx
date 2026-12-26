import ResourcesMenu from "@/components/layout/ResourcesMenu";
import PixelBird from "@/components/ui/PixelBird";
import { useT } from "@/i18n";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const T = useT();
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    function onScroll() {
      setCondensed(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-2">
      <nav
        aria-label={T("nav.aria")}
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 transition-[padding,background-color,border-color] duration-200 ease-out md:px-6 ${
          condensed
            ? "border-line bg-canvas/85 py-1.5 backdrop-blur-md"
            : "border-transparent bg-canvas py-2.5"
        }`}
      >
        <Link
          to="/"
          className="flex min-h-11 w-fit items-center gap-3 select-none"
          aria-label={T("nav.home")}
        >
          <PixelBird className="h-4 w-auto text-ink" />
          <span className="font-mono text-sm font-bold tracking-[0.34em] text-ink">
            AIRHOP
          </span>
        </Link>

        <ResourcesMenu />
      </nav>
    </header>
  );
}
