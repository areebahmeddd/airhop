// The phone's side of the watch companion: the state it pushes (the badge's
// unread count, whether panic is allowed, the last answer), coalesced and never
// repeated, and the panic request answered once, by the screen's wipe when one
// is up and the headless fallback otherwise, joining a wipe already running.

const mockSetState = jest.fn<Promise<void>, [string]>(() => Promise.resolve());
const mockTake = jest.fn<Promise<string | null>, []>(() =>
  Promise.resolve(null),
);
const mockEnd = jest.fn<Promise<void>, []>(() => Promise.resolve());
let mockWipePending = false;

jest.mock("@bridge/NativeAirhopWatch", () => ({
  __esModule: true,
  default: {
    setState: (json: string) => mockSetState(json),
    takePanicRequest: () => mockTake(),
    endPanicRequest: () => mockEnd(),
    addListener: () => undefined,
    removeListeners: () => undefined,
  },
}));

// The iOS request event, captured so a test can fire it.
let mockEvent: (() => void) | null = null;
jest.mock("../native-events", () => ({
  nativeEvents: () => ({
    addListener: (_name: string, listener: () => void) => {
      mockEvent = listener;
    },
  }),
}));

let mockRunning: Promise<{ keysDestroyed: boolean }> | null = null;
jest.mock("../panic-wipe", () => ({
  runningPanicWipe: () => mockRunning,
}));

jest.mock("../wipe-marker", () => ({
  isPanicWipePending: () => mockWipePending,
}));

import type * as ChatStore from "@store/chat-store";
import type * as SettingsStore from "@store/settings-store";
import type * as WatchLink from "../watch-link";

// Module state (started, the last answer) lives per load, so each test loads
// the link afresh, with the stores it reads from the same registry.
let link: typeof WatchLink;
let chat: typeof ChatStore.useChatStore;
let settings: typeof SettingsStore.useSettingsStore;

const sent = (): unknown[] =>
  mockSetState.mock.calls.map(([json]) => JSON.parse(json) as unknown);

const flush = async (): Promise<void> => {
  for (let i = 0; i < 10; i++) await Promise.resolve();
};

beforeAll(() => {
  jest.useFakeTimers();
});

beforeEach(() => {
  mockSetState.mockClear().mockImplementation(() => Promise.resolve());
  mockTake.mockReset().mockResolvedValue(null);
  mockEnd.mockClear();
  mockWipePending = false;
  mockRunning = null;
  mockEvent = null;
  jest.isolateModules(() => {
    link = jest.requireActual<typeof WatchLink>("../watch-link");
    chat =
      jest.requireActual<typeof ChatStore>("@store/chat-store").useChatStore;
    settings = jest.requireActual<typeof SettingsStore>(
      "@store/settings-store",
    ).useSettingsStore;
  });
  chat.setState({ unreadCounts: {}, mutedChannels: [] });
  settings.getState().setWatchPanicEnabled(false);
});

describe("watchStatePayload", () => {
  it("carries the version, count and permission, and an answer only when there is one", () => {
    expect(JSON.parse(link.watchStatePayload(3, true, null))).toEqual({
      v: 1,
      unread: 3,
      panic: true,
    });
    expect(
      JSON.parse(
        link.watchStatePayload(0, false, { id: "r1", outcome: "erased" }),
      ),
    ).toEqual({
      v: 1,
      unread: 0,
      panic: false,
      answer: { id: "r1", outcome: "erased" },
    });
  });
});

describe("state", () => {
  it("pushes the badge's count at start, leaving muted conversations out", async () => {
    chat.setState({
      unreadCounts: { "#mesh": 2, "dm:a": 3 },
      mutedChannels: ["#mesh"],
    });
    link.startWatchLink(jest.fn());
    await flush();
    expect(sent()).toEqual([{ v: 1, unread: 3, panic: false }]);
  });

  it("coalesces a burst of arrivals into one push", () => {
    link.startWatchLink(jest.fn());
    mockSetState.mockClear();
    chat.setState({ unreadCounts: { "dm:a": 1 } });
    chat.setState({ unreadCounts: { "dm:a": 2 } });
    chat.setState({ unreadCounts: { "dm:a": 3 } });
    expect(mockSetState).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1_000);
    expect(sent()).toEqual([{ v: 1, unread: 3, panic: false }]);
  });

  it("never repeats an unchanged state", () => {
    link.startWatchLink(jest.fn());
    mockSetState.mockClear();
    chat.setState({ mutedChannels: [] });
    jest.advanceTimersByTime(1_000);
    expect(mockSetState).not.toHaveBeenCalled();
  });

  it("sends the permission at once", () => {
    link.startWatchLink(jest.fn());
    mockSetState.mockClear();
    settings.getState().setWatchPanicEnabled(true);
    expect(sent()).toEqual([{ v: 1, unread: 0, panic: true }]);
  });

  it("tries a refused push again on the next change", async () => {
    mockSetState.mockImplementationOnce(() =>
      Promise.reject(new Error("UNSUPPORTED")),
    );
    link.startWatchLink(jest.fn());
    await flush();
    chat.setState({ unreadCounts: { "dm:a": 1 } });
    chat.setState({ unreadCounts: {} });
    jest.advanceTimersByTime(1_000);
    expect(mockSetState).toHaveBeenCalledTimes(2);
  });
});

describe("a phone with no watch link", () => {
  it("stops pushing and hides the setting once native says unsupported", async () => {
    mockSetState.mockImplementation(() =>
      Promise.reject(Object.assign(new Error("no"), { code: "UNSUPPORTED" })),
    );
    link.startWatchLink(jest.fn());
    await flush();
    expect(link.watchLinkAvailable()).toBe(false);
    chat.setState({ unreadCounts: { "#mesh": 2 } });
    jest.advanceTimersByTime(1_000);
    expect(mockSetState).toHaveBeenCalledTimes(1);
  });

  it("retries a refused write on the next change", async () => {
    mockSetState.mockImplementationOnce(() =>
      Promise.reject(Object.assign(new Error("no"), { code: "SEND_FAILED" })),
    );
    link.startWatchLink(jest.fn());
    await flush();
    expect(link.watchLinkAvailable()).toBe(true);
    // The same state again, which only a forgotten failure sends.
    chat.setState({ unreadCounts: {} });
    jest.advanceTimersByTime(1_000);
    expect(mockSetState).toHaveBeenCalledTimes(2);
  });
});

describe("panic request", () => {
  it("refuses while the setting is off, and wipes nothing", async () => {
    const fallback = jest.fn();
    mockTake.mockResolvedValueOnce("r1");
    link.startWatchLink(fallback);
    await link.answerPanicRequest();
    expect(fallback).not.toHaveBeenCalled();
    expect(sent().at(-1)).toEqual({
      v: 1,
      unread: 0,
      panic: false,
      answer: { id: "r1", outcome: "refused" },
    });
    expect(mockEnd).toHaveBeenCalledTimes(1);
  });

  it("runs the screen's wipe over the fallback, and reports the keys gone", async () => {
    settings.getState().setWatchPanicEnabled(true);
    const fallback = jest.fn();
    const screen = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    link.startWatchLink(fallback);
    await flush();
    link.setWatchWipeRunner(screen);
    mockTake.mockResolvedValueOnce("r2");
    await link.answerPanicRequest();
    expect(screen).toHaveBeenCalledTimes(1);
    expect(fallback).not.toHaveBeenCalled();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r2", outcome: "erased" },
    });
  });

  it("falls back to the headless wipe with no screen", async () => {
    settings.getState().setWatchPanicEnabled(true);
    const fallback = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    mockTake.mockResolvedValueOnce("r3");
    link.startWatchLink(fallback);
    await link.answerPanicRequest();
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it("never claims the keys gone when the keychain refused or the wipe threw", async () => {
    settings.getState().setWatchPanicEnabled(true);
    link.startWatchLink(() => Promise.resolve({ keysDestroyed: false }));
    await flush();
    mockTake.mockResolvedValueOnce("r4");
    await link.answerPanicRequest();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r4", outcome: "keys_kept" },
    });

    link.setWatchWipeRunner(() => Promise.reject(new Error("boom")));
    mockTake.mockResolvedValueOnce("r5");
    await link.answerPanicRequest();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r5", outcome: "keys_kept" },
    });
  });

  it("joins a wipe already running and reports its result, whatever the setting", async () => {
    mockWipePending = true;
    mockRunning = Promise.resolve({ keysDestroyed: true });
    const fallback = jest.fn();
    mockTake.mockResolvedValueOnce("r6");
    link.startWatchLink(fallback);
    await link.answerPanicRequest();
    expect(fallback).not.toHaveBeenCalled();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r6", outcome: "erased" },
    });
    expect(mockEnd).toHaveBeenCalledTimes(1);
  });

  it("finishes a wipe a dead session left half done, whatever the setting", async () => {
    mockWipePending = true;
    const fallback = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    mockTake.mockResolvedValueOnce("r11");
    link.startWatchLink(fallback);
    await link.answerPanicRequest();
    expect(fallback).toHaveBeenCalledTimes(1);
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r11", outcome: "erased" },
    });
  });

  it("tells the watch panic is off and how the wipe ended, in one state", async () => {
    settings.getState().setWatchPanicEnabled(true);
    // The wipe resets settings, so the permission goes before the answer does.
    const wipe = jest.fn(() => {
      settings.getState().setWatchPanicEnabled(false);
      return Promise.resolve({ keysDestroyed: true });
    });
    mockTake.mockResolvedValueOnce("r12");
    link.startWatchLink(wipe);
    await link.answerPanicRequest();
    expect(sent().at(-1)).toEqual({
      v: 1,
      unread: 0,
      panic: false,
      answer: { id: "r12", outcome: "erased" },
    });
  });

  it("gives every caller the answer in flight, then takes again", async () => {
    settings.getState().setWatchPanicEnabled(true);
    const fallback = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    link.startWatchLink(fallback);
    mockTake.mockClear().mockResolvedValueOnce("r7");
    const first = link.answerPanicRequest();
    const second = link.answerPanicRequest();
    expect(second).toBe(first);
    await first;
    // The second call's request may have landed after the first take.
    expect(mockTake).toHaveBeenCalledTimes(2);
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it("answers a request that woke the app once a screen registers, not before", async () => {
    settings.getState().setWatchPanicEnabled(true);
    const fallback = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    const screen = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    mockTake.mockResolvedValueOnce("r8");
    link.startWatchLink(fallback);
    await flush();
    expect(mockTake).not.toHaveBeenCalled();
    link.setWatchWipeRunner(screen);
    await flush();
    expect(screen).toHaveBeenCalledTimes(1);
    expect(fallback).not.toHaveBeenCalled();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r8", outcome: "erased" },
    });
  });

  it("leaves an iOS request event to the screen, never the headless wipe", async () => {
    settings.getState().setWatchPanicEnabled(true);
    const fallback = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    const screen = jest.fn(() => Promise.resolve({ keysDestroyed: true }));
    link.startWatchLink(fallback);
    mockTake.mockResolvedValueOnce("r9");
    mockEvent?.();
    await flush();
    expect(mockTake).not.toHaveBeenCalled();

    link.setWatchWipeRunner(screen);
    await flush();
    expect(screen).toHaveBeenCalledTimes(1);

    mockTake.mockResolvedValueOnce("r10");
    mockEvent?.();
    await flush();
    expect(screen).toHaveBeenCalledTimes(2);
    expect(fallback).not.toHaveBeenCalled();
  });

  it("ends nothing when no request was waiting", async () => {
    link.startWatchLink(jest.fn());
    await link.answerPanicRequest();
    expect(mockTake).toHaveBeenCalledTimes(1);
    expect(mockEnd).not.toHaveBeenCalled();
  });
});
