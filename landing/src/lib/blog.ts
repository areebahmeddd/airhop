export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: readonly string[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "how-far-can-a-message-go",
    title: "How Far Can a Message Go?",
    description:
      "Could a text cross India on Bluetooth alone? The math on range, hops and crowds.",
    date: "2027-01-01",
    tags: ["Radio", "Mesh", "LoRa"],
  },
  {
    slug: "anatomy-of-airhop",
    title: "Anatomy of Airhop: One Message, No Internet",
    description:
      "One message from Alice to Bob through a stranger's phone, step by step.",
    date: "2026-12-21",
    tags: ["Airhop", "Mesh", "Encryption"],
  },
  {
    slug: "how-to-pay-someone-with-no-internet",
    title: "How to Pay Someone With No Internet",
    description:
      "How Bitcoin, Lightning and ecash stop a coin from being spent twice, and which one works offline.",
    date: "2026-11-21",
    tags: ["Payments", "Bitcoin", "Cashu"],
  },
  {
    slug: "staying-in-sync-without-agreeing",
    title: "Staying in Sync Without Agreeing",
    description:
      "When computers have to agree first, and when they can work alone and merge later.",
    date: "2026-11-02",
    tags: ["Distributed systems", "Consensus", "CRDTs"],
  },
  {
    slug: "who-knows-you-talked",
    title: "Who Knows You Talked?",
    description:
      "What an encrypted message still gives away, and how VPNs, Tor and mixnets hide it.",
    date: "2026-09-27",
    tags: ["Privacy", "Metadata", "Tor"],
  },
  {
    slug: "why-group-chats-are-harder-to-encrypt",
    title: "Why Group Chats Are Harder to Encrypt",
    description:
      "Four ways to encrypt a group chat, from one copy per person to MLS.",
    date: "2026-09-21",
    tags: ["Encryption", "Group chats", "MLS"],
  },
  {
    slug: "how-two-strangers-agree-on-a-secret",
    title: "How Two Strangers Agree on a Secret",
    description:
      "How WireGuard and Signal agree on a key, and how a chat becomes safe again after one is stolen.",
    date: "2026-09-19",
    updated: "2026-12-25",
    tags: ["Encryption", "Handshakes", "Post-quantum"],
  },
  {
    slug: "the-five-tools-behind-every-encrypted-app",
    title: "The Five Tools Behind Every Encrypted App",
    description:
      "What encryption, key exchange, key derivation, signatures and hashing each do.",
    date: "2026-09-18",
    updated: "2026-12-25",
    tags: ["Encryption", "Signatures", "Post-quantum"],
  },
  {
    slug: "finding-things-without-a-directory",
    title: "Finding Things Without a Directory",
    description:
      "How BitTorrent and IPFS find a file when nobody keeps a list of who has it.",
    date: "2026-09-11",
    tags: ["Peer-to-peer", "DHT", "Gossip"],
  },
  {
    slug: "how-two-laptops-find-each-other",
    title: "How Two Laptops Find Each Other",
    description:
      "How Tailscale and NetBird connect two machines that sit behind home routers.",
    date: "2026-09-05",
    tags: ["Networking", "NAT traversal", "Zero trust"],
  },
  {
    slug: "when-there-is-no-server",
    title: "When There Is No Server",
    description:
      "The four jobs a server does, and the five problems you take on without one.",
    date: "2026-08-15",
    tags: ["Peer-to-peer", "Mesh", "Distributed systems"],
  },
];

export function postPath(post: BlogPost): string {
  return `/blog/${post.slug}`;
}
