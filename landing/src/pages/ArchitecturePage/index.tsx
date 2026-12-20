import EnglishContent from "@/components/ui/EnglishContent";
import PageHeader from "@/components/ui/PageHeader";
import TextLink from "@/components/ui/TextLink";
import { useSEO } from "@/hooks/useSEO";
import {
  formatDate,
  useLanguage,
  useT,
  type LanguageCode,
  type Translator,
} from "@/i18n";
import {
  AUTHOR_NAME,
  CLI_URL,
  FIRMWARE_URL,
  REPO_LINKS,
  REPO_URL,
} from "@/lib/links";
import { canonicalUrl, LAST_UPDATED, SEO } from "@/lib/seo";
import { useEffect, useMemo, useState } from "react";
import {
  FloodPropagation,
  Fragmentation,
  GiftWrap,
  GossipSync,
  IdentityTree,
  InternetGateway,
  LiveVideoPath,
  MeshBridge,
  ModuleMap,
  NoiseHandshake,
  PacketFrame,
  PresenceStates,
  ProtectionStack,
  RoomTypes,
  RouterLadder,
  SystemOverview,
  VoiceBurst,
  WalletStates,
} from "./diagrams";

const CODE = "rounded-[6px] bg-inner px-1 py-0.5 text-[0.85em] text-ink";

const TOC = [
  {
    act: "Orientation",
    items: [
      { id: "overview", label: "One canvas" },
      { id: "message", label: "Follow one message" },
      { id: "concepts", label: "Concepts" },
    ],
  },
  {
    act: "The system",
    items: [
      { id: "identity", label: "Identity" },
      { id: "transports", label: "Transports" },
      { id: "mesh", label: "The mesh" },
      { id: "lifecycle", label: "Status and lifecycle" },
      { id: "encryption", label: "Encryption" },
      { id: "rooms", label: "Rooms" },
      { id: "attachments", label: "Attachments" },
      { id: "voice", label: "Live voice" },
      { id: "video", label: "Live video" },
    ],
  },
  {
    act: "Beyond the mesh",
    items: [
      { id: "bridge", label: "The internet layer" },
      { id: "tor", label: "The onion router" },
    ],
  },
  {
    act: "Optional features",
    items: [
      { id: "wallet", label: "The wallet" },
      { id: "defaults", label: "Off until you turn it on" },
    ],
  },
  {
    act: "For developers",
    items: [
      { id: "modules", label: "Module map" },
      { id: "wire", label: "Wire format" },
      { id: "threat", label: "Threat model" },
    ],
  },
];

const SECTION_IDS = TOC.flatMap((g) => g.items.map((i) => i.id));

function useActiveSection(): string {
  const [active, setActive] = useState(SECTION_IDS[0]);

  useEffect(() => {
    const seen = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          seen.set(entry.target.id, entry.isIntersecting);
        const current = SECTION_IDS.find((id) => seen.get(id));
        if (current !== undefined) setActive(current);
      },
      { rootMargin: "-88px 0px -65% 0px" },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el !== null) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

function C({ children }: { children: React.ReactNode }) {
  return <code className={CODE}>{children}</code>;
}

function NUT({ n }: { n: string }) {
  return (
    <TextLink
      href={`https://github.com/cashubtc/nuts/blob/main/legacy/${n}.md`}
    >
      NUT-{n}
    </TextLink>
  );
}

function NIP({ n }: { n: string }) {
  return (
    <TextLink
      href={`https://github.com/nostr-protocol/nips/blob/master/${n}.md`}
    >
      NIP-{n}
    </TextLink>
  );
}

function Section({
  id,
  eyebrow,
  title,
  lede,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-t border-line pt-12 first:border-t-0 first:pt-0"
    >
      <div className="font-mono text-[10px] font-semibold tracking-[0.25em] text-mute uppercase">
        {eyebrow}
      </div>
      <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {title}
      </h2>
      {lede && (
        <p className="mt-3 text-sm leading-relaxed text-secondary">{lede}</p>
      )}
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-secondary">
        {children}
      </div>
    </section>
  );
}

function Figure({
  caption,
  children,
}: {
  caption: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-7">
      <div className="rounded-2xl border border-line bg-card-subtle p-4">
        <div className="overflow-x-auto [contain:layout]">
          <div className="min-w-[680px]">{children}</div>
        </div>
      </div>
      <figcaption className="mt-2 font-mono text-[11px] leading-relaxed text-mute">
        {caption}
      </figcaption>
    </figure>
  );
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-line bg-card [contain:layout]">
      <table className="w-full min-w-[560px] border-collapse text-start">
        <thead>
          <tr className="border-b border-line bg-card-subtle">
            {head.map((h) =>
              h === "" ? (
                <td key={h} />
              ) : (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-3 text-start font-mono text-[10px] font-semibold tracking-[0.14em] text-secondary uppercase"
                >
                  {h}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-b-0">
              {r.map((cell, j) =>
                j === 0 ? (
                  <th
                    key={j}
                    scope="row"
                    className="px-4 py-3 text-start align-top text-[13px] leading-relaxed font-medium text-ink"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={j}
                    className="px-4 py-3 align-top text-[13px] leading-relaxed text-secondary"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Note({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-6 rounded-e-2xl border-s-2 border-ink bg-card-subtle py-4 ps-5 pe-4">
      <div className="font-mono text-[10px] font-semibold tracking-[0.18em] text-mute uppercase">
        {label}
      </div>
      <div className="mt-2 text-[13px] leading-relaxed text-secondary">
        {children}
      </div>
    </div>
  );
}

function articleSchema(T: Translator, language: LanguageCode) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: T("seo.architecture.headline"),
    description: T("seo.architecture.summary"),
    dateModified: LAST_UPDATED,
    author: { "@type": "Person", name: AUTHOR_NAME },
    url: canonicalUrl(language, "/architecture"),
    inLanguage: "en",
  };
}

export default function ArchitecturePage() {
  const T = useT();
  const language = useLanguage();
  const active = useActiveSection();
  const schema = useMemo(
    () => JSON.stringify(articleSchema(T, language)).replace(/</g, "\\u003c"),
    [T, language],
  );

  useSEO(SEO["/architecture"]);

  return (
    <main id="main-content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />

      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <PageHeader
          eyebrow={T("page.architecture.eyebrow")}
          title={T("page.architecture.title")}
          meta={T("common.last_updated", {
            date: formatDate(language, LAST_UPDATED),
          })}
        />

        <EnglishContent className="mt-14 lg:grid lg:grid-cols-[176px_1fr] lg:gap-14">
          <nav
            aria-label={T("page.architecture.toc")}
            className="mb-12 lg:mb-0"
          >
            <div className="no-scrollbar -mx-1 px-1 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <div className="label text-[10px] font-semibold tracking-[0.18em] text-mute">
                {T("page.architecture.toc")}
              </div>
              <ul className="mt-2.5 space-y-3">
                {TOC.map((group) => (
                  <li key={group.act}>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-ink uppercase">
                      {group.act}
                    </div>
                    <ul className="mt-1 border-s border-line">
                      {group.items.map((item) => {
                        const isActive = item.id === active;
                        return (
                          <li key={item.id} className="-ms-px">
                            <a
                              href={`#${item.id}`}
                              aria-current={isActive ? "true" : undefined}
                              className={`block border-s py-1 ps-3 text-[13px] leading-4 transition-colors ${
                                isActive
                                  ? "border-ink font-medium text-ink"
                                  : "border-transparent text-secondary hover:border-line-strong hover:text-ink"
                              }`}
                            >
                              {item.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="min-w-0 space-y-14">
            <Section
              id="overview"
              eyebrow="Orientation · 1"
              title="The whole thing on one canvas"
              lede="Airhop is a protocol written almost entirely in TypeScript, wrapped in the smallest native shell the operating systems will accept. Everything below is a zoom into one region of this picture."
            >
              <Figure caption="The app in three columns: what runs on your phone, what carries a message off it, and who that reaches. Only the Nostr and mint rows need the internet.">
                <SystemOverview />
              </Figure>

              <p>
                Everything follows from one split. The whole protocol, every
                packet, every handshake, every routing decision, lives in{" "}
                <C>src/core/</C> as pure TypeScript with no native imports. The
                Bluetooth code in Swift and Kotlin does four things: advertise,
                scan, hand raw bytes up, and write raw bytes out.{" "}
                <strong className="text-ink">
                  It has no concept of a packet.
                </strong>{" "}
                The rest of the native side (the other radios, the audio and
                video encoders, Tor) is just as blind to the protocol.
              </p>
              <p>
                That constraint buys two things. The entire protocol is testable
                in CI without a phone, which is why thousands of tests can cover
                the wire format, the handshakes and whole multi-device scenarios
                before a radio is ever involved. And a bug fixed in gossip sync
                is fixed on both platforms at once, because there is only one
                implementation of it.
              </p>
            </Section>

            <Section
              id="message"
              eyebrow="Orientation · 2"
              title="Follow one message"
              lede="You type something in a direct message and press send. From there one function picks a tier, and it is the only part of the system that gets to make that choice."
            >
              <Figure
                caption={
                  <>
                    The three tiers{" "}
                    <TextLink
                      href={`${REPO_URL}/blob/main/src/services/mesh-service.ts`}
                    >
                      mesh-service.ts
                    </TextLink>{" "}
                    walks for every direct message. Each tier is tried in order
                    and the first one that can carry the message wins. A mesh
                    send with no delivery receipt after 4 seconds also goes over
                    Nostr, and so does one whose handshake has not answered
                    within 34 seconds. Whichever tier carries it, every direct
                    message also waits in the outbox for up to a week, until a
                    delivery receipt clears it.
                  </>
                }
              >
                <RouterLadder />
              </Figure>

              <p>
                Reachability is not a guess. The router keeps a live registry of
                peers with two different expiry windows, because a directly
                connected radio link and a peer heard about second-hand are not
                the same kind of knowledge.
              </p>

              <Table
                head={["Peer kind", "Expiry", "Why"]}
                rows={[
                  [
                    "Direct",
                    "45 seconds",
                    "1.5 times the longest announce gap of 30 seconds, so a peer that is still there cannot expire between two announces. Close to bitchat's retention window.",
                  ],
                  [
                    "Mesh",
                    "60 seconds",
                    "Learned from a relayed ANNOUNCE. Multi-hop packets arrive late, so the window has to be generous.",
                  ],
                ]}
              />

              <p>
                Two things the diagram cannot show.{" "}
                <strong className="text-ink">
                  A peer several hops away still gets a Noise session.
                </strong>{" "}
                With none open, the first message starts a handshake addressed
                to them, flooded across the mesh like any directed packet, and
                goes out the moment it completes. Between two Airhop phones the
                Double Ratchet then runs inside that session.
              </p>
              <p>
                The second is size. A direct message holds at most 255 bytes of
                text, and the composer counts down to it, because the Noise
                session, Nostr and a courier all carry one bitchat
                PrivateMessagePacket and bitchat cannot parse a split one. An
                ecash token with its proofs runs past that, so a token in a
                queued message can only go by the Double Ratchet between two
                Airhop phones, and the app says so.
              </p>

              <Note label="The choice is automatic">
                <strong className="text-ink">
                  Airhop picks a tier for you on every message,
                </strong>{" "}
                and picks again on the next one, because peers move in and out
                of range between the two. There is one send button and the
                ladder runs underneath it, so a message carried by courier and
                one that went over Wi-Fi look identical to whoever sent it.
              </Note>
            </Section>

            <Section
              id="concepts"
              eyebrow="Orientation · 3"
              title="Concepts"
              lede="This page draws on Bluetooth LE, the Noise protocol family, Nostr and Cashu. Most readers know one or two of them, so every term below comes with what it means and what it does here."
            >
              <h3 className="pt-2 text-base font-bold text-ink">
                Radio and mesh
              </h3>
              <Table
                head={["Concept", "What it is", "In Airhop"]}
                rows={[
                  [
                    "BLE",
                    "Low-power Bluetooth. Devices announce and listen in short bursts instead of holding a connection open",
                    "The default transport: no internet, no network, and it works across iOS and Android",
                  ],
                  [
                    "GATT central and peripheral",
                    "The scanning role and the advertising role",
                    "Every phone runs both at once, which is what makes this a mesh and not a star",
                  ],
                  [
                    "Flooding",
                    "Rebroadcasting to everyone in range instead of routing along one chosen path",
                    "The default, because a mesh of strangers cannot agree on a map",
                  ],
                  [
                    "TTL",
                    "A hop budget stamped on a packet, reduced by one at each relay",
                    "At most 7, lower in a crowd, and the packet stops when it runs out",
                  ],
                  [
                    "LRU cache",
                    "A fixed-size cache that discards whatever was used least recently",
                    "1000 packet IDs over a 5 minute window, so a looped copy is dropped instead of forwarded",
                  ],
                  [
                    "Golomb-Coded Set",
                    "A compressed probabilistic set, smaller than a Bloom filter",
                    "Packs the newest ~350 packet IDs into about 400 bytes so two phones can compare histories cheaply",
                  ],
                  [
                    "Store-and-forward",
                    "Holding a message until a route to the recipient appears",
                    "Courier envelopes: a carrier holds 40 at most, each for 24 hours",
                  ],
                  [
                    "TLV",
                    "Type-length-value, a self-describing byte layout that older readers can skip past",
                    "ANNOUNCE payloads, file transfers and courier envelopes",
                  ],
                ]}
              />

              <h3 className="pt-2 text-base font-bold text-ink">
                Cryptography
              </h3>
              <Table
                head={["Concept", "What it is", "In Airhop"]}
                rows={[
                  [
                    "Ed25519",
                    "A signature scheme",
                    "Signs what you post. Every phone checks it before showing anything, and checks announces, public posts, files, voice, video and departures before relaying them too",
                  ],
                  [
                    "X25519",
                    "Diffie-Hellman key agreement on Curve25519",
                    "The key exchange inside both Noise patterns",
                  ],
                  [
                    "AEAD",
                    "Encryption that also detects tampering",
                    "ChaCha20-Poly1305, and XChaCha20-Poly1305 where a longer nonce is safer",
                  ],
                  [
                    "HKDF",
                    "Derives many keys from one secret, deterministically",
                    "Turns the signing key into the Nostr identity. Per-cell identities use HMAC-SHA256, also keyed from the signing key",
                  ],
                  [
                    "Noise XX",
                    "A handshake where both sides prove who they are",
                    "Live direct-message sessions, and the reason bitchat and Airhop can talk",
                  ],
                  [
                    "Noise X",
                    "A one-way handshake, sender to recipient, with no reply",
                    "Sealing a courier envelope, or an internet DM between Airhop phones, to someone who is not there to answer",
                  ],
                  [
                    "Forward secrecy",
                    "Past messages stay unreadable even if a key leaks later",
                    "Noise XX gives it once per session, Double Ratchet gives it once per message",
                  ],
                  [
                    "Prekey",
                    "A public key handed out ahead of time and deleted once used",
                    "Broadcast over the mesh as 0x24, so mail left for someone who is away is forward-secret whenever a bundle under a week old is known. Internet DMs between Airhop phones use prekeys handed over privately inside the conversation",
                  ],
                ]}
              />

              <h3 className="pt-2 text-base font-bold text-ink">Nostr</h3>
              <Table
                head={["Concept", "What it is", "In Airhop"]}
                rows={[
                  [
                    "Relay",
                    "A simple server that accepts signed events and hands them out again",
                    "Over 300 independent ones, several queried at once, and none of them ours",
                  ],
                  [
                    "Event kind",
                    "A number declaring what an event is for",
                    "Every one Airhop uses is listed in the internet layer section",
                  ],
                  [
                    "secp256k1",
                    "The elliptic curve Bitcoin and Nostr both use",
                    "Your Nostr identity, derived from the signing key, never stored on its own",
                  ],
                  [
                    "Gift wrap",
                    "Nested encryption that hides who sent a message and what it says",
                    "Every internet DM, so a relay operator sees only ciphertext from a throwaway key, plus the recipient's key it delivers to",
                  ],
                  [
                    "Rumor",
                    "The innermost event, left unsigned",
                    "Only the seal around it is signed by you, so the message itself cannot be reposted as a signed note of yours",
                  ],
                  [
                    "Geohash",
                    "Coordinates encoded as a short string, which gets coarser as you shorten it",
                    "Scopes location channels, and presence is only broadcast at precision 5 or coarser",
                  ],
                ]}
              />

              <h3 className="pt-2 text-base font-bold text-ink">Payments</h3>
              <Table
                head={["Concept", "What it is", "In Airhop"]}
                rows={[
                  [
                    "Chaumian ecash",
                    "Bearer tokens a mint signs without being able to see what it signed",
                    "The mint cannot connect the coins it issued to the coins it later redeems",
                  ],
                  [
                    "Blind signature",
                    "The mechanism that makes the above possible",
                    "Why a mint can hold your bitcoin without learning who you pay",
                  ],
                  [
                    "DLEQ",
                    "A proof that a signature really came from a particular key",
                    "Lets a phone with no internet confirm a coin is genuine, though never that it is unspent",
                  ],
                  [
                    "P2PK",
                    "Locking a coin so only one public key can spend it",
                    "Nutzaps, so the payment event can be public while the money stays private",
                  ],
                  [
                    "bolt11",
                    "The Lightning invoice format",
                    "How value moves in and out through a mint, over the internet",
                  ],
                  [
                    "BIP-39",
                    "Twelve words that encode a seed",
                    "The recovery phrase. Created when the wallet is first set up so every coin is derived from it; backup counts as on once you have viewed the words, and as safe once you prove you wrote them down",
                  ],
                ]}
              />
            </Section>

            <Section
              id="identity"
              eyebrow="The system · 4"
              title="Identity"
              lede="There is no account, no server that knows you exist, and nothing to sign up for. Your identity is two key pairs generated on your phone the first time you open the app."
            >
              <Figure caption="Two roots, with your name, Nostr identity and location identities derived from them. No phone number, email or registration anywhere in the chain. The wallet keeps keys of its own.">
                <IdentityTree />
              </Figure>

              <p>
                The Nostr key is{" "}
                <strong className="text-ink">derived, not separate</strong>.
                Nostr uses{" "}
                <TextLink href="https://en.bitcoin.it/wiki/Secp256k1">
                  secp256k1
                </TextLink>{" "}
                and the signing key is{" "}
                <TextLink href="https://ed25519.cr.yp.to">Ed25519</TextLink>, so
                the two cannot be the same key. Running the signing key through{" "}
                <TextLink href="https://datatracker.ietf.org/doc/html/rfc5869">
                  HKDF
                </TextLink>{" "}
                with the label <C>airhop-nostr-key-v1</C> yields one stable
                Nostr identity: the same keys always give the same one, so it
                moves with them to a new phone, without linking to anything
                real.
              </p>
              <p>
                Location channels go one step further and derive a fresh
                secp256k1 identity per geohash cell. Reading one cell therefore
                cannot be correlated with reading another. Posting can: a post
                carries your display name, and one sent where you stand also
                goes over Bluetooth under your mesh key.
              </p>

              <Table
                head={["Secret", "Where it is stored", "Survives reinstall?"]}
                rows={[
                  [
                    "Noise static private key",
                    <>
                      <TextLink href="https://developer.apple.com/documentation/security/storing-keys-in-the-keychain">
                        Keychain
                      </TextLink>{" "}
                      /{" "}
                      <TextLink href="https://developer.android.com/privacy-and-security/keystore">
                        Keystore
                      </TextLink>
                    </>,
                    "No",
                  ],
                  ["Ed25519 signing private key", "Keychain / Keystore", "No"],
                  ["One-time prekey private keys", "Keychain / Keystore", "No"],
                  [
                    "Internet DM prekey private keys",
                    "Keychain / Keystore",
                    "No",
                  ],
                  [
                    "Wallet AES-256 key and nutzap key",
                    "Keychain / Keystore",
                    "No",
                  ],
                  [
                    "Recovery phrase",
                    "Keychain / Keystore",
                    "No, unless you wrote it down",
                  ],
                  ["Cashu proofs", "MMKV, AES-256 encrypted", "No"],
                  [
                    "Message history",
                    "MMKV, protected by OS disk encryption",
                    "No",
                  ],
                ]}
              />

              <p>
                Display names are not chosen and cannot be registered. The peer
                ID is <C>hex(SHA-256(noiseStaticPub)).slice(0, 16)</C>, and the
                display name is a deterministic function of its first 2 bytes,
                so <C>swift-falcon-6925</C> is a label for a key, not proof of
                one. There are only 65,536 such names, and anyone can generate
                keys until one matches. To bind a name to a person you actually
                know, scan their QR code: the card carries their real public
                keys, and the peer ID is checked against the Noise key it claims
                to derive from.
              </p>
              <p>
                Your generated display name is fixed after setup, so it stays
                stable. Once either person holds the other's keys, they may
                assign the other a local nickname for their conversations. It
                changes only the local display label, never the cryptographic
                identity.
              </p>
              <h3 className="pt-2 text-base font-bold text-ink">
                Moving to a new phone
              </h3>
              <p>
                Airhop keeps your identity and app data on the phone. There is
                no cloud backup. To move to a new phone, the new phone shows a
                QR code and the old phone scans it after its biometric or
                passcode check. The phones then connect over the same Wi-Fi or a
                hotspot, with no internet or server involved.
              </p>
              <p>
                An encrypted Noise XX handshake is tied to the QR code, and both
                phones then show the same six words. Nothing moves until you
                confirm they match on the new phone, so a third device that read
                the code is turned away. The identity keys, contacts, groups,
                rooms, chat history, outbox and wallet move to the new phone.
                The keys stay the same, so the peer ID, name and safety codes do
                too. Media files, prekeys and live session state do not move.
                Once the new phone confirms the transfer, the old phone erases
                its keys and local data.
              </p>
            </Section>

            <Section
              id="transports"
              eyebrow="The system · 5"
              title="Transports"
              lede="Five ways a message can move. Bluetooth is the default because it needs nothing: no internet, no router, no setup. The others each cover a case Bluetooth cannot."
            >
              <Table
                head={[
                  "",
                  "BLE mesh",
                  "LAN (mDNS + TCP)",
                  "Wi-Fi Aware",
                  "Nostr relays",
                  "Courier",
                ]}
                rows={[
                  [
                    "Carries",
                    "Everything, including live voice and video",
                    "Everything BLE carries",
                    "Everything BLE carries, same platform only",
                    "DMs, private groups and channels, location channels",
                    "Sealed DM text, 255 bytes per message",
                  ],
                  [
                    "Needs internet",
                    "No",
                    "No, but everyone must be on one network",
                    "No",
                    "Yes",
                    "No",
                  ],
                  ["iPhone to Android", "Yes", "Yes", "No", "Yes", "Yes"],
                  [
                    "Range",
                    "30 to 50 m indoors, up to 100 m line of sight, per hop",
                    "Wherever the network reaches",
                    "~30 m",
                    "Global",
                    "Wherever the carrier walks",
                  ],
                  [
                    "Max hops",
                    "7",
                    "7, shared with Bluetooth",
                    "7, shared with Bluetooth",
                    "1",
                    "4 carriers per round, 24 h per copy",
                  ],
                  [
                    "Speed",
                    "~18 KiB/s to one peer, ~15 KiB/s to a channel",
                    "Network speed, no radio pacing",
                    "Link speed, no radio pacing",
                    "Not used for files",
                    "Not used for files",
                  ],
                  [
                    "Latency per hop",
                    "10 to 220 ms, randomized to avoid collisions",
                    "Network round trip",
                    "Link round trip",
                    "Relay round trip, more over Tor",
                    "Whenever the carrier meets the recipient",
                  ],
                ]}
              />

              <h3 className="pt-2 text-base font-bold text-ink">Bluetooth</h3>
              <p>
                Every phone scans and advertises at once, so two phones in range
                find each other with nobody in the middle. A message hops from
                phone to phone up to 7 times, which is how a room becomes a
                mesh. It works in a field, a basement, a blackout. The cost is
                speed: a BLE write is small, and the stack drops writes handed
                over faster than it can send them, so fragments are paced apart.
                Fragments stay Bluetooth-sized on every transport, because the
                receiver reassembles by index and the next hop may be Bluetooth
                again.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">
                Local network
              </h3>
              <p>
                Two phones on the same router can reach each other over that
                network instead of over the radio. A phone hotspot is a router
                too: turn one on, let the others join, and the group has a
                network with no internet behind it. Phones find each other with{" "}
                <TextLink href="https://en.wikipedia.org/wiki/Multicast_DNS">
                  mDNS
                </TextLink>{" "}
                and talk over ordinary TCP, carrying the same packet frames
                Bluetooth carries. A socket has its own flow control, so nothing
                is paced. Being plain IP, it does not care which phone you own:
                this is the path that joins an iPhone to an Android without the
                internet.
              </p>
              <p>
                It shines where Bluetooth struggles but a network already
                exists, like a ship with steel between decks, or a home or
                office network. Venue Wi-Fi, such as a hotel or conference
                network, is its weak spot. Where a network hides phones from
                discovery but lets them connect, two that have already talked
                hand each other their address inside their session and connect
                directly; where it blocks phones from reaching each other at
                all, which nothing announces in advance, the mesh stays on
                Bluetooth.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">Wi-Fi Aware</h3>
              <p>
                <TextLink href="https://wi-fi.org/discover-wi-fi/wi-fi-aware">
                  Wi-Fi Aware
                </TextLink>{" "}
                is the Wi-Fi radio without a router. Two phones talk directly,
                which is why it works in an empty field, at Wi-Fi speed. Both
                platforms run the same protocol, but{" "}
                <strong className="text-ink">
                  Apple requires a paired data path that Android cannot
                  complete,
                </strong>{" "}
                so it links Android to Android or iPhone to iPhone (iOS 26.0 and
                up), never across. The two Wi-Fi paths do not overlap: Aware
                works with no network at all, which LAN cannot do, and LAN
                reaches every phone on a network across both platforms, which
                Aware cannot do.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">
                Nostr relays
              </h3>
              <p>
                When there is internet, small signed events go through public
                relays, and Tor can sit in front of them. Relays carry DMs,
                private rooms and location channel traffic, but never files. A
                photo or voice note for someone out of range, or a voice note to
                a group, goes as bitchat sends one, over{" "}
                <TextLink href="https://github.com/hzrd149/blossom">
                  Blossom
                </TextLink>
                : encrypted on the phone under a key of its own, uploaded to a
                public media server, and pointed at by a message that carries
                the key and the digests the recipient checks. Videos and other
                files travel over Bluetooth, LAN or Wi-Fi Aware, or they do not
                travel.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">Courier</h3>
              <p>
                When no path exists right now, a sealed envelope waits on other
                people's phones until one of them meets the recipient. The
                carrier cannot read it. The mesh section below covers how the
                pool is bounded.
              </p>

              <Note label="How they combine">
                A phone runs every transport it can at once. When a peer is
                directly linked more than one way, a packet addressed to it
                takes the fastest link: Wi-Fi Aware, then LAN, then Bluetooth.
                If that link drops mid-transfer, another link wide enough for
                the fragments already cut carries on, and the receiver
                reassembles by index, so a file that started over Wi-Fi and
                finished over Bluetooth looks the same on arrival.
              </Note>
            </Section>

            <Section
              id="mesh"
              eyebrow="The system · 6"
              title="The mesh"
              lede="Every phone is a scanner and an advertiser at the same time. There is no coordinator and no phone that matters more than another."
            >
              <p>
                A message is broadcast, and every phone that hears it
                re-broadcasts it with one hop spent.{" "}
                <strong className="text-ink">
                  That is the entire routing algorithm.
                </strong>{" "}
                A cleverer one would need state that a mesh of strangers cannot
                agree on. Four mechanisms stop the obvious failure modes, and
                the relay rules are bitchat's own, so both apps spread a message
                the same distance.
              </p>

              <Figure caption="A message crossing 4 hops of the 7 it is allowed. Both arms of each loop deliver a copy, but a phone forwards only the first one it sees.">
                <FloodPropagation />
              </Figure>

              <Table
                head={["Mechanism", "Value", "The failure it prevents"]}
                rows={[
                  ["TTL", "7 hops at most", "A packet circulating forever"],
                  [
                    "Crowd clamp",
                    "public TTL cut to 6 with 3 to 5 neighbors, 5 with 6 or more",
                    "A dense room multiplying copies of a message that has plenty of phones to reach anyway",
                  ],
                  [
                    "Relay jitter",
                    "10 to 220 ms, random, longer in a crowd",
                    "Every phone in a room answering in the same millisecond and colliding",
                  ],
                  [
                    "Deduplication",
                    "1000-entry LRU, 5 minute window",
                    "The same packet being re-forwarded every time it loops back",
                  ],
                ]}
              />

              <p>
                The packet ID used for deduplication is{" "}
                <C>SHA-256(type | senderID | timestamp | payload)[0:16]</C>.
                There is no nonce field, because the content plus its
                millisecond timestamp is already unique enough to identify a
                packet across the mesh.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">Fragments</h3>
              <p>
                A BLE write is small. Anything larger than one fragment is
                split, paced and reassembled on the far side. A send is cut
                once, for the narrowest Bluetooth link it goes down: 464 bytes
                of data in a full 512-byte frame, fewer where a phone negotiated
                less, and a link too narrow for even one fragment is left out.
              </p>

              <Figure caption="Fragmentation of a file at the 1 MiB cap. The cap exists to stay compatible with bitchat's decoder and to keep a transfer down to something a person will actually wait for.">
                <Fragmentation />
              </Figure>

              <h3 className="pt-2 text-base font-bold text-ink">Gossip sync</h3>
              <p>
                Flooding only helps if you were there when it happened. Someone
                who walks back into range has missed everything in between, and
                re-broadcasting the world at them would be enormously wasteful.
                Instead, phones exchange a compact probabilistic summary of what
                they have seen and send back only the difference.
              </p>

              <Figure
                caption={
                  <>
                    <TextLink href="https://en.wikipedia.org/wiki/Golomb_coding">
                      Golomb-Coded Set
                    </TextLink>{" "}
                    reconciliation. The filter is a compressed description of a
                    set, not the set itself, which is how the newest ~350 packet
                    IDs fit in around 400 bytes.
                  </>
                }
              >
                <GossipSync />
              </Figure>

              <Table
                head={["Constant", "Value", "Note"]}
                rows={[
                  [
                    "Sync interval",
                    "1 s after a new link, then every 15 s, board posts every 60 s",
                    "Sent to direct neighbors only, one request per round",
                  ],
                  [
                    "Message window",
                    "6 hours",
                    "How far back a returning peer catches up",
                  ],
                  [
                    "Gossip cache",
                    "1000 public messages or 8 MiB",
                    "Group messages and board posts keep separate stores, so one cannot evict another",
                  ],
                  [
                    "False positive rate",
                    "1%",
                    "A missed packet, never a wrong one",
                  ],
                  [
                    "Filter budget",
                    "~400 bytes",
                    "Fits comfortably inside one exchange",
                  ],
                  ["Relayed?", "Never", "REQUEST_SYNC stays between neighbors"],
                ]}
              />

              <h3 className="pt-2 text-base font-bold text-ink">Courier</h3>
              <p>
                When there is no path at all, the message waits on other
                people's phones. A sealed envelope is handed to peers you have
                some trust relationship with, and they carry it until they meet
                the recipient.{" "}
                <strong className="text-ink">
                  The carrier cannot read it:
                </strong>{" "}
                it is encrypted to the recipient before it ever leaves the
                sender, using a one-way Noise X seal to a one-time prekey so
                that even a later key compromise does not expose it. That needs
                a prekey bundle under a week old; without one, the seal is to
                their long-term key.
              </p>

              <Table
                head={["Limit", "Value", "Why"]}
                rows={[
                  [
                    "Pool size",
                    "40 envelopes",
                    "Bounded storage cost for the carrier",
                  ],
                  [
                    "Verified-tier sub-cap",
                    "20 envelopes",
                    "Verified mail cannot crowd out favorites",
                  ],
                  [
                    "Per-peer quota",
                    "5 favorite, 2 verified",
                    "One depositor cannot fill the pool",
                  ],
                  [
                    "Envelope size",
                    "16 KiB",
                    "Text only, media is never couriered",
                  ],
                  [
                    "Lifetime",
                    "24 hours",
                    "The value bitchat carriers enforce",
                  ],
                  [
                    "Expiry slack",
                    "1 hour",
                    "Clock skew only, longer is refused outright",
                  ],
                ]}
              />

              <Note label="A carrier judges by its own limits">
                An envelope stamped with a longer expiry than the carrier allows
                is not clamped down to the limit, it is refused. A sender that
                asks for more carriage does not get more, it gets none. That is
                what closes the storage-pinning vector.
              </Note>

              <h3 className="pt-2 text-base font-bold text-ink">Relay nodes</h3>
              <p>
                A mesh needs people standing in the gaps. Where nobody stands,
                hardware can: a small board on a battery, bolted to a pole,
                doing nothing but listening and re-broadcasting. It needs no
                permission and no registration, because{" "}
                <strong className="text-ink">
                  forwarding consults no registry and verifies no signature.
                </strong>{" "}
                A phone hands it bytes, it reads the header, spends a hop and
                puts them back on the air. A bare repeater like that needs
                nothing from the app, and neither phone knows it is there.
              </p>

              <Table
                head={["Rule", "What a relay does"]}
                rows={[
                  [
                    "Forward",
                    "Every unseen packet, once to each neighbor, never back to the one it came from",
                  ],
                  ["TTL", "Decrement before forwarding, drop at 1"],
                  [
                    "Deduplication",
                    "On packet ID, so a ring of relays forwards each packet once",
                  ],
                  [
                    "Fragments",
                    "Passed along individually, only the addressee reassembles",
                  ],
                  [
                    "Malformed frame",
                    "Dropped, never fatal. Nobody reboots a box on a pole",
                  ],
                  [
                    "Plaintext",
                    "Decrypts nothing. Private traffic stays sealed, and public posts are readable in range anyway",
                  ],
                ]}
              />

              <p>
                One ordering property matters before you deploy any of this: a
                relay does not make two strangers reachable, it makes their
                announces reachable. A public message is checked against a
                signing key learned from an ANNOUNCE, so a message sent before
                that announce has crossed the relay is dropped at the far end.
                That is correct behavior, and in the field it looks exactly like
                a delivery bug.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">
                Relay hardware
              </h3>
              <p>
                <TextLink href={FIRMWARE_URL}>Airlink</TextLink>, Airhop's relay
                firmware, turns an ESP32 board into a relay that speaks the same
                mesh protocol, carries gossip and courier mail, and links nodes
                over LoRa, so Bluetooth clusters reach one another without a
                phone standing in the gap. The relay carries the same encrypted
                packets as a phone, with no Nostr and no internet connection.
              </p>

              <p>
                Unlike a bare repeater, an Airlink node announces itself, and
                marks the announce as a relay's. Phones draw it on the radar
                with a radio tower in place of an avatar, offer nothing to
                message or pay, and never count it as a person. The mark is
                self-signed, so it changes only how the node is shown, never
                what it is trusted with.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">Linux nodes</h3>
              <p>
                <TextLink href={CLI_URL}>airhop-cli</TextLink> runs Airhop's own
                protocol code on Linux and Raspberry Pi, so a board on a shelf
                joins the mesh as a full node. It relays and carries courier
                mail like an Airlink node, and unlike one it reaches the
                internet over Nostr, so it can serve as the gateway or the
                bridge for the phones around it. It has its own identity, a
                terminal chat screen and scriptable commands.
              </p>
            </Section>

            <Section
              id="lifecycle"
              eyebrow="The system · 7"
              title="Status and lifecycle"
              lede="A mesh only exists while the radios are on, and phones are built to switch radios off. This section covers how a phone stays on the mesh, how it leaves, and how everything on it can be destroyed."
            >
              <Figure caption="Three presence states, and exactly what each one does to the radios.">
                <PresenceStates />
              </Figure>

              <p>
                Invisible survives a relaunch and a start at boot, since it is a
                choice about being seen. Away lasts until you change it or the
                app restarts.
              </p>
              <p>
                A phone announces itself on each new link and then every 15 to
                30 seconds, and stays silent with nobody linked, so a lone phone
                spends nothing on it.
              </p>

              <p>
                On Android the mesh survives backgrounding through a foreground
                service, which is what the ongoing notification actually is.
                Without it the system would suspend the app within minutes. It
                carries a Stop mesh button that shuts the radios down cleanly,
                which is the same thing as switching to Away.
              </p>

              <Note label="A backgrounded iPhone is invisible to Android">
                Once the app leaves the foreground, CoreBluetooth moves the
                service UUID into the advertisement's overflow area. Only
                another iOS device scanning for that exact UUID can see it
                there. iPhone-to-iPhone discovery keeps working, an already
                connected link keeps carrying traffic, but iPhone-to-Android
                discovery stops until the app is reopened. This is a platform
                behavior and cannot be fixed in application code.
              </Note>

              <p>
                <strong className="text-ink">
                  Panic wipe is the terminal transition.
                </strong>{" "}
                From the You tab, one tap asks for confirmation and three quick
                taps skip it. It deletes every Keychain and Keystore entry,
                clears every MMKV partition, empties the cache directory (and
                tmp on iOS), clears delivered notifications and deletes Tor's
                state. Messages go before anything slow, so a stalled step
                cannot keep them on disk. The wallet file is emptied and its key
                destroyed, so what stays on disk cannot be read. Two things are
                beyond its reach: photos saved to the gallery, and Wi-Fi Aware
                pairings in the iPhone's own list.
              </p>
            </Section>

            <Section
              id="encryption"
              eyebrow="The system · 8"
              title="Encryption"
              lede="Different things get different protection. Every no in the grid below is a trade-off made on purpose."
            >
              <p>
                Live sessions use{" "}
                <TextLink href="https://noiseprotocol.org/noise.html">
                  Noise XX
                </TextLink>
                , the same pattern and the same cipher suite bitchat uses, which
                is what makes cross-app DMs possible at all.
              </p>

              <Figure caption="The Noise XX handshake. Both sides prove who they are, and the ephemeral keys mean a later compromise of a static key does not decrypt this session.">
                <NoiseHandshake />
              </Figure>

              <p>
                <strong className="text-ink">
                  Noise XX gives forward secrecy per session. It does not give
                  it per message.
                </strong>{" "}
                So a second layer sits on top:{" "}
                <TextLink href="https://signal.org/docs/specifications/doubleratchet">
                  Double Ratchet
                </TextLink>
                , the same algorithm Signal uses, ratcheting a new key for every
                message. Its root key is seeded from the handshake's exporter
                secret, which is why Airhop does not need X3DH: the key
                agreement has already happened. The exporter secret descends
                from a chaining key that absorbed ephemeral keys destroyed when
                the handshake ended, so the root key cannot be recomputed later
                from long-lived keys alone. The transcript hash would not do,
                since anyone who captured the handshake holds it, and neither
                would the two static keys, which stay derivable forever.
              </p>
              <p>
                Between two Airhop phones the session itself is replaced at
                least once a day, and the ratchet starts fresh on the new one,
                so a leaked session key reads at most a day of traffic.
              </p>

              <Figure caption="Every message type and what protects it. A direct message or attachment is not signed: its session proves the sender to the recipient alone, so it stays deniable.">
                <ProtectionStack />
              </Figure>

              <Note label="Why a room attachment is readable and a direct one is not">
                A direct attachment is sealed inside the recipient's Noise
                session as payload type <C>0x20</C>, like the message it arrives
                with. It goes only to a peer that has proven inside that session
                it can open one; an app that cannot is told so, and nothing goes
                out in the clear. The older signed cleartext form is still
                accepted on receipt. In the public Bluetooth room there is
                nobody to seal to, so{" "}
                <strong className="text-ink">
                  any device relaying that one can open it
                </strong>
                , exactly like the text beside it. A room attachment is signed
                and a direct one is authenticated by its session, so either way
                nobody can forge or alter one.
              </Note>

              <Table
                head={["Primitive", "Algorithm", "Used for"]}
                rows={[
                  [
                    "Handshake",
                    "Noise_XX_25519_ChaChaPoly_SHA256",
                    "Live DM sessions",
                  ],
                  [
                    "One-way seal",
                    "Noise_X_25519_ChaChaPoly_SHA256",
                    "Courier envelopes, internet DMs between Airhop phones",
                  ],
                  [
                    "Signatures",
                    "Ed25519",
                    "Signed packets, boards, prekeys, groups",
                  ],
                  ["Key agreement", "X25519", "Inside both Noise patterns"],
                  [
                    "AEAD",
                    "ChaCha20-Poly1305",
                    "Noise transport, group messages",
                  ],
                  [
                    "AEAD, long nonce",
                    "XChaCha20-Poly1305",
                    "Private channels, Nostr DMs (bitchat nip44-v2)",
                  ],
                  ["Hash", "SHA-256", "Peer IDs, packet IDs, HKDF, GCS"],
                ]}
              />
            </Section>

            <Section
              id="rooms"
              eyebrow="The system · 9"
              title="Rooms"
              lede="Four kinds of room, and what separates them is entirely a question of who holds the key."
            >
              <Figure caption="The four room types. The two on the right are encrypted; the two on the left are readable by anyone in range, by design.">
                <RoomTypes />
              </Figure>

              <p>
                <strong className="text-ink">Private channels</strong> put the
                key inside the invite link. There is no roster and no member
                cap, because a link has to spread faster than anyone could add
                people by hand. Messages are sealed with XChaCha20-Poly1305 and
                broadcast as type <C>0x50</C>, and nothing on the wire names the
                channel, so an outsider cannot even tell which channel a message
                belongs to.
              </p>
              <p>
                <strong className="text-ink">Private groups</strong> are the
                opposite trade. The creator signs a roster of up to 64 and hands
                the key to each member individually inside their Noise session,
                so no link exists and nobody can forward their way in. Messages
                go out as <C>0x25</C> with the group ID and key epoch in the
                clear, so relays can carry them without being members, and
                rotating the key bumps the epoch so an old key cannot be
                replayed. With the internet on, a member out of radio range gets
                each message and roster change over Nostr instead, gift-wrapped
                to them alone, and a roster change no relay has accepted yet
                waits on disk until one does.
              </p>

              <Note label="Why not relay-hosted groups">
                <NIP n="29" /> was considered and dropped.{" "}
                <strong className="text-ink">
                  It puts membership enforcement on a relay, which means a
                  server decides who may speak.
                </strong>{" "}
                Both models above keep that decision on the devices that hold
                the keys.
              </Note>
            </Section>

            <Section
              id="attachments"
              eyebrow="The system · 10"
              title="Attachments"
              lede="A photo taken on a modern phone runs to several MB. Airhop sends it at 256 KiB or less, and the mesh moves it at about 18 KiB/s. Something has to give, and it should not be the send button."
            >
              <p>
                Every attachment is{" "}
                <strong className="text-ink">one packet</strong>, not a stream
                of chunks. The whole file goes into a single TLV payload and the
                fragment layer splits it for the radio, which is the same path a
                long text message takes. Chunking a larger file at the app layer
                would not get around the cap: bitchat enforces it when it{" "}
                <em>decodes</em> a packet, so anything larger is refused
                outright and interop breaks in both directions.
              </p>

              <Table
                head={["", "Photo", "Voice note", "Video", "Anything else"]}
                rows={[
                  [
                    "Cap",
                    "512 KiB, fitted to 256 KiB",
                    "512 KiB",
                    "1 MiB, fitted to the recipient",
                    "1 MiB",
                  ],
                  ["Resized first", "Yes", "No", "Yes", "No"],
                  [
                    "Sent as",
                    "JPEG, or GIF and PNG as they are",
                    "AAC",
                    "MP4",
                    "As-is",
                  ],
                ]}
              />

              <p>
                Photos are fitted before they leave. The longest edge comes down
                to 1600 pixels, which is still worth looking at full screen, and
                the file is re-encoded until it fits the budget: quality first,
                then resolution once quality alone stops helping. Most photos
                need one pass. A JPEG or WebP is always re-encoded, even when it
                already fits, because that is what strips its metadata, GPS
                included, and one the encoder cannot open is refused rather than
                sent as it is. A GIF or PNG that fits goes unchanged, so an
                animation stays animated and a screenshot stays lossless.
              </p>

              <p>
                A video can be any length, but{" "}
                <strong className="text-ink">
                  up to 1 minute of it is sent
                </strong>
                . Before sending, a trimmer under the preview lets you pick
                which minute, or any shorter part; left alone, a longer video
                sends its first minute. That part is then shrunk to whoever
                receives it, the same way a photo is. Anything a bitchat phone
                might get, in the Bluetooth room or a DM with someone not known
                to run Airhop, is fitted to 100 KiB, the size bitchat sends its
                own clips at; another Airhop phone gets the full 1 MiB. The
                picture size, frame rate and sound follow from what that budget
                affords, so a short clip stays sharp and a full minute becomes a
                small, silent one. Like a photo, a picked or recorded video is
                always re-encoded, which strips the location a phone camera
                writes.
              </p>

              <Note label="What the quality setting actually does">
                Low, Medium and High do not choose a file size, because every
                photo lands under the same 256 KiB either way.{" "}
                <strong className="text-ink">
                  They choose where the compression starts.
                </strong>{" "}
                Low starts lower and reaches a sendable file in one pass, so it
                gets moving sooner on a weak link. High starts high, keeps more
                detail, and may take a pass or two to fit. There is a floor
                below which JPEG artifacts show on a phone screen; past that
                point the resolution comes down instead.
              </Note>

              <p>
                Two checks earn their keep. The MIME type is resolved, not
                passed through, because pickers routinely return nothing and a
                file with no type is dropped on arrival by both apps, which
                looks exactly like a successful send from the other end. And on
                receive, the declared type is checked against the file's magic
                bytes, so a file cannot claim to be a photo and arrive as
                something else.
              </p>
              <p>
                Received files live in the app's own cache, not your gallery,
                within a 100 MiB budget that drops the oldest first, and every
                file is deleted after the retention window you choose (7, 14 or
                30 days). Settings shows what they cost with a button that
                actually frees it. Saving one to the gallery is something you do
                yourself, from the photo viewer or the long-press menu.
              </p>
            </Section>

            <Section
              id="voice"
              eyebrow="The system · 11"
              title="Live voice"
              lede="Turned on, holding the mic is a walkie-talkie, not a recording. Audio leaves as you speak and arrives about half a second later."
            >
              <p>
                A voice note is a file: you record it, it sends, they play it.
                Live voice takes the same gesture and makes it immediate. Speech
                is encoded to AAC-LC at 16 kHz mono, one frame per 64 ms, and
                frames go out as they are produced, usually one to a packet.
                About{" "}
                <strong className="text-ink">
                  15 packets a second, roughly 2 KiB/s
                </strong>{" "}
                against a link that carries about 18 KiB/s, so talking leaves
                most of it free for everything else.
              </p>
              <p>
                Staying out of the fragment scheduler is the hard part, and it
                is solved with size. A burst is capped at 210 bytes, comfortably
                under the 464 bytes a fragment carries, so live audio is never
                split: a Bluetooth link too narrow for a burst is passed over,
                and a frame that waits over 1.5 s behind other traffic is
                dropped rather than played late.
              </p>

              <Figure caption="Live frames on top, the reliable copy underneath. Both rows carry the same audio; only the timing is different.">
                <VoiceBurst />
              </Figure>

              <Table
                head={["", "Public room", "Direct message"]}
                rows={[
                  ["Packet", "0x29, broadcast", "0x08 inside Noise"],
                  ["Who hears it", "Everyone in range", "One person"],
                  ["Protected by", "Ed25519 signature", "The Noise session"],
                  [
                    "Relayed",
                    "Yes, up to 7 hops, 5 in a crowd",
                    "No, it needs a direct link",
                  ],
                ]}
              />

              <p>
                Latency is a budget, and the jitter buffer spends most of it. A
                frame takes 64 ms to accumulate and a few milliseconds to
                encode, then waits for the next one, since a packet leaves once
                it knows no second frame will fit. Crossing one radio hop takes
                30 to 60 ms. The receiver then holds 350 ms of audio before
                starting, which is what turns an irregular stream of packets
                into a voice.{" "}
                <strong className="text-ink">
                  Mouth to ear is about half a second on 1 hop, and stays under
                  a second across 3 hops.
                </strong>{" "}
                Relaying voice uses a tighter jitter window than ordinary
                traffic (8 to 25 ms rather than up to 220) for exactly this
                reason: the ordinary window would spend the whole buffer before
                the third hop.
              </p>
              <p>
                Loss is handled by carrying on. A missing packet becomes 64 ms
                of silence and playback continues, because a retransmit that
                arrives after the moment has passed is worth nothing. For the
                same reason a burst can begin at any packet: if the opening
                packet is lost, or you walk into range mid-sentence, the
                receiver starts from whatever it hears first.
              </p>

              <Note label="Every burst is also a voice note">
                People in range hear you live. Everyone else{" "}
                <strong className="text-ink">
                  gets the same audio as an ordinary voice note when you let go
                </strong>
                , so someone who was out of range, or who arrived later, still
                has the message. It is also what puts the conversation in the
                chat history, since live audio by itself leaves nothing behind.
              </Note>

              <p>
                The same hold on the same button streams live where the mesh can
                carry it and records a voice note where it cannot, and the
                button says which one you are about to get. Live voice is off
                until you turn it on in settings. That one setting covers
                sending and receiving, and with it off, holding the mic always
                records a voice note.
              </p>
              <p>
                One voice plays at a time. A speaker who goes quiet or walks
                away ends after 3 seconds of silence, the last few hundred
                milliseconds of a burst play out before the next speaker starts,
                and a voice note you are listening to pauses when someone starts
                talking.
              </p>
              <p>
                Live voice is offered in the public mesh room, in direct
                messages and in private groups. In a group each burst is sealed
                to every member in range inside their own session, with no voice
                note after it, so a member out of range misses it. A private
                channel would have its audio broadcast in the clear, which would
                quietly undo the thing that makes it private, so it has no mic
                at all. Location channels are excluded too, since that would put
                your voice on public relays.
              </p>
            </Section>

            <Section
              id="video"
              eyebrow="The system · 12"
              title="Live video"
              lede={
                <>
                  Going live streams your camera to everyone in range, or to one
                  person, in{" "}
                  <TextLink href="https://github.com/permissionlesstech/bitchat/blob/main/docs/LIVE_VIDEO_V1.md">
                    bitchat's own stream format
                  </TextLink>
                  . It is built to lose packets and keep the picture.
                </>
              }
            >
              <p>
                A video note is a clip you record and send. Live video starts
                from the attach menu and goes out as it is filmed: H.264 for the
                picture and the same AAC-LC as live voice for the sound, cut
                into packets of{" "}
                <strong className="text-ink">at most 352 bytes</strong>, so none
                is ever fragmented. The packet type is bitchat's, <C>0x2D</C>,
                and the encoding is too, so a stream from either app plays on
                the other.
              </p>

              <Table
                head={["Quality", "Picture", "Rate", "Picked when"]}
                rows={[
                  [
                    "Low",
                    "144 x 192, 8 fps",
                    "18 kbps",
                    "Anyone in range has only Bluetooth",
                  ],
                  [
                    "High",
                    "480 x 640, 24 fps",
                    "360 kbps",
                    "Everyone in range has Wi-Fi Aware or the same Wi-Fi",
                  ],
                ]}
              />

              <p>
                Loss is planned for rather than retried. Each block of packets
                carries{" "}
                <TextLink href="https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction">
                  Reed-Solomon
                </TextLink>{" "}
                parity, and any k of its k + r pieces rebuild it, so a lost
                packet usually costs nothing. When a block cannot be rebuilt the
                picture freezes instead of smearing, and picks up at the next
                keyframe, which comes every 2 seconds. The stream's settings
                ride ahead of every keyframe too, which is what lets someone who
                walks into range halfway through start watching within a couple
                of seconds.
              </p>

              <Figure caption="One stream, two halves. The sender never waits on a viewer, and a viewer never asks for anything back.">
                <LiveVideoPath />
              </Figure>

              <p>
                The sender paces itself to the route. Each neighbor gets one
                copy, on its fastest link, so the stream is held to{" "}
                <strong className="text-ink">24 packets a second</strong> only
                while someone in range has nothing faster than Bluetooth; when
                everyone also shares Wi-Fi Aware or a local network the limit
                rises to 300 packets a second. If the queue grows or the radio
                starts refusing writes, the bitrate backs off, and far enough
                behind the video is dropped while the sound carries on.
              </p>

              <Table
                head={["", "Public room", "Direct message"]}
                rows={[
                  ["Packet", "0x2D, broadcast", "0x0A inside Noise"],
                  ["Who can watch", "Everyone in range", "One person"],
                  ["Protected by", "Ed25519 signature", "The Noise session"],
                  [
                    "Relayed",
                    "Yes, 2 hops: your neighbors and theirs",
                    "No, it needs a direct link",
                  ],
                ]}
              />

              <Note label="Every stream leaves a recording">
                Each phone that receives a stream records it, watched or not,
                and the stream shows in the chat from its first picture. When it
                ends, that row becomes the recording.{" "}
                <strong className="text-ink">
                  A stream that fits 100 KiB is resent as an ordinary file
                </strong>{" "}
                and replaces every copy; a longer one stays as each phone
                rebuilt it. Live video is opt-in: until you turn it on in
                settings, your phone neither shows nor records streams.
              </Note>

              <p>
                Watching costs only what you look at. A stream is decoded only
                while its chat is open, it starts silent until you tap it, and
                only one stream is heard at a time. Live voice keeps the floor:
                someone talking takes the speaker, and the stream's sound comes
                back when they stop. Live video is offered only in the public
                mesh room and in direct messages, and a phone follows at most
                four streams at once, one per sender. Each holds at most 2 MiB
                of frames still being assembled, and a frame still unfinished
                after about 2.7 seconds is let go.
              </p>
            </Section>

            <Section
              id="bridge"
              eyebrow="Beyond the mesh · 13"
              title="The internet layer"
              lede="When Bluetooth range runs out and there is a connection available, the same conversation continues over Nostr relays. No infrastructure anyone here controls. Two features ride this layer: the internet gateway and the mesh bridge."
            >
              <p>
                <TextLink href="https://nostr.org">Nostr</TextLink> relays are
                chosen geographically. The app ships a bundled list of over 300
                public relays and picks the nearest by{" "}
                <TextLink href="https://en.wikipedia.org/wiki/Haversine_formula">
                  Haversine
                </TextLink>{" "}
                distance, connecting to several at once so no single operator is
                load-bearing.
              </p>
              <p>
                For location channels and the mesh bridge, that choice is not
                fixed. Any relay can be pinned by hand, and discovery can be
                turned off entirely so only the pinned ones are used. DMs and
                private channels always use the built-in message relays. A relay
                has to be a public host reached over TLS, and that rule is
                strict for a reason:{" "}
                <strong className="text-ink">
                  allowing an unencrypted relay would mean allowing unencrypted
                  traffic across the whole app,
                </strong>{" "}
                including the mint requests that move ecash, because the
                platform cannot scope that permission to one address.
              </p>

              <Figure
                caption={
                  <>
                    <NIP n="17" /> gift wrap, built on <NIP n="59" /> and
                    encrypted with bitchat's <C>nip44-v2</C>, which is
                    XChaCha20-Poly1305 rather than the published NIP-44. Three
                    nested layers, of which the relay can open none.
                  </>
                }
              >
                <GiftWrap />
              </Figure>

              <p>
                The inner rumor carries no signature.{" "}
                <strong className="text-ink">
                  The seal around it is signed by you,
                </strong>{" "}
                so the recipient knows who sent it, but the message itself
                cannot be reposted as a signed note of yours. That signature
                also means an internet DM, unlike one over the mesh, is not
                deniable.
              </p>
              <p>
                Relays keep what they are sent, so between two Airhop phones the
                message inside the rumor is sealed once more, with Noise X, to a
                one-time prekey the recipient handed over privately inside your
                conversation, or to a weekly last-resort key deleted 15 days
                after it was made, so a key stolen later cannot open a message
                whose prekey is already gone. With no prekey under a week old,
                as before the first one arrives, a message goes under the
                long-term key, and a bitchat peer always gets bitchat's form.
                Someone writing from another Nostr app is answered in the
                published NIP-44 their app reads.
              </p>

              <Table
                head={["Nostr kind", "What it is"]}
                rows={[
                  ["14", "Rumor, the unsigned inner message"],
                  ["13", "Seal, signed by you, encrypted to them"],
                  ["1059", "Gift wrap, signed by a throwaway key"],
                  [
                    "10050",
                    <>
                      Your DM relay list, the relays your inbox reads (
                      <NIP n="17" />)
                    </>,
                  ],
                  ["20000", "Location channel message, and a mesh bridge copy"],
                  [
                    "20001",
                    "Location channel and mesh bridge presence heartbeat",
                  ],
                  [
                    "20002",
                    "Private channel message, sealed with the channel key",
                  ],
                  ["1", "Location note, public, with or without an expiry"],
                  [
                    "5",
                    <>
                      Deletion of a note you posted (<NIP n="09" />)
                    </>,
                  ],
                  ["1401", "Courier drop parked on a relay"],
                  [
                    "9321",
                    <>
                      Nutzap, ecash locked to a public key (<NIP n="61" />)
                    </>,
                  ],
                  ["10019", "Wallet info, where to send nutzaps"],
                  [
                    "22242",
                    <>
                      Relay sign-in (<NIP n="42" />
                      ), only after a relay refuses, with the key the request
                      belongs to, and never two of your keys on one connection
                    </>,
                  ],
                  [
                    "24242",
                    "Blossom upload sign-in, signed by a key made for that one upload",
                  ],
                ]}
              />

              <h3 className="pt-2 text-base font-bold text-ink">
                Presence and its limits
              </h3>
              <p>
                Location channels show how many people are around. Broadcasting
                that is a location leak, so it is kept coarse: heartbeats are
                only sent for cells at geohash precision 5 or less, roughly a 5
                km square and upward. Finer channels get no presence broadcast
                at all, so they count only people who post, and show{" "}
                <C>No one active</C> when nobody has. Heartbeats go out every 40
                to 80 seconds, randomized so devices in one cell do not announce
                in lockstep, and a key stays listed for 5 minutes after its last
                event.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">
                The internet gateway
              </h3>
              <Figure caption="A phone with a connection carrying a nearby offline phone's public location traffic. Never applied to private messages.">
                <InternetGateway />
              </Figure>
              <p>
                A phone with no signal can still reach the location channels if
                someone beside it lends their connection. Turn the gateway on
                and your phone relays that offline peer's public geohash traffic
                to Nostr and carries the channel back over Bluetooth, riding
                packet type <C>0x28</C> and verified against each event's own
                Schnorr signature first. It only ever touches public location
                chat, never a private message, which it could not read anyway.
                It runs only while your internet switch is on, and going Away
                turns it off. Off by default: it spends your data and battery on
                a neighbor's behalf.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">
                The mesh bridge
              </h3>
              <Figure caption="Two Bluetooth crowds, out of radio range, sharing one public channel through a rendezvous cell on Nostr. Public channel only, never DMs.">
                <MeshBridge />
              </Figure>
              <p>
                Where the gateway carries one offline phone, the mesh bridge
                links two whole Bluetooth crowds that are out of radio range of
                each other. Turn it on and your public <C>#bluetooth</C>{" "}
                messages get a second, signed copy published to a rendezvous for
                your ~1.2 km neighborhood, tagged with a distinct <C>r</C> so it
                never mixes with the location channels. A bridging phone listens
                to that cell and the 8 around it, so a crowd astride a cell edge
                still meets, and every phone in range of it sees the other
                crowd's messages, marked with a network glyph, even with its own
                bridge switch off.
              </p>
              <p>
                No phone becomes a server: every bridging device signs with a
                per-cell key rather than its mesh key, though each copy still
                carries its author&apos;s display name and peer ID. Duplicates
                collapse on a content-derived ID whether they arrive by radio or
                relay, and a per-message <C>nearby only</C> switch keeps any
                single message off the internet. Publishing pauses while your
                internet switch is off. Off by default, public channel only,
                never DMs.
              </p>
            </Section>

            <Section
              id="tor"
              eyebrow="Beyond the mesh · 14"
              title="The onion router"
              lede="Gift wrap hides who is talking to whom. It does not hide your IP address from the relay. Tor closes that gap. Both platforms run the same embedded client; what differs is how much of the app it covers and how it reaches the network."
            >
              <p>
                <TextLink href="https://arti.torproject.org">Arti</TextLink>,
                the Tor Project's Rust client, is compiled into the app binary
                on both platforms. There is nothing to install and no separate
                app to keep running. Where they part is reach: on Android the
                proxy sits in the HTTP stack every web request is built from,
                and on iOS it fronts the Nostr socket alone.
              </p>

              <Table
                head={["", "iOS", "Android"]}
                rows={[
                  [
                    "Covers",
                    "The Nostr WebSocket only",
                    "Every web request and WebSocket, downloads included",
                  ],
                  [
                    "Mint traffic",
                    "Blocked while Tor is on, unless you allow mint traffic over clear net",
                    "Covered",
                  ],
                  ["Blossom media", "Refused while Tor is on", "Covered"],
                  [
                    "Place names",
                    "Not looked up while Tor is on",
                    "Not looked up while Tor is on",
                  ],
                ]}
              />

              <p>
                Place names come from the phone's own geocoder, a system service
                that no app proxy reaches, which is why they are skipped rather
                than looked up in the clear. Each destination gets circuits of
                its own, so two relays, or a relay and a mint, are never tied
                together by a shared circuit.
              </p>

              <Note label="Why iOS blocks mint traffic under Tor">
                Arti on iOS wraps the Nostr socket, so an HTTP call to a mint
                would go around it and expose your IP alongside your coins.
                Instead of leaking that quietly, Airhop refuses mint requests
                entirely while Tor is on and tells you why. Allow mint traffic
                over clear net, a Settings switch shown while Tor is on, lifts
                that if you decide the trade is acceptable. Sending and
                receiving ecash over Bluetooth never touches a mint, so that
                keeps working either way.
              </Note>

              <p>
                <strong className="text-ink">
                  Failing closed is structural, not timed.
                </strong>{" "}
                Arti has no clearnet path at all, so a request made before the
                first circuit exists fails instead of quietly taking the direct
                route. Protection starts when you turn Tor on, not when the
                circuit finishes forming. If a network blocks Tor outright, or a
                bridge you picked is refused, the internet half stops and the
                app says so instead of falling back. If Tor ever crashes while
                starting, it stays on at the next launch with the internet half
                held, and the Tor screen offers Try again beside the switch that
                turns it off. Turning it off leaves that state, and so does a
                start the client accepts, from Try again or a bridge change.
              </p>

              <p>
                Tor hides your address from the relay, but not the fact that you
                are using it. On a direct connection the first hop goes to a
                publicly listed relay, so the network you are on can see Tor
                traffic for what it is. A bridge is an entry point that appears
                on no public list, and a pluggable transport in front of it
                disguises the connection itself. Settings offers five ways to
                reach the network.
              </p>

              <Table
                head={["Connection", "What it hides", "What it costs"]}
                rows={[
                  [
                    "Direct",
                    "Your address, from the relay",
                    "Nothing. The default",
                  ],
                  [
                    "obfs4",
                    "That you use Tor, behind a stream of uniformly random bytes with no protocol structure to recognize",
                    "Its bridge lines are public, so a determined censor blocks them",
                  ],
                  [
                    "Snowflake",
                    "That you use Tor, behind a volunteer proxy found through a broker, so there is no address list to enumerate or block",
                    "Slowest to connect, and needs WebRTC to get through",
                  ],
                  [
                    "WebTunnel",
                    "That you use Tor, behind traffic shaped like an ordinary visit to a real HTTPS website",
                    "No built-in lines, so they are pasted under Custom bridges, and fewer exist since each needs a real website in front of it",
                  ],
                  [
                    "Custom bridges",
                    "The same as obfs4 or WebTunnel, using lines the built-in list does not carry",
                    "You fetch them yourself, and they are only as good as their source",
                  ],
                ]}
              />

              <p>
                The disguises work in opposite directions.{" "}
                <TextLink href="https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/obfs4">
                  obfs4
                </TextLink>{" "}
                makes the connection look like nothing at all, a stream with no
                structure to match against.{" "}
                <TextLink href="https://snowflake.torproject.org">
                  Snowflake
                </TextLink>{" "}
                sidesteps the question instead: there is no fixed address to
                block in the first place.{" "}
                <TextLink href="https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/webtunnel">
                  WebTunnel
                </TextLink>{" "}
                makes it look like something entirely ordinary, which is harder
                for a censor to act on because blocking it means blocking real
                websites.
              </p>

              <p>
                obfs4, Snowflake and WebTunnel are ordinary programs upstream,
                and Arti would normally run whichever one you chose as a child
                process. iOS forbids an app spawning an executable, so Airhop
                compiles all three in and reaches them over loopback instead:
                each listens on a port the library picks, and Arti dials it as
                an unmanaged transport. One design that holds on both platforms,
                instead of a child process on Android and something else on the
                phone that cannot have one.
              </p>

              <p>
                The built-in obfs4 lines are synced from the Tor Project in CI,
                not frozen at release, because a list that goes stale between
                store updates fails exactly where somebody needed it. Custom
                bridges take obfs4 lines from{" "}
                <TextLink href="https://bridges.torproject.org">
                  bridges.torproject.org
                </TextLink>{" "}
                for when the built-in ones are blocked too. Bridges stay off by
                default: one is slower than a direct connection, and only earns
                that on a network which blocks or watches for Tor.
              </p>

              <p>
                <strong className="text-ink">
                  Tor has no effect on the Bluetooth mesh, and cannot.
                </strong>{" "}
                Mesh traffic is radio-local: it never reaches an IP network, so
                there is nothing to route.
              </p>
            </Section>

            <Section
              id="wallet"
              eyebrow="Optional features · 15"
              title="The wallet"
              lede="Cashu ecash, chosen because it is the only payment system where the transfer itself needs no network at all. A coin is a bearer instrument, and handing one over is just a message, or a QR code on a screen."
            >
              <Figure caption="Where a coin can be. The design is built around the fact that sending a token never deletes anything.">
                <WalletStates />
              </Figure>

              <p>
                <TextLink href="https://cashu.space">Cashu</TextLink> is a
                Chaumian ecash protocol backed by Bitcoin.{" "}
                <strong className="text-ink">
                  The mint is the one trusted party in the entire application,
                </strong>{" "}
                which is why Airhop ships with no default mint and never picks
                one for you. It issues coins against Lightning sats and redeems
                them later, and thanks to blind signatures it cannot link the
                coins it issued to the coins it later sees spent.
              </p>

              <Table
                head={["Operation", "Spec", "Needs internet"]}
                rows={[
                  [
                    "Hand a coin to someone",
                    "none, a message or a QR code",
                    "No",
                  ],
                  [
                    "Verify a coin is genuine",
                    <>
                      <NUT n="12" /> (DLEQ)
                    </>,
                    "No",
                  ],
                  ["Deposit from Lightning", <NUT n="04" />, "Yes"],
                  ["Withdraw to Lightning", <NUT n="05" />, "Yes"],
                  ["Check if a coin is spent", <NUT n="07" />, "Yes"],
                  ["Lock a coin to a public key", <NUT n="11" />, "Yes"],
                  [
                    "Recovery phrase",
                    <>
                      <NUT n="13" /> and <NUT n="09" />
                    </>,
                    "Yes, to restore",
                  ],
                ]}
              />

              <Note label="Two limits the wallet cannot design around">
                <strong className="text-ink">
                  DLEQ proves origin, not freshness.
                </strong>{" "}
                A valid proof shows the mint really signed that coin. It can
                never show the sender did not already spend it, because only the
                mint knows that. So a coin received offline is shown as
                unconfirmed on its own line, not folded silently into your
                balance, and a token is taken offline only when every coin in it
                carries a proof that verifies; any other waits in the chat until
                the mint can be asked. Once the mint is reachable, the wallet
                swaps it by itself, which is what confirms it.
                <br />
                <br />
                <strong className="text-ink">
                  Reclaiming settles at the mint.
                </strong>{" "}
                An undelivered send can be reclaimed because the coins were
                reserved, not deleted. Online, the coins are swapped at once, so
                the token you handed out stops working, and if the recipient
                redeemed it first the app tells you. Offline, they come back
                unconfirmed and are settled the same way once the mint can be
                asked.
              </Note>

              <p>
                Balances are kept per mint and never pooled, so one mint failing
                cannot take the rest. That is also why a balance can be split in
                a way that looks strange: a token names exactly one mint, so 60
                sats at two different mints cannot combine into a single 100 sat
                payment. Moving value between mints means one mint paying a
                Lightning invoice issued by the other.
              </p>
              <p>
                Proofs are bearer secrets, so they get their own MMKV partition
                opened with an explicit AES-256 key held in the Keychain or
                Keystore. If that key cannot be read, the wallet reports itself
                locked instead of falling back to writing coins in plaintext.
              </p>
            </Section>

            <Section
              id="defaults"
              eyebrow="Optional features · 16"
              title="Off until you turn it on"
              lede="What each optional feature does on a fresh install."
            >
              <Table
                head={["Feature", "State on a fresh install"]}
                rows={[
                  ["Tor", "Off. Arti is built into the app on both platforms"],
                  [
                    "Internet gateway",
                    "Off. Carries a nearby offline phone's public location traffic, never anyone's private messages",
                  ],
                  [
                    "Mesh bridge",
                    "Off. Links your area's public #bluetooth chat with another out-of-range Bluetooth crowd over the internet, never your DMs",
                  ],
                  [
                    "Local network",
                    "Off. Announcing a phone on a network is visible to everyone on it and to whoever runs it",
                  ],
                  [
                    "Live voice",
                    "Off. Holding the mic records a voice note until you turn it on",
                  ],
                  [
                    "Live video",
                    "Off. Your phone neither shows nor sends streams until you turn it on",
                  ],
                  [
                    "The wallet",
                    "Always present, but no mint is ever contacted until you add one yourself",
                  ],
                  [
                    "Recovery phrase",
                    "The phrase exists from the wallet's first start, so coins are recoverable from day one. Backup counts as on once you have viewed the words, and stays on: deleting a phrase that coins derive from is deleting the coins",
                  ],
                  [
                    "Disappearing messages",
                    "Off for new chats. Set per chat. In a direct message between Airhop phones the timer is shared: each text leaves the sender's phone 1, 7 or 30 days after it was sent, and the recipient's that long after it was first read. Everywhere else, and for media, it applies to this phone only",
                  ],
                  [
                    "Ring",
                    "Off per contact. Nobody can ring your phone until you allow that person, and you can snooze or switch it off for everyone",
                  ],
                ]}
              />
            </Section>

            <Section
              id="modules"
              eyebrow="For developers · 17"
              title="Module map"
              lede="The TypeScript across core, services, store and features, arranged so that dependencies only ever point one direction."
            >
              <Figure caption="The layering rule. src/core is the whole protocol and imports nothing native, which is what makes it testable in CI without a phone.">
                <ModuleMap />
              </Figure>

              <Table
                head={["Directory", "Owns"]}
                rows={[
                  [
                    "core/crypto/",
                    "identity, noise-xx, noise-x, double-ratchet, contact-exchange",
                  ],
                  [
                    "core/mesh/",
                    "wire (packet-codec, board-packet), routing (flood-router, deduplicator, fragment-manager), sync (gossip-sync), courier (courier-store, prekey-store), discovery (announce-manager), rooms (group-protocol, channel-crypto), links (link-registry), voice, video",
                  ],
                  [
                    "core/nostr/",
                    "nostr-client, gift-wrap, dm-prekeys, geo-relay, geohash-presence, courier-relay, geohash-identity",
                  ],
                  [
                    "core/payments/",
                    "cashu, nutzap, wallet-seed, coin-selection, receipts, stored-proof",
                  ],
                  ["core/router/", "message-router, the peer registry"],
                  [
                    "core/move/",
                    "the transfer code, handshake, safety words and bundle",
                  ],
                  [
                    "services/",
                    "mesh-service, wallet-service, payment-router, geohash-channel-service, bridge-service, tor-routing, relay-websocket, panic-wipe",
                  ],
                ]}
              />

              <h3 className="pt-2 text-base font-bold text-ink">
                The native contract
              </h3>
              <p>
                <strong className="text-ink">The bridge is kept tiny</strong>,
                because anything richer would put protocol knowledge on the
                native side. TypeScript calls down to start and stop
                advertising, start and stop scanning, open a network listener,
                and write bytes to a link. Native calls back up only to say a
                packet arrived, a link connected, a link's frame limit changed,
                a link disconnected, a signal reading changed, Bluetooth turned
                on or off, the battery or charging state changed, a scan or
                advertising failed, or the mesh was stopped from the
                notification. Bytes cross base64-encoded, because that is the
                only representation both runtimes agree on safely.
              </p>
            </Section>

            <Section
              id="wire"
              eyebrow="For developers · 18"
              title="Wire format"
              lede="Byte-for-byte identical to bitchat v2. This is what makes an Airhop phone and a bitchat phone join the same mesh with no translation layer and no configuration."
            >
              <Figure caption="The v2 packet frame. Version 2 widened the payload length field from 2 bytes to 4, which is what allows large file transfers.">
                <PacketFrame />
              </Figure>

              <Table
                head={["Identifier", "Value"]}
                rows={[
                  ["Service UUID", <C>F47B5E2D-4A9E-4C5A-9B3F-8E1D2C3A4B5C</C>],
                  [
                    "Characteristic UUID",
                    <C>A1B2C3D4-E5F6-4A5B-8C9D-0E1F2A3B4C5D</C>,
                  ],
                  ["Protocol version", <C>2</C>],
                  [
                    "Peer ID in advert",
                    "Android only, in scan-response service data; iOS advertises the service UUID alone",
                  ],
                ]}
              />

              <p>
                The two platforms cannot carry the peer ID the same way. Android
                puts the first 8 bytes in scan-response service data.
                CoreBluetooth has no service-data API, so an iPhone advertises
                only the service UUID. Only an Android phone scanning another
                Android phone learns the peer ID from the advert; every link
                involving an iPhone identifies the peer from its first ANNOUNCE.
              </p>

              <h3 className="pt-2 text-base font-bold text-ink">
                Packet types
              </h3>
              <p>
                Types below <C>0x50</C> are bitchat's and shared. bitchat
                allocates them forward from the bottom, so Airhop's own start at{" "}
                <C>0x50</C>, well clear. A type one side does not recognize is
                relayed, not read, so an Airhop extension crosses a mesh of
                bitchat phones without ever being shown to their users.
              </p>

              <Table
                head={["Type", "Hex", "Purpose"]}
                rows={[
                  [
                    "ANNOUNCE",
                    "0x01",
                    "Signed presence, TLV: nickname, keys, capabilities",
                  ],
                  [
                    "CHANNEL_MSG",
                    "0x02",
                    "Public channel message, signed plaintext",
                  ],
                  ["LEAVE", "0x03", "Peer departing"],
                  ["COURIER_ENV", "0x04", "Sealed store-and-forward envelope"],
                  ["NOISE_HANDSHAKE", "0x10", "Noise XX handshake message"],
                  [
                    "NOISE_ENCRYPTED",
                    "0x11",
                    "Post-handshake encrypted payload, Double Ratchet messages included",
                  ],
                  [
                    "FRAGMENT",
                    "0x20",
                    "One piece of a larger message, up to 464 bytes of data",
                  ],
                  ["REQUEST_SYNC", "0x21", "GCS gossip filter, never relayed"],
                  [
                    "FILE_TRANSFER",
                    "0x22",
                    "File, image, voice note, 1 MiB cap",
                  ],
                  [
                    "BOARD_POST",
                    "0x23",
                    "Signed bulletin post, 1 hour to 7 day expiry",
                  ],
                  [
                    "PREKEY_BUNDLE",
                    "0x24",
                    "One-time prekeys that courier mail is sealed to",
                  ],
                  [
                    "GROUP_MESSAGE",
                    "0x25",
                    "Private group message under an epoch key",
                  ],
                  [
                    "PING / PONG",
                    "0x26 / 0x27",
                    "Directed mesh echo, measures hop distance",
                  ],
                  ["NOSTR_CARRIER", "0x28", "Gateway-ferried Nostr event"],
                  ["VOICE_FRAME", "0x29", "Live push-to-talk burst"],
                  ["VIDEO_FRAME", "0x2D", "One packet of a live video stream"],
                  ["CHANNEL_ENC", "0x50", "Private channel · Airhop extension"],
                  [
                    "CHANNEL_MSG_AIRHOP",
                    "0x51",
                    "Named location channel over Bluetooth · Airhop extension",
                  ],
                ]}
              />

              <Note label="How the signature survives relaying">
                A relay has to decrement the TTL, which would invalidate a naive
                signature over the whole packet. So{" "}
                <strong className="text-ink">
                  the signature is computed over the packet re-encoded with{" "}
                  <C>ttl=0</C>
                </strong>{" "}
                and the signature field absent. Relays can decrement freely and
                tag solicited sync responses, and the original signature still
                verifies at every hop.
              </Note>
            </Section>

            <Section
              id="threat"
              eyebrow="For developers · 19"
              title="Threat model"
              lede="What the design defends against, and the seven things it does not."
            >
              <Table
                head={["Threat", "Countermeasure"]}
                rows={[
                  [
                    "Impersonation",
                    "A peer ID is the hash of its own public key, so claiming someone else's means producing their key",
                  ],
                  [
                    "Key substitution",
                    "Three tiers, strongest first: a key proven inside a Noise session, then a saved contact's key, then the first announce's pin. No announce can replace a key, an announce contradicting a saved contact is refused, and only an in-person QR scan re-pins a verified contact",
                  ],
                  [
                    "Claiming someone else's Nostr key",
                    "A peer names its Nostr key only inside an encrypted session, and only to a contact or someone it has messaged, never in an announce. Even then it is a forwarding address and nothing more. It never folds a conversation keyed by that npub or redirects mail waiting for it; only a card scanned in person can, or that npub's own messages naming the same peer",
                  ],
                  [
                    "Message forgery",
                    "Ed25519 checked against the key bound to the claimed sender, before anything is shown, and a direct message authenticated by its Noise session. A missing key fails the check, it does not skip it",
                  ],
                  [
                    "System-line spoofing",
                    "A peer's text renders as an action line only when it is exactly a /hug or /slap from that sender to one name. Anything else is a normal bubble under their name",
                  ],
                  [
                    "Man in the middle",
                    "Noise XX mutual authentication on every session",
                  ],
                  [
                    "Forcing media into the clear",
                    "An attachment is sealed only to a peer that proved inside its session it can open one, and is never sent unsealed, so announcing a capability away changes nothing",
                  ],
                  [
                    "Relay tampering",
                    "The signature covers the route field, so any edit invalidates it",
                  ],
                  [
                    "Replay",
                    "Content-derived packet ID, deduplicated for 5 minutes, and a ±2 minute freshness window on every packet. Only a sync reply this phone asked for in the last 30 seconds may be older",
                  ],
                  [
                    "Handshake flood",
                    "Inbound handshakes capped at 10 a minute per claimed peer and 30 a minute in total, and a forged reply cannot end a genuine exchange",
                  ],
                  [
                    "Sybil flooding",
                    "TTL bounds propagation, and peer tables are capped with eviction that never drops a real BLE neighbor",
                  ],
                  [
                    "Misbehaving BLE devices",
                    "Connection slots reclaimed from peers that never announce",
                  ],
                  [
                    "Storage exhaustion",
                    "Received media shares a 100 MiB budget, oldest out first, and the courier pool is capped per depositor",
                  ],
                  [
                    "Reading someone else's mail",
                    "A directed packet is forwarded by relays but only opened by the peer it is addressed to",
                  ],
                  [
                    "Traffic analysis on Nostr",
                    "NIP-17 gift wrap hides the sender and the content, Tor hides the IP",
                  ],
                  [
                    "Relay censorship",
                    "Several relays queried in parallel, any one failing is invisible",
                  ],
                  [
                    "Device seizure",
                    "Panic wipe, keys in hardware-backed storage",
                  ],
                  [
                    "Moving to a new phone",
                    "Owner check first, a handshake pinned to the scanned code, and the old phone erased once the new one has everything",
                  ],
                  [
                    "Cloud backups",
                    "Nothing is backed up or copied to a new phone by the OS, so an iCloud or Google backup holds no chats, contacts or keys",
                  ],
                  [
                    "Double spend",
                    "Mint-enforced, and a received coin is unconfirmed until checked",
                  ],
                ]}
              />

              <Note label="What it does not protect against">
                <strong className="text-ink">Physical proximity.</strong> Being
                on a Bluetooth mesh reveals that you are physically near certain
                people. That is inherent to the medium.
                <br />
                <br />
                <strong className="text-ink">A linkable device.</strong> Your
                peer ID comes from your long-term key, so it does not rotate.
                The same phone is recognizable across sessions until you
                regenerate the identity. Only the per-area location identities
                are throwaway, and only until you post in that area.
                <br />
                <br />
                <strong className="text-ink">Timing correlation.</strong> An
                observer watching several radios at once can infer patterns from
                when packets move, even without reading them.
                <br />
                <br />
                <strong className="text-ink">
                  Who wrote a broadcast, some of the time.
                </strong>{" "}
                A packet you author leaves with a hop budget drawn from the 3
                values at and below what relays around you would emit (5 to 7
                when the mesh is sparse, 4 to 6 with a few neighbors, 3 to 5 in
                a crowd), so a listener cannot read authorship off the maximum.
                The top value is still unambiguous, so about a third of
                broadcasts remain attributable to the radio that sent them. A
                live video stream always is: it reaches only 2 hops, so it
                starts at the top.
                <br />
                <br />
                <strong className="text-ink">
                  Attachments in a public room.
                </strong>{" "}
                A photo, file or voice note posted to the public Bluetooth room
                is signed but not encrypted, exactly like the text beside it, so
                every device relaying it can open it. A direct one is sealed to
                its recipient instead, and a photo or voice note that goes over
                the internet is encrypted before it leaves the phone.
                <br />
                <br />
                <strong className="text-ink">Mint trust.</strong> Ecash requires
                trusting a mint to hold the bitcoin and keep an honest list of
                what has been spent.
                <br />
                <br />
                <strong className="text-ink">
                  A compromised operating system.
                </strong>{" "}
                If the OS is owned, every guarantee above is void.
              </Note>
            </Section>

            <div className="border-t border-line pt-10">
              <div className="font-mono text-[10px] font-semibold tracking-[0.25em] text-mute uppercase">
                Go deeper
              </div>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                This page is the readable version. The specifications it is
                drawn from live in the repository:{" "}
                <TextLink href={REPO_LINKS.architectureDoc}>
                  ARCHITECTURE.md
                </TextLink>{" "}
                for design decisions,{" "}
                <TextLink href={REPO_LINKS.protocolsDoc}>PROTOCOLS.md</TextLink>{" "}
                for exact byte layouts and constants,{" "}
                <TextLink href={REPO_LINKS.glossaryDoc}>GLOSSARY.md</TextLink>{" "}
                for terminology, and{" "}
                <TextLink href={REPO_LINKS.progressDoc}>PROGRESS.md</TextLink>{" "}
                for build status and milestones.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                For the full design, read the{" "}
                <TextLink href={REPO_LINKS.airhopWhitepaper}>
                  Airhop whitepaper
                </TextLink>{" "}
                and, for the relay nodes, the{" "}
                <TextLink href={REPO_LINKS.airlinkWhitepaper}>
                  Airlink whitepaper
                </TextLink>
                .
              </p>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                For the protocol Airhop inherits, read the{" "}
                <TextLink href="https://github.com/permissionlesstech/bitchat/blob/main/WHITEPAPER.md">
                  bitchat protocol whitepaper
                </TextLink>
                . It covers the mesh layer, the store-and-forward stack and the
                Noise session model, and is released into the public domain
                under the{" "}
                <TextLink href="https://github.com/permissionlesstech/bitchat/blob/main/LICENSE">
                  Unlicense
                </TextLink>
                .
              </p>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                Shorter answers to most of this are in the{" "}
                <TextLink href="/faq/">FAQ</TextLink>.
              </p>
            </div>
          </div>
        </EnglishContent>
      </div>
    </main>
  );
}
