function hashtag(tag: string): string {
  return `#${tag.toLowerCase().replace(/\s+/g, "-")}`;
}

export default function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-mute">
      {tags.map((tag) => (
        <li key={tag}>{hashtag(tag)}</li>
      ))}
    </ul>
  );
}
