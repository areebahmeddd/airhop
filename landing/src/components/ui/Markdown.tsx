import TextLink from "@/components/ui/TextLink";
import type { MarkdownModule, MarkdownNode } from "@/lib/markdown";
import { Fragment } from "react";

type Images = MarkdownModule["images"];

function Figure({
  image,
  caption,
  images,
}: {
  image: MarkdownNode;
  caption: MarkdownNode[];
  images: Images;
}) {
  const { src, width, height } = images[image.href ?? ""];

  return (
    <figure className="my-10 md:-mx-12">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="block cursor-zoom-in overflow-hidden rounded-2xl border border-line transition-colors duration-150 hover:border-line-strong"
      >
        <img
          src={src}
          alt={image.text}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="post-image h-auto w-full"
        />
      </a>
      {caption.length > 0 ? (
        <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-mute">
          <Nodes nodes={caption} images={images} />
        </figcaption>
      ) : null}
    </figure>
  );
}

function Node({ node, images }: { node: MarkdownNode; images: Images }) {
  const { type, text, href = "", children = [] } = node;
  const content = <Nodes nodes={children} images={images} />;

  switch (type) {
    case "heading":
      return node.depth === 2 ? (
        <h2 className="mt-14 text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">
          {content}
        </h2>
      ) : (
        <h3 className="mt-10 text-lg font-semibold tracking-tight text-ink">
          {content}
        </h3>
      );
    case "paragraph": {
      const [first, ...rest] = children;
      return first?.type === "image" ? (
        <Figure image={first} caption={rest} images={images} />
      ) : (
        <p className="mt-5">{content}</p>
      );
    }
    case "list": {
      const List = node.ordered ? "ol" : "ul";
      return (
        <List
          className={`mt-5 space-y-2.5 ps-6 marker:text-mute ${node.ordered ? "list-decimal" : "list-disc"}`}
        >
          {content}
        </List>
      );
    }
    case "list_item":
      return <li className="ps-1">{content}</li>;
    case "blockquote":
      return (
        <blockquote className="my-6 rounded-e-2xl border-s-2 border-ink bg-card-subtle py-4 ps-5 pe-4 text-ink [&>p]:mt-0">
          {content}
        </blockquote>
      );
    case "code":
      return (
        <pre className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card-subtle p-4 font-mono text-[13px] leading-relaxed text-ink">
          <code>{text}</code>
        </pre>
      );
    case "codespan":
      return (
        <code className="rounded-[6px] bg-inner px-1 py-0.5 font-mono text-[0.85em] text-ink">
          {text}
        </code>
      );
    case "link":
      return <TextLink href={href}>{content}</TextLink>;
    case "strong":
      return <strong className="font-semibold text-ink">{content}</strong>;
    case "em":
      return <em>{content}</em>;
    default:
      return node.children ? content : <>{text}</>;
  }
}

function Nodes({ nodes, images }: { nodes: MarkdownNode[]; images: Images }) {
  return nodes.map((node, i) => (
    <Fragment key={i}>
      <Node node={node} images={images} />
    </Fragment>
  ));
}

export default function Markdown({ nodes, images }: MarkdownModule) {
  return (
    <div className="text-base leading-[1.75] text-secondary">
      <Nodes nodes={nodes} images={images} />
    </div>
  );
}
