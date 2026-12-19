// Single source of truth for how a peer is named in the UI.
//
// Several names can exist for one peer, and a screen that calls
// peerIDToUsername() directly shows the generated "swift-otter-42" where
// another shows their nickname, so one peer reads as two people. Every screen
// resolves through here instead.
//
// Precedence, most trusted first:
//   1. Local nickname: a name the user typed for a contact whose keys they
//      hold. Theirs to choose, so it outranks anything the peer asserts.
//   2. Contact nickname: what the peer called themselves when saved, on their
//      card or in the announce heard when they were messaged.
//   3. Announced nickname: what the peer calls themselves over the mesh.
//   4. Generated username: deterministic from the peer ID; always available.
//
// The first two both come back from `nicknameFor`, which prefers the local one.
// `resolvePeerOwnName` below skips it, for the one place that has to show who
// the peer says they are rather than what the user has filed them under.
//
// A Nostr-only correspondent (`nostr_<pubkey>`) has no peer ID to derive from,
// so it gets a short npub-style label instead of a nonsense generated name.

import { geohashDisplayName } from "@core/nostr/geohash-identity";
import { type ChatMessage, useChatStore } from "@store/chat-store";
import { useContactsStore } from "@store/contacts-store";
import { usePeerStore } from "@store/peer-store";
import {
  isNostrId,
  NOSTR_ID_PREFIX,
  nostrShortLabel,
  peerIDToUsername,
} from "./username";

// A Nostr/geohash pseudonym (`nostr_<pubkey>`) is named the same way the cell
// chat names it (and the same way bitchat does): `anon#<last4>` of the pubkey,
// or `<nick>#<last4>`, never the npub label, so the person seen as "anon#ed17"
// in the channel is not "npub...d4ed17" in the DM header, the DM list or the
// contact-info sheet. The stored message senderNickname uses this exact form.
function nostrPseudonym(peerID: string): string {
  const pubkey = peerID.slice(NOSTR_ID_PREFIX.length);
  // Their geohash nickname rides the `n` tag on channel messages and nothing
  // else (a geo DM carries none), so the pubkey alone can only ever produce
  // "anon#last4". Recorded for the conversation; see geoDmNames.
  const known = useChatStore.getState().geoDmNames[pubkey];
  if (known !== undefined && known.length > 0) return known;
  return geohashDisplayName(pubkey);
}

// Name shown for a sender inside a PUBLIC channel.
//
// Public channels are open to anyone in range, so the nickname a peer announces
// is self-asserted and unverified. Two people can claim the same one, whether
// by coincidence or to impersonate. Suffixing with the last 4 chars of the peer
// ID (which IS cryptographically bound, being the fingerprint of their Noise
// key) keeps them distinguishable. Same convention geohash channels use, so one
// person renders identically whether their message arrived over BLE or Nostr.
//
// DMs deliberately do NOT use this: there the peer is a specific verified
// session, not one of a crowd.
export function channelSenderName(
  peerID: string,
  announcedNickname?: string,
): string {
  const contactName = useContactsStore.getState().nicknameFor(peerID);
  const announced =
    announcedNickname !== undefined && announcedNickname.length > 0
      ? announcedNickname
      : undefined;
  const nick = contactName ?? announced;

  // A Nostr sender's public-key tail already identifies them uniquely, so no
  // fingerprint suffix when it is the fallback. A trusted or announced name
  // still wins, kept distinguishable with the same tail.
  if (isNostrId(peerID)) {
    return nick ? `${nick}#${peerID.slice(-4)}` : nostrShortLabel(peerID);
  }

  const base = nick ?? peerIDToUsername(peerID);
  return `${base}#${peerID.slice(-4)}`;
}

// A channel sender whose ID is only claimed: the Nostr copy of a private
// channel message is signed with a key every member holds, so any member can
// write any peer ID into it. Only the name they assert is shown, never the name
// a contact is saved under, which would otherwise be theirs to borrow.
export function unverifiedSenderName(
  peerID: string,
  assertedNickname: string,
): string {
  const base =
    assertedNickname.length > 0 ? assertedNickname : peerIDToUsername(peerID);
  return `${base}#${peerID.slice(-4)}`;
}

// Resolve outside React (services, stores, event handlers).
export function resolveDisplayName(peerID: string): string {
  if (isNostrId(peerID)) return nostrPseudonym(peerID);

  const contactName = useContactsStore.getState().nicknameFor(peerID);
  if (contactName !== undefined) return contactName;

  const announced = usePeerStore.getState().getPeer(peerID)?.nickname;
  if (announced !== undefined && announced.length > 0) return announced;

  return peerIDToUsername(peerID);
}

// The name the peer goes by, ignoring any local label the user has put on them.
//
// The same chain as above minus step 1, and it exists for one screen: the
// contact sheet shows this beside the name it displays, so renaming somebody
// never hides who they say they are. Everywhere else wants resolveDisplayName.
export function resolvePeerOwnName(peerID: string): string {
  if (isNostrId(peerID)) return nostrPseudonym(peerID);

  const own = useContactsStore.getState().ownNicknameFor(peerID);
  if (own !== undefined) return own;

  const announced = usePeerStore.getState().getPeer(peerID)?.nickname;
  if (announced !== undefined && announced.length > 0) return announced;

  return peerIDToUsername(peerID);
}

// The name a reply quotes the author of `row` under. A local label never
// leaves the phone, so a message shown under one is quoted under the name its
// author goes by, keeping any "#abcd" tail the row carries. The author's own
// copy carries that name, so the quote taps through on their side too.
export function quotedSenderName(
  row: Pick<ChatMessage, "senderID" | "senderNickname" | "isMine">,
): string {
  if (row.isMine) return row.senderNickname;
  const contacts = useContactsStore.getState();
  const local = contacts.getContact(row.senderID)?.localNickname;
  if (local === undefined || local.length === 0) return row.senderNickname;
  const tail = /#[0-9a-f]{4}$/i.exec(row.senderNickname)?.[0] ?? "";
  const own =
    contacts.ownNicknameFor(row.senderID) ?? resolvePeerOwnName(row.senderID);
  return own + tail;
}
