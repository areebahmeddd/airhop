export interface MarkdownNode {
  type: string;
  text?: string;
  href?: string;
  depth?: number;
  ordered?: boolean;
  children?: MarkdownNode[];
}

interface MarkdownImage {
  src: string;
  width: number;
  height: number;
}

export interface MarkdownModule {
  nodes: MarkdownNode[];
  images: Record<string, MarkdownImage>;
}
