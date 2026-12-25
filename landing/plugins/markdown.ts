import { lexer, type Token } from "marked";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";
import type { MarkdownNode } from "../src/lib/markdown.ts";

const SUPPORTED = new Set([
  "blockquote",
  "code",
  "codespan",
  "em",
  "escape",
  "heading",
  "image",
  "link",
  "list",
  "list_item",
  "paragraph",
  "space",
  "strong",
  "text",
]);

type LooseToken = Token & {
  text?: string;
  href?: string;
  depth?: number;
  ordered?: boolean;
  tokens?: Token[];
  items?: Token[];
};

function toNodes(tokens: Token[], images: Set<string>): MarkdownNode[] {
  return tokens.flatMap((token) => {
    if (!SUPPORTED.has(token.type)) {
      throw new Error(`markdown: unsupported "${token.type}": ${token.raw}`);
    }
    if (token.type === "space") return [];

    const { type, text, href, depth, ordered, tokens, items } =
      token as LooseToken;
    if (type === "image") {
      if (href) images.add(href);
      return [{ type, text, href }];
    }
    const nested = tokens ?? items;
    const children = nested && toNodes(nested, images);
    return [
      {
        type,
        text: children ? undefined : text,
        href,
        depth,
        ordered,
        children,
      },
    ];
  });
}

async function pngSize(file: string) {
  const header = (await readFile(file)).subarray(0, 24);
  if (header.toString("latin1", 12, 16) !== "IHDR") {
    throw new Error(`markdown: ${file} is not a PNG`);
  }
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

export function markdown(): Plugin {
  return {
    name: "airhop-markdown",
    async transform(source, id) {
      if (!id.endsWith(".md")) return null;

      const found = new Set<string>();
      const nodes = toNodes(lexer(source), found);
      const hrefs = [...found];
      const sizes = await Promise.all(
        hrefs.map((href) => pngSize(path.join(path.dirname(id), href))),
      );
      const imports = hrefs.map(
        (href, i) => `import image${i} from ${JSON.stringify(`./${href}`)};`,
      );
      const images = hrefs.map(
        (href, i) =>
          `${JSON.stringify(href)}: { src: image${i}, width: ${sizes[i].width}, height: ${sizes[i].height} },`,
      );

      return {
        code: [
          ...imports,
          `export const nodes = ${JSON.stringify(nodes)};`,
          `export const images = { ${images.join(" ")} };`,
        ].join("\n"),
        map: null,
      };
    },
  };
}
