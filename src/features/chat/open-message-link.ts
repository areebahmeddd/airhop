// Opening a link from a message. Someone else's asks first: the browser is
// outside the mesh and Tor, so the site sees this phone's IP address when it
// loads, and in a public room anyone can post one. The title names the host the
// browser will load, which a long or crafted link can bury. Your own links
// open at once.

import { t } from "@i18n";
import { showAlert } from "@store/alert-store";
import { Linking } from "react-native";
import { linkHost, linkHref } from "./message-links";

export function openMessageLink(link: string, fromOthers: boolean): void {
  const href = linkHref(link);
  const open = (): void => void Linking.openURL(href).catch(() => {});
  if (!fromOthers) {
    open();
    return;
  }
  showAlert(linkHost(href) || href, t("chat.bubble.link_confirm_body"), [
    { text: t("chat.bubble.link_confirm_open"), onPress: open },
    { text: t("common.cancel"), style: "cancel" },
  ]);
}
