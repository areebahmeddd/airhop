import Chip from "./Chip";

export default function LeaderLabel({
  label,
  index,
  as,
}: {
  label: string;
  index?: number;
  as?: "span" | "h3";
}) {
  return (
    <div className="flex items-center gap-3">
      {index !== undefined ? (
        <span className="font-mono text-[11px] tracking-[0.1em] text-mute tabular-nums">
          {String(index).padStart(2, "0")}
        </span>
      ) : null}
      <span className="h-px flex-1 bg-line transition-colors duration-200 group-hover:bg-line-strong" />
      <Chip as={as} label={label} />
    </div>
  );
}
