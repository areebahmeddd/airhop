// Privacy Policy, rendered in-app. Mirrors the content and structure
// published at airhop.1mindlabs.org/privacy-policy, with the same bullets and
// bold emphasis, minus the one section ("This website") that only applies
// to the landing site itself.

import React from "react";
import LegalDocScreen, { type LegalSection } from "./legal-doc-screen";

interface Props {
  onBack: () => void;
}

const SECTIONS: LegalSection[] = [
  {
    heading: "Summary",
    paragraphs: [
      {
        bullets: [
          "No project-operated accounts or messaging servers.",
          "No analytics, advertising, telemetry, or tracking of any kind.",
          "No sale of user data.",
          "Your identity keys are created and kept only on your device.",
          "All source code is [open source](https://github.com/areebahmeddd/airhop). The storage, networking, and cryptography described here can be verified in the code.",
        ],
      },
    ],
  },
  {
    heading: "What Airhop stores on your device",
    paragraphs: [
      "Airhop stores data only on your device. None of it is transmitted to us.",
      {
        bullets: [
          "**Identity keys.** An Ed25519 signing key and a Noise static key are generated locally when you set up the app and stored in your device's secure storage (iOS Keychain or Android Keystore). A Nostr key and a separate identity for each location cell you use are derived from that signing key rather than stored separately. One-time prekeys, which let someone leave you a protected message while you are away, are random keys kept in the same secure storage. Your public keys are shared with peers you communicate with. **Private keys never leave your device**, except when you move Airhop to a new phone of your own, which sends them directly between the two phones over your local network, encrypted, after your phone confirms it is you.",
          "**Display name and preferences.** Your generated display name, any names you give your contacts, and app settings are stored locally.",
          "**Message history.** Conversations are stored locally on your device and are never sent to us. They are protected by the operating system's app sandbox and whole-device encryption, not by a separate app-level cipher, so a person with access to an unlocked device can read them. Delete a conversation at any time, wipe everything with panic wipe, or set Disappearing messages for a chat, or as the default for new chats, to clear messages after 1, 7 or 30 days.",
          "**Private group state.** Group names, member lists, and the current group key are stored locally so you can keep reading the group. A change to the group that a member or a relay has not yet accepted waits on your device, for up to seven days, until it can be delivered. They are removed by panic wipe or by removing the app.",
          "**Bulletin-board notices.** Signed public notices, and the deletion markers that retract them, persist until the author's chosen expiry, at most seven days. These are public to the mesh or area they were posted to, not private messages. A note left in a location channel with no expiry goes only to Nostr relays, which keep it under their own policies.",
          "**Media attachments.** Photos, videos, voice notes, and files you send or receive are written to the app's cache so they stay viewable. They are deleted automatically once they pass the retention window set in General (seven days by default), and also by panic wipe, by clearing the cache in settings, or by removing the app. Received files share a 100 MiB budget, and the oldest are removed first once it is full.",
          "**Queued outgoing messages.** A private message that has not yet been delivered stays in a local queue on your device so it can be sent once the recipient is reachable again. It is **dropped after seven days** if it never goes through.",
          "**Courier envelopes.** If your device acts as a mesh courier for another user, it may hold an opaque end-to-end encrypted envelope for up to 24 hours. **The courier cannot read the contents.**",
          "**Ecash wallet.** Cashu tokens are bearer instruments, so they are kept in a separate file encrypted with AES-256 under a key held in your device's secure storage. The same file holds the mints you added, their public keys, and your transaction history (amounts, timestamps, and the mint involved). The wallet's twelve-word recovery phrase is created when the wallet is first set up and lives in secure storage alongside your identity keys, never in the wallet file. **No payment backend is involved and none of this is transmitted to us.**",
        ],
      },
    ],
  },
  {
    heading: "What is shared with nearby peers",
    paragraphs: [
      "When the app is running, nearby mesh devices can receive:",
      {
        bullets: [
          "**Display name and public keys.** Your display name, which the app generates from your public key, and your public identity keys. Your Nostr key is never broadcast: it goes only to a contact, or someone you have messaged, inside your encrypted session.",
          "**Messages.** What you send to public channels or directly to another peer.",
          "**Bulletin-board notices.** What you post to the board, which stays readable until it expires.",
          "**Offline-message keys.** A batch of single-use public keys, so someone can leave you a protected message while you are offline. These contain no private information.",
          "**Group traffic.** Encrypted group traffic, which nearby devices relay but cannot read unless they are members of that group.",
          "**Live voice.** Only if you turn it on. Holding the mic then streams your voice to everyone in Bluetooth range as you speak. A public burst is signed but not encrypted, the same as a room attachment. In a direct message it stays inside that peer's encrypted session, and in a private group it is sealed to each member in range inside theirs. When you let go in the room or a direct message, the same audio is also sent as an ordinary voice note.",
          "**Live video.** Only if you turn it on, and only while you choose to go live. Your camera, and your microphone unless you mute it, stream to everyone in Bluetooth range. Like live voice, a public stream is signed but not encrypted, and in a direct message it stays inside that peer's encrypted session. When it ends, a short stream is also sent as an ordinary video, and everyone who received it keeps a recording.",
          "**Screenshot notices.** In private conversations only. Taking a screenshot in a direct message, private group, or private channel tells the people in it that you did, under your display name. Android 13 is the exception: it cannot detect a screenshot without a media permission Airhop does not hold, so no notice is sent there. In the public Bluetooth room and location channels nothing is sent, because announcing it there would record that you were present. The screenshot itself is never sent.",
          "**Signal strength.** Approximate Bluetooth signal strength, radio metadata visible to any nearby receiver.",
        ],
      },
      "Private text messages are encrypted end-to-end and readable only by the intended recipient. Public channel messages are visible to all participants in that channel.",
      "**Attachments are a partial exception: a photo, video, voice note, or file posted to the public Bluetooth room is signed but not encrypted.** That is the format bitchat reads, and matching it is what lets the two apps exchange media at all. Because attachments relay hop by hop, any device carrying a room attachment can read it, so treat one as visible to the mesh rather than private. A direct attachment is always sealed inside that person's encrypted session, so no relay can read it. It is never sent in readable form: if the other app cannot open a sealed attachment, the send is refused and you are told why.",
      "Nearby mesh devices are not limited to Airhop. [bitchat](https://bitchat.free) is a separate, compatible app that can join the same mesh and receive this same data. bitchat is an independent project with its own codebase, not operated or audited by us.",
    ],
  },
  {
    heading: "Local network (optional)",
    paragraphs: [
      "Airhop can carry the mesh over a Wi-Fi network you are already joined to, which is the only way an iPhone and an Android phone reach each other without Bluetooth. Finding other devices uses mDNS, the same mechanism a printer uses to appear on a network.",
      "**An mDNS announcement is readable by every device on that network, and by whoever runs it.** Network equipment commonly logs it, so on a workplace, campus, hotel or venue network this can tell the operator that a device there is running Airhop, with a timestamp. Bluetooth reaches only as far as the radio does and is not recorded by infrastructure.",
      "What the announcement contains is deliberately empty of history: **a random name, generated fresh each time the transport starts.** It is never your peer ID or any other lasting identifier, so records from two different networks cannot be matched to show the same phone was on both. Your identity is proven only after a connection is made, inside the same encryption every other transport uses.",
      "With it on, your phone also hands the private address and port it listens on to Airhop phones it already has an encrypted session with, inside that session, so the two can connect on a network that hides devices from each other. A phone connects only to an address on its own network, and keeps the connection only once the phone there proves who it is.",
      "Message contents are unaffected: they stay end-to-end encrypted exactly as over Bluetooth. What the network operator can observe is that connections exist, when, and roughly how much data moves, in the way any network operator can. Local network is off by default and stays off until you turn it on.",
    ],
  },
  {
    heading: "Nostr and the internet (optional)",
    paragraphs: [
      "When Airhop uses the internet, it connects to public or user-selected Nostr relays to extend conversations beyond Bluetooth range.",
      {
        bullets: [
          "**Private messages.** Fallback messages use NIP-17 gift wraps. Relay operators can observe event timestamps, network metadata and the recipient's public key, but not the sender or the message content. Delivery and read receipts go the same way, gift wrapped, when the person who sent the message is out of Bluetooth range. Private group messages and group changes reach a member with no Bluetooth link the same way, gift wrapped to that member.",
          "**Public channel messages.** These include a channel identifier, timestamp, the public key for that cell, and your display name.",
          "**Your message relays.** So others know where to reach you, Airhop publishes the relays it reads private messages on, signed with your Nostr key. It names relays only, never who you talk to.",
          "**Photos and voice notes over the internet.** A photo or voice note for someone out of Bluetooth range, or a voice note to a group, is encrypted on your phone and uploaded to a public Blossom media server, with the link and key sent inside the private message or group post, as bitchat does. One sent to you is fetched when you tap it, or on its own from a verified contact or in a group. The server sees the IP address of whoever uploads or fetches the file and when, never the content, which the recipient checks against the digests the message carries. Nothing is uploaded or fetched with the internet switch off, or on iOS while Tor is on; on Android, Tor covers both.",
          "**Update check.** Check for updates asks GitHub for the latest release, and on Android an update you install downloads from there too, so GitHub sees your IP address. Nothing goes out with the internet switch off, or on iOS while Tor is on.",
          "**Third-party relays.** Nostr relays are operated by third parties whose retention and privacy practices are outside this project's control. A relay may refuse a request until the app signs in. Airhop signs in only when refused, with the key that request already belongs to, and never proves two of your keys on one connection, which would link them for that relay.",
        ],
      },
    ],
  },
  {
    heading: "Location channels (optional)",
    paragraphs: [
      "Location channels let you talk to people in the same area, and a fresh install joins them. Location permission is optional: Airhop asks for it after setup, and without it these channels reach only people nearby over Bluetooth.",
      {
        bullets: [
          "**Exact coordinates never leave your device** and are never stored. Your position is truncated to a grid cell: the smallest the app picks for you is roughly 150 meters across, and anything finer is a cell you choose yourself. The one exception is a location pin you choose to send in a direct message, which carries your real coordinates, encrypted to that person.",
          "A cell still reveals an approximate area to peers and relays. A finer cell reveals a smaller area.",
          "Each cell uses a separate key derived on your device, so by that key the cells you only read cannot be linked to one another, or to your main identity. A post is different: it carries your display name, and one made from inside the cell also goes over Bluetooth under your main identity, so posting links that cell to you.",
          "Revoking location permission stops the app resolving your cell. A location channel then opens only for a place you pick by hand, marked as teleported.",
        ],
      },
    ],
  },
  {
    heading: "Mesh bridge (optional)",
    paragraphs: [
      "A device with the mesh bridge enabled links your area's public #bluetooth channel with another Bluetooth crowd out of radio range, carrying that public chat between them over the internet. It only ever touches public #bluetooth traffic, never your private messages.",
      "To find the other crowd, it resolves your rough location and listens on Nostr relays for your area's cell, roughly 1.2 km across, and the cells around it, so those relays learn that area. Each copy it publishes is signed with a key for that cell rather than your main identity, but carries your display name and mesh peer ID, so those relays can see who posted and roughly where.",
      'A per-message "nearby only" control keeps any single message off the internet. Enabling it uses your own data connection and battery. Mesh bridge is off by default.',
    ],
  },
  {
    heading: "Internet gateway (optional)",
    paragraphs: [
      "A device with the gateway setting enabled relays location-channel messages on behalf of nearby devices that have no internet connection. The relayed messages are already public to that channel and are signed by their original author, so a gateway cannot read private content or alter what it carries. Enabling it uses your own data connection and battery. Internet gateway is off by default.",
    ],
  },
  {
    heading: "Tor routing (optional)",
    paragraphs: [
      "Airhop can route its internet traffic through Tor, using Arti built into the app. There is nothing separate to install. With Tor on, **relay operators cannot see your IP address.** Coverage differs by platform: on Android, Tor covers every web request the app makes, including mints and downloads. On iOS, it covers only the Nostr connections. Tor is off by default.",
      "Place names for location channels come from your phone's own geocoding service, which no app can route through Tor, so none are looked up while Tor is on or the internet switch is off. Tor also fails closed: if it cannot start, or a bridge you chose is refused, Airhop holds its internet traffic and tells you, rather than falling back to a direct connection.",
      "Tor hides your address from the relay, but not the fact that you are using Tor. On a direct connection the first hop goes to a publicly listed relay, so whoever runs your network can see Tor in use, and may block it. Bridges close that. A bridge is an unlisted entry point, and obfs4, Snowflake or WebTunnel sits in front of it so the connection looks like random noise or ordinary web traffic rather than Tor. All three are built into the app, and bridges are off by default.",
      "A bridge replaces the public relay your connection would normally start from, so it sees your address instead of that relay. Snowflake adds a volunteer's browser in front of the bridge, which sees the same. Neither can read what you send. **This project operates no bridge and no volunteer proxy**, and the built-in bridge addresses come from the Tor Project.",
    ],
  },
  {
    heading: "Ecash payments (optional)",
    paragraphs: [
      "Payments are off until you add a mint. Sending and receiving ecash over Bluetooth involves no server, no relay, and no mint: the two devices do it themselves, and nothing about the payment leaves them.",
      "Talking to a mint is different. It happens when you deposit, withdraw, refresh, or claim a token while online, and on its own once you are online, to settle coins you received offline, redeem a nutzap, or fetch a mint's keys to show a token in a chat.",
      {
        bullets: [
          "**What a mint can see.** Your IP address, the amounts you deposit and withdraw, and when. Mints are third parties whose retention and privacy practices are outside this project's control.",
          "**What a mint cannot see.** Who you are, who you paid, or which coins you deposited became which coins you spent. Cashu signs tokens blindly, so that link is severed by the math rather than by policy.",
          '**Tor.** On Android, Tor covers mint traffic along with the app\'s other web requests. On iOS, Tor only wraps Nostr connections, so **mint requests are blocked while Tor is on** unless you turn on "Allow mint traffic over clear net" in Settings. Mesh payments are unaffected either way.',
          "**Nutzaps are public.** A NIP-61 nutzap is an unencrypted Nostr event. The ecash is locked to the recipient so nobody else can spend it, but relays and observers can see that one public key paid another, and the amount. The encrypted-message fallback does not have this property.",
          "**Recovery phrase.** Created automatically when the wallet is first set up, so coins can be recovered from the start. It is stored only in your device's secure storage, is never transmitted, is never shown to a mint, and is displayed only after Face ID, a fingerprint or your passcode confirms it is you. Anyone who obtains it can spend your balance.",
        ],
      },
    ],
  },
  {
    heading: "Cryptography",
    paragraphs: [
      {
        bullets: [
          "**Private sessions.** Noise XX with X25519 and ChaCha20-Poly1305.",
          "**Forward secrecy.** Provided by the Double Ratchet for live conversations, and by single-use prekeys for messages left for someone who is offline, so an undelivered message stays protected even if a long-term key is compromised later. That needs their prekeys from the last week; without them, the message is sealed to their long-term key.",
          "**Messages over the internet.** Between two Airhop phones that have met, a message is sealed to a key the recipient handed over privately: a single-use key while any is left, otherwise a weekly key deleted 15 days after it was made. Receipts, and messages to someone you have not met, use the long-term key.",
          "**Private channels.** Messages use XChaCha20-Poly1305 under a key carried in the invite link, so anyone holding the link can read them.",
          "**Private groups.** Group messages use ChaCha20-Poly1305 under a shared group key. The member list is signed by a group admin with Ed25519.",
          "**Public notices.** Bulletin-board posts are Ed25519-signed so their author cannot be forged. They are deliberately public, not confidential.",
          "**Nostr events.** secp256k1 Schnorr signatures, with private messages sealed using key agreement, HKDF-SHA256, and XChaCha20-Poly1305, or with NIP-44 for someone writing from a standard Nostr app.",
          "**Ecash.** Cashu blind signatures, which stop a mint linking issuance to redemption, plus DLEQ proofs that let your device verify a token was genuinely signed by its mint with no network connection.",
          "**Implementation.** Airhop's own protocol cryptography uses the [@noble](https://github.com/paulmillr/noble-curves) library suite, which has been independently audited by Cure53.",
        ],
      },
      "**No cryptographic protection prevents a recipient from copying, screenshotting, or forwarding a message after reading it.** Airhop tells the other side when you screenshot a private conversation, where the phone can detect it, but that is a courtesy notice, not a control.",
    ],
  },
  {
    heading: "How long data is kept",
    paragraphs: [
      {
        bullets: [
          "**Undelivered private messages:** until delivered, or seven days, whichever comes first.",
          "**Courier envelopes carried for others:** until handed over, or 24 hours.",
          "**Public bulletin-board notices:** until the author's chosen expiry, at most seven days.",
          "**Media attachments:** deleted automatically after the window you choose in General (seven days by default, or 14 or 30). There is no keep-forever option. Also removed by clearing the cache, a panic wipe, or removing the app.",
          "**Messages:** until you delete them, or for 1, 7 or 30 days if you turn on Disappearing messages (off by default). In a direct message with another Airhop phone the timer is shared, so both phones delete their copy, counted from sending on one and from first reading on the other; with a bitchat user, in a chat started from a location channel, and in rooms, channels and groups, and for media in any chat, it applies to your phone only. Messages still being delivered, and payments sent to you in a direct message that you have not claimed, stay until they are done. Each chat keeps only its newest messages: 500 in a direct message, group or private channel, and 200 in a public one.",
          "**Groups, contacts, and keys:** until you delete them, run a panic wipe, or remove the app.",
          "**Wallet transaction history:** the most recent 500 entries, until you run a panic wipe or remove the app.",
          "**Anything sent to a Nostr relay:** according to that relay operator's own policy, which is outside our control.",
        ],
      },
    ],
  },
  {
    heading: "Your controls",
    paragraphs: [
      {
        bullets: [
          "**Panic wipe.** Erase all local keys, messages, queued mail, cached media, Tor state, notifications, and app data from the You tab. Photos you saved to your gallery belong to your phone's photo library and stay there, and on iPhone a Wi-Fi Aware pairing stays in the system's own list until you remove it in the Settings app.",
          "**Feature controls.** Tor routing, local network, the mesh bridge, the internet gateway, live voice and live video can each be turned on or off in settings, and location channels left unjoined. Anything already published to a relay cannot be recalled.",
          "**Wallet.** Remove a mint at any time from the Wallet tab. Removing one deletes the coins held there from this device, so withdraw or send them first. A panic wipe destroys the wallet file, its encryption key, and the recovery phrase together.",
          "**System permissions.** Bluetooth, location, microphone, camera, photo library, and notification access can each be revoked in your device settings at any time. Camera access is used to scan QR codes, to take photos, videos and video notes you choose to send, and to go live when you choose to.",
        ],
      },
    ],
  },
  {
    heading: "Children's privacy",
    paragraphs: [
      "Airhop has no account registration or age-verification system. The project does not knowingly collect personal data from children. Public channel messages, location channels, bulletin-board notices, and mesh traffic are visible to other participants and may be relayed onward by their devices.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "Material changes will be reflected in this document and its updated date. Because no personal data is held on project servers, a policy change cannot affect data that exists only on your device.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "Questions about this policy can be sent to [hi@areeb.dev](mailto:hi@areeb.dev) or raised by opening an issue on [GitHub](https://github.com/areebahmeddd/airhop/issues).",
    ],
  },
];

export default function PrivacyScreen({ onBack }: Props): React.JSX.Element {
  return (
    <LegalDocScreen
      title="Privacy Policy"
      lastUpdated="December 1, 2026"
      sections={SECTIONS}
      onBack={onBack}
    />
  );
}
