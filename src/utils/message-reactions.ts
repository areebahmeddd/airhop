// Which ID a reaction names a row by: the one bitchat-ios knows the message
// by, which is not always the row's own key.

import type { ChatMessage } from "@store/chat-store";

const MESH_ROW_PREFIX = "mesh-";
const GEO_ROW_PREFIX = "geo-";

// A received mesh-room row is keyed "mesh-" plus the content-stable ID, and a
// location row with no shared ID "geo-" plus the event ID; either way the ID
// itself is the part after the prefix. Anything else is the wire's own ID (a
// DM's or a group post's message ID) unless the row says otherwise.
export function reactionTargetID(
  row: Pick<ChatMessage, "id" | "reactionID">,
): string {
  if (row.reactionID !== undefined && row.reactionID.length > 0) {
    return row.reactionID;
  }
  if (row.id.startsWith(MESH_ROW_PREFIX)) {
    return row.id.slice(MESH_ROW_PREFIX.length);
  }
  if (row.id.startsWith(GEO_ROW_PREFIX)) {
    return row.id.slice(GEO_ROW_PREFIX.length);
  }
  return row.id;
}
