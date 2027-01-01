import EnglishContent from "@/components/ui/EnglishContent";
import PageHeader from "@/components/ui/PageHeader";
import TextLink from "@/components/ui/TextLink";
import { useSEO } from "@/hooks/useSEO";
import { formatDate, useLanguage, useT } from "@/i18n";
import { BITCHAT_URL, REPO_LINKS, REPO_URL } from "@/lib/links";
import { LAST_UPDATED, SEO } from "@/lib/seo";

export default function PrivacyPage() {
  const T = useT();
  const language = useLanguage();

  useSEO(SEO["/privacy-policy"]);

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="mx-auto max-w-2xl px-6 py-16">
        <PageHeader
          eyebrow={T("page.legal.eyebrow")}
          title={T("page.privacy.title")}
          meta={T("common.last_updated", {
            date: formatDate(language, LAST_UPDATED),
          })}
        />

        <EnglishContent className="mt-14 space-y-12 text-secondary">
          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">Summary</h2>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>No project-operated accounts or messaging servers.</li>
              <li>
                No analytics, advertising, telemetry, or tracking of any kind.
              </li>
              <li>No sale of user data.</li>
              <li>
                Your identity keys are created and kept only on your device.
              </li>
              <li>
                All source code is{" "}
                <TextLink href={REPO_URL} tone="quiet">
                  open source
                </TextLink>
                . The storage, networking, and cryptography described here can
                be verified in the code.
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              What Airhop stores on your device
            </h2>
            <p className="text-[15px] leading-[1.75]">
              Airhop stores data only on your device. None of it is transmitted
              to us.
            </p>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>Identity keys.</strong> An Ed25519 signing key and a
                Noise static key are generated locally when you set up the app
                and stored in your device's secure storage (iOS Keychain or
                Android Keystore). A Nostr key and a separate identity for each
                location cell you use are derived from that signing key rather
                than stored separately. One-time prekeys, which let someone
                leave you a protected message while you are away, are random
                keys kept in the same secure storage. Your public keys are
                shared with peers you communicate with.{" "}
                <strong>Private keys never leave your device</strong>, except
                when you move Airhop to a new phone of your own, which sends
                them directly between the two phones over your local network,
                encrypted, after your phone confirms it is you.
              </li>
              <li>
                <strong>Display name and preferences.</strong> Your generated
                display name, any names you give your contacts, and app settings
                are stored locally.
              </li>
              <li>
                <strong>Message history.</strong> Conversations are stored
                locally on your device and are never sent to us. They are
                protected by the operating system's app sandbox and whole-device
                encryption, not by a separate app-level cipher. A person with
                access to an unlocked device can read them. You can delete a
                conversation at any time or wipe everything with panic wipe. You
                can also set Disappearing messages, for one chat or as the
                default for new ones, to clear messages after 1, 7 or 30 days.
              </li>
              <li>
                <strong>Private group state.</strong> Group names, member lists,
                and the current group key are stored locally so you can keep
                reading the group. A change to the group that a member or a
                relay has not yet accepted waits on your device, for up to 7
                days, until it can be delivered. All of this is removed by panic
                wipe or by removing the app.
              </li>
              <li>
                <strong>Bulletin-board notices.</strong> Signed public notices,
                and the deletion markers that retract them, persist until the
                author's chosen expiry, at most 7 days. These are public to the
                mesh or area they were posted to, not private messages. A note
                left in a location channel with no expiry goes only to Nostr
                relays, which keep it under their own policies.
              </li>
              <li>
                <strong>Media attachments.</strong> Photos, videos, voice notes,
                and files you send or receive are written to the app's cache so
                they stay viewable. They are deleted automatically once they
                pass the retention window set in General (7 days by default),
                and also by panic wipe, by clearing the cache in settings, or by
                removing the app. Received files share a 100 MiB budget, and the
                oldest are removed first once it is full.
              </li>
              <li>
                <strong>Queued outgoing messages.</strong> A private message
                that has not yet been delivered stays in a local queue on your
                device so it can be sent once the recipient is reachable again.
                It is <strong>dropped after 7 days</strong> if it never goes
                through.
              </li>
              <li>
                <strong>Courier envelopes.</strong> If your device acts as a
                mesh courier for another user, it may hold an opaque end-to-end
                encrypted envelope for up to 24 hours.{" "}
                <strong>The courier cannot read the contents.</strong>
              </li>
              <li>
                <strong>Ecash wallet.</strong> Cashu tokens are bearer
                instruments, so they are kept in a separate file encrypted with
                AES-256 under a key held in your device's secure storage. The
                same file holds the mints you added, their public keys, and your
                transaction history (amounts, timestamps, and the mint
                involved). The wallet's 12-word recovery phrase is created when
                the wallet is first set up and lives in secure storage alongside
                your identity keys, never in the wallet file.{" "}
                <strong>
                  No payment backend is involved and none of this is transmitted
                  to us.
                </strong>
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              What is shared with nearby peers
            </h2>
            <p className="text-[15px] leading-[1.75]">
              When the app is running, nearby mesh devices can receive:
            </p>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>Display name and public keys.</strong> Your display
                name, which the app generates from your public key, and your
                public identity keys. Your Nostr key is never broadcast: it goes
                only to a contact, or someone you have messaged, inside your
                encrypted session.
              </li>
              <li>
                <strong>Messages.</strong> What you send to public channels or
                directly to another peer.
              </li>
              <li>
                <strong>Bulletin-board notices.</strong> What you post to the
                board, which stays readable until it expires.
              </li>
              <li>
                <strong>Offline-message keys.</strong> A batch of single-use
                public keys, so someone can leave you a protected message while
                you are offline. These contain no private information.
              </li>
              <li>
                <strong>Group traffic.</strong> Encrypted group traffic, which
                nearby devices relay but cannot read unless they are members of
                that group.
              </li>
              <li>
                <strong>Live voice.</strong> Only if you turn it on. Holding the
                mic then streams your voice to everyone in Bluetooth range as
                you speak. A public burst is signed but not encrypted, the same
                as a room attachment. In a direct message it stays inside that
                peer's encrypted session. In a private group it is sealed to
                each member in range inside theirs. When you let go in the
                public room or a direct message, the same audio is also sent as
                an ordinary voice note.
              </li>
              <li>
                <strong>Live video.</strong> Only if you turn it on, and only
                while you choose to go live. Your camera, and your microphone
                unless you mute it, stream to everyone in Bluetooth range. Like
                live voice, a public stream is signed but not encrypted. In a
                direct message it stays inside that peer's encrypted session.
                When it ends, a short stream is also sent as an ordinary video,
                and everyone who received it keeps a recording.
              </li>
              <li>
                <strong>Screenshot notices.</strong> In private conversations
                only. Taking a screenshot in a direct message, private group, or
                private channel tells the people in it that you did, under your
                display name. Android 13 is the exception: it cannot detect a
                screenshot without a media permission Airhop does not hold, so
                no notice is sent there. In the public Bluetooth room and
                location channels nothing is sent, because announcing it there
                would record that you were present. The screenshot itself is
                never sent.
              </li>
              <li>
                <strong>Signal strength.</strong> Approximate Bluetooth signal
                strength, radio metadata visible to any nearby receiver.
              </li>
            </ul>
            <p className="text-[15px] leading-[1.75]">
              Private text messages are encrypted end-to-end and readable only
              by the intended recipient. Public channel messages are visible to
              all participants in that channel.
            </p>
            <p className="text-[15px] leading-[1.75]">
              <strong>
                Attachments are a partial exception: a photo, video, voice note,
                or file posted to the public Bluetooth room is signed but not
                encrypted.
              </strong>{" "}
              That is the format bitchat reads, and matching it is what lets the
              two apps exchange media at all. Because attachments relay hop by
              hop, any device carrying a room attachment can read it, so treat
              one as visible to the mesh rather than private. A direct
              attachment is always sealed inside that person's encrypted
              session, so no relay can read it. It is never sent in readable
              form: if the other app cannot open a sealed attachment, the send
              is refused and you are told why.
            </p>
            <p className="text-[15px] leading-[1.75]">
              Nearby mesh devices are not limited to Airhop.{" "}
              <TextLink href={BITCHAT_URL} tone="quiet">
                bitchat
              </TextLink>{" "}
              is a separate, compatible app that can join the same mesh and
              receive this same data. bitchat is an independent project with its
              own codebase, not operated or audited by us.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Local network (optional)
            </h2>
            <p className="text-[15px] leading-[1.75]">
              Airhop can carry the mesh over a Wi-Fi network you are already
              joined to, which is the only way an iPhone and an Android phone
              reach each other without Bluetooth or the internet. Finding other
              devices uses mDNS, the same mechanism a printer uses to appear on
              a network.
            </p>
            <p className="text-[15px] leading-[1.75]">
              <strong>
                An mDNS announcement is readable by every device on that
                network, and by whoever runs it.
              </strong>{" "}
              Network equipment commonly logs it, so on a workplace, campus,
              hotel or venue network this can tell the operator that a device
              there is running Airhop, with a timestamp. Bluetooth reaches only
              as far as the radio does and is not recorded by infrastructure.
            </p>
            <p className="text-[15px] leading-[1.75]">
              The announcement identifies your phone only by{" "}
              <strong>
                a random name, generated fresh each time the transport starts.
              </strong>{" "}
              It is never your peer ID or any other lasting identifier, so
              records from two different networks cannot be matched to show the
              same phone was on both. Your identity is proven only after a
              connection is made, inside the same encryption every other
              transport uses.
            </p>
            <p className="text-[15px] leading-[1.75]">
              With it on, your phone also hands the private address and port it
              listens on to Airhop phones it already has an encrypted session
              with, inside that session. That lets the two connect on a network
              that hides devices from each other. A phone connects only to an
              address on its own network, and keeps the connection only once the
              phone there proves who it is.
            </p>
            <p className="text-[15px] leading-[1.75]">
              Message contents stay end-to-end encrypted, exactly as over
              Bluetooth. The network operator can still see that connections
              exist, when, and roughly how much data moves. Local network is off
              by default and stays off until you turn it on.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Nostr and the internet (optional)
            </h2>
            <p className="text-[15px] leading-[1.75]">
              When Airhop uses the internet, it connects to public or
              user-selected Nostr relays to extend conversations beyond
              Bluetooth range.
            </p>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>Private messages.</strong> Fallback messages use NIP-17
                gift wraps. Relay operators can observe event timestamps,
                network metadata and the recipient's public key, but not the
                sender or the message content. Delivery and read receipts go the
                same way, gift wrapped, when the person who sent the message is
                out of Bluetooth range. Private group messages and group changes
                reach a member with no Bluetooth link the same way, gift wrapped
                to that member.
              </li>
              <li>
                <strong>Public channel messages.</strong> These include a
                channel identifier, timestamp, the public key for that cell, and
                your display name.
              </li>
              <li>
                <strong>Your message relays.</strong> So others know where to
                reach you, Airhop publishes the relays it reads private messages
                on, signed with your Nostr key. It names relays only, never who
                you talk to.
              </li>
              <li>
                <strong>Photos and voice notes over the internet.</strong> A
                photo or voice note for someone out of Bluetooth range, or a
                voice note to a group, is encrypted on your phone and uploaded
                to a public Blossom media server. The link and key are sent
                inside the private message or group post. A file sent to you is
                fetched when you tap it, or on its own from a verified contact
                or in a group. The server sees the IP address of whoever uploads
                or fetches the file, and when, but never the content. The
                recipient checks the file against the digests the message
                carries. Nothing is uploaded or fetched with the internet switch
                off, or on iOS while Tor is on. On Android, Tor covers both.
              </li>
              <li>
                <strong>Third-party relays.</strong> Nostr relays are operated
                by third parties whose retention and privacy practices are
                outside this project's control. A relay may refuse a request
                until the app signs in. Airhop signs in only when refused, with
                the key that request already belongs to, and never proves two of
                your keys on one connection, which would link them for that
                relay.
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Location channels (optional)
            </h2>
            <p className="text-[15px] leading-[1.75]">
              Location channels let you talk to people in the same area, and a
              fresh install joins them. Location permission is optional: Airhop
              asks for it after setup, and without it these channels reach only
              people nearby over Bluetooth.
            </p>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>Exact coordinates never leave your device</strong> and
                are never stored. Your position is truncated to a grid cell. The
                smallest the app picks for you is roughly 150 meters across, and
                anything finer is a cell you choose yourself. The one exception
                is a location pin you choose to send in a direct message, which
                carries your real coordinates, encrypted to that person.
              </li>
              <li>
                A cell still reveals an approximate area to peers and relays. A
                finer cell reveals a smaller area.
              </li>
              <li>
                Each cell uses a separate key derived on your device. By that
                key, the cells you only read cannot be linked to one another or
                to your main identity. A post is different. It carries your
                display name, and one made from inside the cell also goes over
                Bluetooth under your main identity, so posting links that cell
                to you.
              </li>
              <li>
                Revoking location permission stops the app resolving your cell.
                A location channel then opens only for a place you pick by hand,
                marked as teleported.
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Mesh bridge (optional)
            </h2>
            <p className="text-[15px] leading-[1.75]">
              A device with the mesh bridge enabled links your area's public
              #bluetooth channel with another Bluetooth crowd out of radio
              range, carrying that public chat between them over the internet.
              It only ever touches public #bluetooth traffic, never your private
              messages.
            </p>
            <p className="text-[15px] leading-[1.75]">
              To find the other crowd, it resolves your rough location and
              listens on Nostr relays for your area's cell, roughly 1.2 km
              across, and the cells around it, so those relays learn that area.
              Each copy it publishes is signed with a key for that cell rather
              than your main identity, but carries your display name and mesh
              peer ID. Those relays can therefore see who posted and roughly
              where.
            </p>
            <p className="text-[15px] leading-[1.75]">
              A per-message "nearby only" control keeps any single message off
              the internet. Enabling the bridge uses your own data connection
              and battery. Mesh bridge is off by default.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Internet gateway (optional)
            </h2>
            <p className="text-[15px] leading-[1.75]">
              A device with the gateway setting enabled relays location-channel
              messages on behalf of nearby devices that have no internet
              connection. The relayed messages are already public to that
              channel and are signed by their original author, so a gateway
              cannot read private content or alter what it carries. Enabling it
              uses your own data connection and battery. Internet gateway is off
              by default.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Tor routing (optional)
            </h2>
            <p className="text-[15px] leading-[1.75]">
              Airhop can route its internet traffic through Tor, using Arti
              built into the app. There is nothing separate to install. With Tor
              on, <strong>relay operators cannot see your IP address.</strong>{" "}
              Coverage differs by platform. On Android, Tor covers every web
              request the app makes, including mints and downloads. On iOS, it
              covers only the Nostr connections. Tor is off by default.
            </p>
            <p className="text-[15px] leading-[1.75]">
              Place names for location channels come from your phone's own
              geocoding service, which no app can route through Tor, so none are
              looked up while Tor is on or the internet switch is off. Tor also
              fails closed: if it cannot start, or a bridge you chose is
              refused, Airhop holds its internet traffic and tells you, rather
              than falling back to a direct connection.
            </p>
            <p className="text-[15px] leading-[1.75]">
              Tor hides your address from the relay, but not the fact that you
              are using Tor. On a direct connection the first hop goes to a
              publicly listed relay, so whoever runs your network can see Tor in
              use, and may block it. Bridges close that gap. A bridge is an
              unlisted entry point, and obfs4, Snowflake or WebTunnel sits in
              front of it so the connection looks like random noise or ordinary
              web traffic rather than Tor. All three are built into the app, and
              bridges are off by default.
            </p>
            <p className="text-[15px] leading-[1.75]">
              A bridge replaces the public relay your connection would normally
              start from, so the bridge, not that relay, sees your address.
              Snowflake adds a volunteer's browser in front of the bridge, and
              that browser sees your address too. Neither can read what you
              send.{" "}
              <strong>
                This project operates no bridge and no volunteer proxy
              </strong>
              , and the built-in bridge addresses come from the Tor Project.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Ecash payments (optional)
            </h2>
            <p className="text-[15px] leading-[1.75]">
              Payments are off until you add a mint. Sending and receiving ecash
              over Bluetooth involves no server, no relay, and no mint: the two
              devices do it themselves, and nothing about the payment leaves
              them.
            </p>
            <p className="text-[15px] leading-[1.75]">
              Talking to a mint is different. It happens when you deposit,
              withdraw, refresh, or claim a token while online. It also happens
              on its own once you are online, to settle coins you received
              offline, redeem a nutzap, or fetch a mint's keys to show a token
              in a chat.
            </p>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>What a mint can see.</strong> Your IP address, the
                amounts you deposit and withdraw, and when. Mints are third
                parties whose retention and privacy practices are outside this
                project's control.
              </li>
              <li>
                <strong>What a mint cannot see.</strong> Who you are, who you
                paid, or which coins you deposited became which coins you spent.
                Cashu signs tokens blindly, so that link is severed by the math
                rather than by policy.
              </li>
              <li>
                <strong>Tor.</strong> On Android, Tor covers mint traffic along
                with the app's other web requests. On iOS, Tor only wraps Nostr
                connections, so{" "}
                <strong>mint requests are blocked while Tor is on</strong>{" "}
                unless you turn on "Allow mint traffic over clear net" in
                Settings. Mesh payments are unaffected either way.
              </li>
              <li>
                <strong>Nutzaps are public.</strong> A NIP-61 nutzap is an
                unencrypted Nostr event. The ecash is locked to the recipient so
                nobody else can spend it, but relays and observers can see that
                one public key paid another, and the amount. The
                encrypted-message fallback does not have this property.
              </li>
              <li>
                <strong>Recovery phrase.</strong> Created automatically when the
                wallet is first set up, so coins can be recovered from the
                start. It is stored only in your device's secure storage, is
                never transmitted, is never shown to a mint, and is displayed
                only after Face ID, a fingerprint or your passcode confirms it
                is you. Anyone who obtains it can spend your balance.
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">Cryptography</h2>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>Private sessions.</strong> Noise XX with X25519 and
                ChaCha20-Poly1305.
              </li>
              <li>
                <strong>Forward secrecy.</strong> Provided by the Double Ratchet
                for live conversations, and by single-use prekeys for messages
                left for someone who is offline. An undelivered message then
                stays protected even if a long-term key is compromised later.
                That needs their prekeys from the last week. Without them, the
                message is sealed to their long-term key.
              </li>
              <li>
                <strong>Messages over the internet.</strong> Between two Airhop
                phones that have met, a message is sealed to a key the recipient
                handed over privately: a single-use key while any is left,
                otherwise a weekly key deleted 15 days after it was made.
                Receipts, and messages to someone you have not met, use the
                long-term key.
              </li>
              <li>
                <strong>Private channels.</strong> Messages use
                XChaCha20-Poly1305 under a key carried in the invite link, so
                anyone holding the link can read them.
              </li>
              <li>
                <strong>Private groups.</strong> Group messages use
                ChaCha20-Poly1305 under a shared group key. The member list is
                signed by a group admin with Ed25519.
              </li>
              <li>
                <strong>Public notices.</strong> Bulletin-board posts are
                Ed25519-signed so their author cannot be forged. They are
                deliberately public, not confidential.
              </li>
              <li>
                <strong>Nostr events.</strong> secp256k1 Schnorr signatures,
                with private messages sealed using key agreement, HKDF-SHA256,
                and XChaCha20-Poly1305, or with NIP-44 for someone writing from
                a standard Nostr app.
              </li>
              <li>
                <strong>Ecash.</strong> Cashu blind signatures, which stop a
                mint linking issuance to redemption, plus DLEQ proofs that let
                your device verify a token was genuinely signed by its mint with
                no network connection.
              </li>
              <li>
                <strong>Implementation.</strong> Airhop's own protocol
                cryptography uses the{" "}
                <TextLink
                  href="https://github.com/paulmillr/noble-curves"
                  tone="quiet"
                >
                  @noble
                </TextLink>{" "}
                library suite, which has been independently audited by Cure53.
              </li>
            </ul>
            <p className="text-[15px] leading-[1.75]">
              <strong>
                No cryptographic protection prevents a recipient from copying,
                screenshotting, or forwarding a message after reading it.
              </strong>{" "}
              Airhop tells the other side when you screenshot a private
              conversation, where the phone can detect it, but that is a
              courtesy notice, not a control.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              How long data is kept
            </h2>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>Undelivered private messages:</strong> until delivered,
                or 7 days, whichever comes first.
              </li>
              <li>
                <strong>Courier envelopes carried for others:</strong> until
                handed over, or 24 hours.
              </li>
              <li>
                <strong>Public bulletin-board notices:</strong> until the
                author's chosen expiry, at most 7 days.
              </li>
              <li>
                <strong>Media attachments:</strong> deleted automatically after
                the window you choose in General (7 days by default, or 14 or
                30). There is no keep-forever option. Also removed by clearing
                the cache, a panic wipe, or removing the app.
              </li>
              <li>
                <strong>Messages:</strong> until you delete them, or for 1, 7 or
                30 days if you turn on Disappearing messages (off by default).
                In a direct message with another Airhop phone the timer is
                shared, and both phones delete their copy. The sender's copy is
                counted from sending, and the recipient's from first reading.
                Everywhere else it applies to your phone only: with a bitchat
                user, in a chat started from a location channel, in rooms,
                channels and groups, and for media in any chat. Messages still
                being delivered stay until they are done, and so do payments
                sent to you in a direct message that you have not claimed. Each
                chat keeps only its newest messages: 500 in a direct message,
                group or private channel, and 200 in a public one.
              </li>
              <li>
                <strong>Groups, contacts, and keys:</strong> until you delete
                them, run a panic wipe, or remove the app.
              </li>
              <li>
                <strong>Wallet transaction history:</strong> the most recent 500
                entries, until you run a panic wipe or remove the app.
              </li>
              <li>
                <strong>Anything sent to a Nostr relay:</strong> according to
                that relay operator's own policy, which is outside our control.
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">Your controls</h2>
            <ul className="list-disc space-y-2 ps-5 text-[15px] leading-[1.75] marker:text-mute">
              <li>
                <strong>Panic wipe.</strong> Erase all local keys, messages,
                queued mail, cached media, Tor state, notifications, and app
                data from the You tab. Photos you saved to your gallery belong
                to your phone's photo library and stay there. On iPhone, a Wi-Fi
                Aware pairing stays in the system's own list until you remove it
                in the Settings app.
              </li>
              <li>
                <strong>Feature controls.</strong> Tor routing, local network,
                the mesh bridge, the internet gateway, live voice and live video
                can each be turned on or off in settings, and location channels
                left unjoined. Anything already published to a relay cannot be
                recalled.
              </li>
              <li>
                <strong>Wallet.</strong> Remove a mint at any time from the
                Wallet tab. Removing one deletes the coins held there from this
                device, so withdraw or send them first. A panic wipe destroys
                the wallet file, its encryption key, and the recovery phrase
                together.
              </li>
              <li>
                <strong>System permissions.</strong> Bluetooth, location,
                microphone, camera, photo library, and notification access can
                each be revoked in your device settings at any time. Camera
                access is used to scan QR codes, to take photos, videos and
                video notes you choose to send, and to go live when you choose
                to.
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">This website</h2>
            <p className="text-[15px] leading-[1.75]">
              airhop.1mindlabs.org is a static informational site deployed on{" "}
              <TextLink href="https://pages.cloudflare.com" tone="quiet">
                Cloudflare Pages
              </TextLink>
              . It has no user accounts, no cookies, and no analytics.{" "}
              <strong>
                We have no interest in your personal data, collect none of it,
                and never will.
              </strong>
            </p>
            <p className="text-[15px] leading-[1.75]">
              The relay map and the release version are bundled into the site at
              build time, so your browser contacts no one but this site.
            </p>
            <p className="text-[15px] leading-[1.75]">
              <strong>Hosting logs</strong> are outside our control.
              Cloudflare's infrastructure may log standard request metadata (IP
              address, browser, page path) for security and availability
              purposes. We do not access these logs for analytics or share them
              with any third party.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Children's privacy
            </h2>
            <p className="text-[15px] leading-[1.75]">
              Airhop has no account registration or age-verification system. The
              project does not knowingly collect personal data from children.
              Public channel messages, location channels, bulletin-board
              notices, and mesh traffic are visible to other participants and
              may be relayed onward by their devices.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">
              Changes to this policy
            </h2>
            <p className="text-[15px] leading-[1.75]">
              Material changes will be reflected in this document and its
              updated date. Because no personal data is held on project servers,
              a policy change cannot affect data that exists only on your
              device.
            </p>
          </section>

          <section className="space-y-4 border-t border-line pt-12 first:border-t-0 first:pt-0">
            <h2 className="text-base font-semibold text-ink">Contact</h2>
            <p className="text-[15px] leading-[1.75]">
              Questions about this policy can be sent to{" "}
              <TextLink href="mailto:hi@areeb.dev" tone="quiet">
                hi@areeb.dev
              </TextLink>{" "}
              or raised by opening an issue on{" "}
              <TextLink href={REPO_LINKS.issues} tone="quiet">
                GitHub
              </TextLink>
              .
            </p>
          </section>
        </EnglishContent>
      </div>
    </main>
  );
}
