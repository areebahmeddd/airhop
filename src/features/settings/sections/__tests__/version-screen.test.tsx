// The update button hands off to the store, which decides whether there is an
// update. Airhop itself sends nothing.

import { APP_STORE_URL, PLAY_STORE_URL } from "@data/app-info";
import { t } from "@i18n";
import { render, screen, userEvent } from "@testing-library/react-native";
import { Linking, Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import VersionScreen from "../version-screen";

// The first render loads the icon font and the whole settings tree, which can
// take several seconds on a cold CI runner.
jest.setTimeout(30_000);

const fetchMock = jest.fn();

const METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

beforeEach(() => {
  fetchMock.mockReset();
  globalThis.fetch = fetchMock as unknown as typeof fetch;
});

afterEach(() => {
  jest.restoreAllMocks();
});

async function renderScreen(): Promise<void> {
  await render(
    <SafeAreaProvider initialMetrics={METRICS}>
      <VersionScreen onBack={() => {}} />
    </SafeAreaProvider>,
  );
}

// Case-sensitive substring match: a rich-text sentence splits around its
// nodes, so a catalog fragment is only ever part of a Text's content.
function containing(text: string): RegExp {
  return new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
}

describe("the update button", () => {
  async function pressCheck(): Promise<jest.SpyInstance> {
    // React Native's preset already mocks openURL, so a spy shares its calls.
    const openURL = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    openURL.mockClear();
    const user = userEvent.setup();
    await renderScreen();
    await user.press(
      screen.getByRole("button", { name: t("settings.version.check") }),
    );
    return openURL;
  }

  it("opens the Play listing on Android, with no request of its own", async () => {
    jest.replaceProperty(Platform, "OS", "android");
    const openURL = await pressCheck();
    expect(openURL).toHaveBeenCalledWith(PLAY_STORE_URL);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("opens the App Store on iOS", async () => {
    jest.replaceProperty(Platform, "OS", "ios");
    const openURL = await pressCheck();
    expect(openURL).toHaveBeenCalledWith(APP_STORE_URL);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

// One sentence from the catalog, so a translator can move the heart and the
// name wherever their language puts them.
describe("the credit line", () => {
  it("renders the catalog sentence around the heart and the author", async () => {
    await renderScreen();

    for (const part of t("settings.version.credit").split(/\{\w+\}/)) {
      if (part.trim() !== "") {
        expect(screen.getByText(containing(part))).toBeOnTheScreen();
      }
    }
    expect(
      screen.getAllByLabelText(t("settings.version.heart_a11y")).length,
    ).toBeGreaterThan(0);
  });
});
