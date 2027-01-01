import { useDirection } from "@/i18n";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function BackLink({ to, label }: { to: string; label: string }) {
  const BackArrow = useDirection() === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <Link
      to={to}
      className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-secondary transition-colors duration-150 hover:text-ink"
    >
      <BackArrow
        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5"
        aria-hidden="true"
      />
      {label}
    </Link>
  );
}
