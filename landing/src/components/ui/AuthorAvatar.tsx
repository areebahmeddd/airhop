import { AUTHOR_NAME } from "@/lib/links";

const INITIALS = AUTHOR_NAME.split(" ")
  .map((word) => word[0])
  .join("");

export default function AuthorAvatar() {
  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-inner font-mono text-xs font-semibold text-ink select-none"
      aria-hidden="true"
    >
      {INITIALS}
    </span>
  );
}
