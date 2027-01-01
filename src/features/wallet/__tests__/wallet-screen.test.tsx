// The wallet screen with an unlocked wallet: it mounts, and the sheets that
// run their own clocks or steps open with their copy. Every sheet is a Modal of
// its own, and iOS drops one presented while another is still sliding out, so
// a chooser hands off only once the test says every sheet has gone.

import { t } from "@i18n";
import {
  createLightningDeposit,
  prepareSend,
  quoteSend,
  type LightningDeposit,
  type PreparedSend,
} from "@services/wallet-service";
import { usePeerStore } from "@store/peer-store";
import { useSettingsStore } from "@store/settings-store";
import {
  bootstrapWalletStorage,
  useWalletStore,
  whenWalletHydrated,
} from "@store/wallet-store";
import { act, render, screen, userEvent } from "@testing-library/react-native";
import { formatDuration, formatUnitAmount } from "@utils/format";
import { peerIDToUsername } from "@utils/username";
import type React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import WalletScreen from "../wallet-screen";

// The first render loads the icon font and the whole wallet tree, which can
// take several seconds on a cold CI runner.
jest.setTimeout(30_000);

jest.mock("@services/mesh-service", () => ({
  getMeshService: () => null,
  destroyMeshService: () => {},
}));

// The mint calls this suite reaches. The rest of the service is real.
jest.mock("@services/wallet-service", () => ({
  ...jest.requireActual("@services/wallet-service"),
  quoteSend: jest.fn(),
  // As with no mint in reach: the quote stands as priced.
  exactSendQuote: jest.fn((quote: unknown) => Promise.resolve(quote)),
  prepareSend: jest.fn(),
  createLightningDeposit: jest.fn(),
  claimLightningDeposit: jest.fn(() => Promise.resolve(0)),
}));

// No native half under jest. The banner it drives is not what this suite is
// about.
jest.mock("expo-network", () => ({
  useNetworkState: () => ({ isConnected: true, isInternetReachable: true }),
}));

// The copy glyph animates on Reanimated, which has no native half under jest.
jest.mock("@ui/components/copy-glyph", () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock("react-native-qrcode-svg", () => ({
  __esModule: true,
  default: () => null,
}));

// The sheet animates on Reanimated too, so here it is its contents while open,
// and `afterSheetsClose` queues each handoff for `flushHandoffs`.
let mockWaiting: (() => void)[] = [];
jest.mock("@ui/components/bottom-sheet", () => ({
  __esModule: true,
  default: ({
    visible,
    children,
  }: {
    visible: boolean;
    children: React.ReactNode;
  }) => (visible ? children : null),
  afterSheetsClose: (open: () => void) => {
    mockWaiting.push(open);
    return () => {};
  },
}));

const METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const MINT = "https://mint.example";
const PEER = "a1b2c3d4e5f60718";

beforeAll(async () => {
  await bootstrapWalletStorage();
  await whenWalletHydrated();
});

beforeEach(() => {
  mockWaiting = [];
  useSettingsStore.setState({ internetEnabled: true, torEnabled: false });
  useWalletStore.getState().clearAll();
  useWalletStore.getState().addMint(MINT);
  useWalletStore
    .getState()
    .addProofs(MINT, "sat", [
      { id: "00ab", amount: 64, secret: "s1", C: "02c1", verified: true },
    ]);
  usePeerStore.getState().clearAll();
});

afterEach(() => {
  jest.useRealTimers();
});

async function renderScreen(): Promise<void> {
  await render(
    <SafeAreaProvider initialMetrics={METRICS}>
      <WalletScreen />
    </SafeAreaProvider>,
  );
}

async function flushHandoffs(): Promise<void> {
  await act(async () => {
    for (const open of mockWaiting.splice(0)) open();
  });
}

it("opens a Lightning top-up and counts its invoice down each second", async () => {
  jest.useFakeTimers();
  const deposit: LightningDeposit = {
    txId: "tx-deposit",
    quoteId: "q1",
    invoice: "lnbc1000n1example",
    amount: 1000,
    unit: "sat",
    mintUrl: MINT,
    expiresAtMs: Date.now() + 120_000,
  };
  jest.mocked(createLightningDeposit).mockResolvedValue(deposit);

  await renderScreen();
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
  await user.press(
    screen.getByRole("button", { name: t("wallet.explain.receive") }),
  );
  await user.press(
    screen.getByRole("button", { name: t("wallet.choose.topup") }),
  );
  await flushHandoffs();
  expect(screen.getByText(t("wallet.ln.deposit_title"))).toBeTruthy();

  await user.type(
    screen.getByPlaceholderText(t("wallet.ln.amount_placeholder")),
    "1000",
  );
  await user.press(
    screen.getByRole("button", { name: t("wallet.ln.get_invoice") }),
  );
  expect(screen.getByText(deposit.invoice)).toBeTruthy();
  const remaining = Math.ceil(((deposit.expiresAtMs ?? 0) - Date.now()) / 1000);
  expect(
    screen.getByText(
      t("wallet.ln.waiting_expires", { countdown: formatDuration(remaining) }),
    ),
  ).toBeTruthy();

  await act(async () => {
    jest.advanceTimersByTime(1000);
  });
  expect(
    screen.getByText(
      t("wallet.ln.waiting_expires", {
        countdown: formatDuration(remaining - 1),
      }),
    ),
  ).toBeTruthy();
});

it("hands a built token to a person in range from the peer picker", async () => {
  const prepared: PreparedSend = {
    mintUrl: MINT,
    unit: "sat",
    amount: 21,
    spend: 21,
    fee: 0,
    exact: true,
    proofs: [],
    unverified: false,
    txId: "tx-send",
    token: "cashuBexample",
  };
  jest.mocked(quoteSend).mockResolvedValue(prepared);
  jest.mocked(prepareSend).mockResolvedValue(prepared);
  usePeerStore.getState().upsertPeer({
    peerID: PEER,
    nickname: "swift-falcon",
    lastSeenMs: Date.now(),
    noisePubKeyHex: "00".repeat(32),
    isDirect: true,
  });

  await renderScreen();
  const user = userEvent.setup();
  await user.press(
    screen.getByRole("button", { name: t("wallet.explain.send") }),
  );
  await user.press(
    screen.getByRole("button", { name: t("wallet.choose.token") }),
  );
  await flushHandoffs();
  await user.type(
    screen.getByPlaceholderText(t("wallet.send.amount_in", { unit: "sat" })),
    "21",
  );
  await user.press(
    screen.getByRole("button", { name: t("wallet.send.build") }),
  );
  await flushHandoffs();

  await user.press(
    screen.getByRole("button", { name: t("wallet.send.to_peer") }),
  );
  expect(screen.getByText(t("wallet.send.mesh_note"))).toBeTruthy();
  expect(
    screen.getByRole("button", {
      name: t("wallet.send.send_to", { name: peerIDToUsername(PEER) }),
    }),
  ).toBeTruthy();
});

it("starts a recovery phrase setup on its warning", async () => {
  await renderScreen();
  const user = userEvent.setup();
  await user.press(
    screen.getByRole("button", { name: t("wallet.backup.phrase") }),
  );
  await user.press(
    screen.getByRole("button", { name: t("wallet.backup.setup") }),
  );
  await flushHandoffs();
  expect(screen.getByText(t("wallet.backup.setup_title"))).toBeTruthy();
  expect(screen.getByText(t("wallet.backup.warn_secret"))).toBeTruthy();
});

it("opens the help sheet when asked from outside", async () => {
  await render(
    <SafeAreaProvider initialMetrics={METRICS}>
      <WalletScreen action={{ kind: "help" }} />
    </SafeAreaProvider>,
  );
  expect(screen.getByText(t("wallet.explain.title"))).toBeTruthy();
  expect(screen.getByText(t("wallet.explain.intro"))).toBeTruthy();
});

it("shows each mint's balance in its unit when consolidating", async () => {
  const other = "https://mint-two.example";
  useWalletStore.getState().clearAll();
  for (const [mint, amount] of [
    [MINT, 150],
    [other, 50],
  ] as const) {
    useWalletStore.getState().addMint(mint, { units: ["usd"] });
    useWalletStore
      .getState()
      .addProofs(mint, "usd", [
        { id: "00ab", amount, secret: `s-${mint}`, C: "02c1", verified: true },
      ]);
  }

  await renderScreen();
  const user = userEvent.setup();
  await user.press(
    screen.getByRole("button", { name: t("wallet.mint.title") }),
  );
  await user.press(
    screen.getByRole("button", { name: t("wallet.mint.consolidate") }),
  );
  await flushHandoffs();
  expect(
    screen.getByText(formatUnitAmount(150, "usd"), { exact: false }),
  ).toBeTruthy();
});

it("shows a mint's notice until it is closed, and again once it changes", async () => {
  const { updateMint } = useWalletStore.getState();
  updateMint(MINT, { motd: "Closing on January 8." });
  await renderScreen();
  expect(screen.getByText("Closing on January 8.")).toBeTruthy();

  const title = t("wallet.mint.notice", { mint: "mint.example" });
  const user = userEvent.setup();
  await user.press(
    screen.getByRole("button", {
      name: t("mesh.banner.dismiss", { label: title }),
    }),
  );
  expect(screen.queryByText("Closing on January 8.")).toBeNull();

  await act(async () => updateMint(MINT, { motd: "Closing on January 15." }));
  expect(screen.getByText("Closing on January 15.")).toBeTruthy();
});
