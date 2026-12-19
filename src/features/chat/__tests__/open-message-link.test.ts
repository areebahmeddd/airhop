// Someone else's link asks before it leaves Airhop; your own opens at once.

import { t } from "@i18n";
import { useAlertStore } from "@store/alert-store";
import { Linking } from "react-native";
import { openMessageLink } from "../open-message-link";

const openURL = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);

beforeEach(() => {
  openURL.mockClear();
  useAlertStore.getState().hide();
});

function pressAlertButton(text: string): void {
  const button = useAlertStore.getState().buttons.find((b) => b.text === text);
  expect(button).toBeDefined();
  useAlertStore.getState().hide();
  button?.onPress?.();
}

test("your own link opens without asking", () => {
  openMessageLink("www.example.org/a", false);
  expect(openURL).toHaveBeenCalledWith("https://www.example.org/a");
  expect(useAlertStore.getState().visible).toBe(false);
});

test("someone else's link asks first, naming the host that loads", () => {
  openMessageLink("https://bank.example@evil.example/login", true);
  const alert = useAlertStore.getState();
  expect(alert.visible).toBe(true);
  expect(alert.title).toBe("evil.example");
  expect(alert.message).toBe(t("chat.bubble.link_confirm_body"));
  expect(openURL).not.toHaveBeenCalled();

  pressAlertButton(t("chat.bubble.link_confirm_open"));
  expect(openURL).toHaveBeenCalledWith(
    "https://bank.example@evil.example/login",
  );
});

test("canceling opens nothing", () => {
  openMessageLink("https://example.org", true);
  pressAlertButton(t("common.cancel"));
  expect(openURL).not.toHaveBeenCalled();
});
