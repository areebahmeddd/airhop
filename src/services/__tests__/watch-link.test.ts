// The phone's side of the watch link: the state it pushes and how it answers a
// panic request.

const mockSetState = jest.fn<Promise<void>, [string]>(() => Promise.resolve());
const mockTake = jest.fn<Promise<string | null>, []>(() =>
  Promise.resolve(null),
);
const mockEnd = jest.fn<Promise<void>, []>(() => Promise.resolve());

jest.mock("@bridge/NativeAirhopWatch", () => ({
  __esModule: true,
  default: {
    setState: (json: string) => mockSetState(json),
    takePanicRequest: () => mockTake(),
    endPanicRequest: () => mockEnd(),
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

import type * as ChatStore from "@store/chat-store";
import type * as MeshStateStore from "@store/mesh-state-store";
import type * as ReactNative from "react-native";
import type * as WatchLink from "../watch-link";

// Module state (started, the last answer) lives per load, so each test loads
// the link afresh, with the store it reads from the same registry.
let link: typeof WatchLink;
let chat: typeof ChatStore.useChatStore;
let mesh: typeof MeshStateStore.useMeshStateStore;
let returnToForeground: () => void;
let reactNative: typeof ReactNative;

const sent = (): unknown[] =>
  mockSetState.mock.calls.map(([json]) => JSON.parse(json) as unknown);

const flush = async (): Promise<void> => {
  for (let i = 0; i < 50; i++) await Promise.resolve();
};

const erased = () => Promise.resolve({ keysDestroyed: true });

beforeAll(() => {
  jest.useFakeTimers();
});

beforeEach(() => {
  mockSetState.mockClear().mockImplementation(() => Promise.resolve());
  mockTake.mockReset().mockResolvedValue(null);
  mockEnd.mockClear();
  mockRunning = null;
  mockEvent = null;
  jest.resetModules();
  link = jest.requireActual<typeof WatchLink>("../watch-link");
  chat = jest.requireActual<typeof ChatStore>("@store/chat-store").useChatStore;
  mesh = jest.requireActual<typeof MeshStateStore>(
    "@store/mesh-state-store",
  ).useMeshStateStore;
  reactNative = jest.requireActual<typeof ReactNative>("react-native");
  jest
    .spyOn(reactNative.AppState, "addEventListener")
    .mockImplementation((_type, listener) => {
      returnToForeground = () => listener("active");
      return { remove: jest.fn() };
    });
  chat.setState({ unreadCounts: {}, mutedChannels: [] });
  mesh.setState({ hasIdentity: true });
});

describe("state", () => {
  it("pushes the badge's count once the identity is read, leaving muted conversations out", () => {
    mesh.setState({ hasIdentity: null });
    chat.setState({
      unreadCounts: { "#mesh": 2, "dm:a": 3 },
      mutedChannels: ["#mesh"],
    });
    link.startWatchLink(jest.fn());
    // Unknown, so the watch keeps what it last had.
    returnToForeground();
    expect(mockSetState).not.toHaveBeenCalled();
    mesh.getState().setHasIdentity(true);
    jest.advanceTimersByTime(1_000);
    expect(sent()).toEqual([{ v: 1, unread: 3 }]);
  });

  it("sends no count for a phone with no identity", () => {
    mesh.setState({ hasIdentity: null });
    link.startWatchLink(jest.fn());
    mesh.getState().setHasIdentity(false);
    jest.advanceTimersByTime(1_000);
    expect(sent()).toEqual([{ v: 1 }]);
  });

  it("coalesces a burst of arrivals into one push", () => {
    link.startWatchLink(jest.fn());
    chat.setState({ unreadCounts: { "dm:a": 1 } });
    chat.setState({ unreadCounts: { "dm:a": 2 } });
    chat.setState({ unreadCounts: { "dm:a": 3 } });
    expect(mockSetState).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1_000);
    expect(sent()).toEqual([{ v: 1, unread: 3 }]);
  });

  it("never repeats an unchanged state", () => {
    link.startWatchLink(jest.fn());
    returnToForeground();
    mockSetState.mockClear();
    chat.setState({ mutedChannels: [] });
    jest.advanceTimersByTime(1_000);
    expect(mockSetState).not.toHaveBeenCalled();
  });

  it("reaches a watch set up later, once the app is back on screen", async () => {
    mockSetState.mockImplementationOnce(() =>
      Promise.reject(new Error("UNSUPPORTED")),
    );
    link.startWatchLink(jest.fn());
    returnToForeground();
    await flush();
    returnToForeground();
    await flush();
    expect(mockSetState).toHaveBeenCalledTimes(2);
    // Sent, so the next return has nothing to add.
    returnToForeground();
    expect(mockSetState).toHaveBeenCalledTimes(2);
  });

  it("retries a refused write on the next change", async () => {
    mockSetState.mockImplementationOnce(() =>
      Promise.reject(new Error("SEND_FAILED")),
    );
    link.startWatchLink(jest.fn());
    returnToForeground();
    await flush();
    // An unchanged state, which only a forgotten failure sends again.
    chat.setState({ unreadCounts: {} });
    jest.advanceTimersByTime(1_000);
    expect(mockSetState).toHaveBeenCalledTimes(2);
  });
});

describe("panic request", () => {
  it("runs the screen's wipe over the fallback, and reports the keys gone", async () => {
    const fallback = jest.fn();
    const screen = jest.fn(erased);
    link.startWatchLink(fallback);
    await flush();
    link.setWatchWipeRunner(screen);
    mockTake.mockResolvedValueOnce("r1");
    await link.answerPanicRequest();
    expect(screen).toHaveBeenCalledTimes(1);
    expect(fallback).not.toHaveBeenCalled();
    expect(sent().at(-1)).toEqual({
      v: 1,
      unread: 0,
      answer: { id: "r1", outcome: "erased" },
    });
    expect(mockEnd).toHaveBeenCalledTimes(1);
  });

  it("falls back to the headless wipe with no screen", async () => {
    // As panicWipe leaves it.
    const fallback = jest.fn(() => {
      mesh.getState().setHasIdentity(false);
      return erased();
    });
    mockTake.mockResolvedValueOnce("r2");
    link.startWatchLink(fallback);
    await link.answerPanicRequest();
    expect(fallback).toHaveBeenCalledTimes(1);
    expect(sent()).toEqual([{ v: 1, answer: { id: "r2", outcome: "erased" } }]);
  });

  it("never claims the keys gone when the keychain refused or the wipe threw", async () => {
    link.startWatchLink(() => Promise.resolve({ keysDestroyed: false }));
    await flush();
    mockTake.mockResolvedValueOnce("r3");
    await link.answerPanicRequest();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r3", outcome: "keys_kept" },
    });

    link.setWatchWipeRunner(() => Promise.reject(new Error("boom")));
    mockTake.mockResolvedValueOnce("r4");
    await link.answerPanicRequest();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r4", outcome: "keys_kept" },
    });
  });

  it("joins a wipe already running and reports its result", async () => {
    mockRunning = erased();
    const fallback = jest.fn();
    mockTake.mockResolvedValueOnce("r5");
    link.startWatchLink(fallback);
    await link.answerPanicRequest();
    expect(fallback).not.toHaveBeenCalled();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r5", outcome: "erased" },
    });
  });

  it("answers every request it took with one wipe", async () => {
    const wipe = jest.fn(erased);
    mockTake.mockResolvedValueOnce("r6").mockResolvedValueOnce("r7");
    link.startWatchLink(wipe);
    await link.answerPanicRequest();
    expect(wipe).toHaveBeenCalledTimes(1);
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r7", outcome: "erased" },
    });
    expect(mockEnd).toHaveBeenCalledTimes(1);
  });

  it("holds the task until the answer has gone out", async () => {
    link.startWatchLink(jest.fn(erased));
    await flush();
    let delivered = (): void => undefined;
    mockSetState.mockImplementationOnce(
      () => new Promise((resolve) => (delivered = resolve)),
    );
    mockTake.mockResolvedValueOnce("r8");
    let done = false;
    const answered = link.answerPanicRequest().then(() => (done = true));
    await flush();
    expect(done).toBe(false);
    delivered();
    await answered;
    expect(mockEnd).toHaveBeenCalledTimes(1);
  });

  it("does not hold the task for an answer that cannot go out", async () => {
    link.startWatchLink(jest.fn(erased));
    await flush();
    mockSetState.mockImplementationOnce(() => new Promise(() => undefined));
    mockTake.mockResolvedValueOnce("r9");
    const answered = link.answerPanicRequest();
    await flush();
    expect(mockEnd).not.toHaveBeenCalled();
    jest.advanceTimersByTime(5_000);
    await answered;
    expect(mockEnd).toHaveBeenCalledTimes(1);
  });

  it("answers an Android request from the headless task", async () => {
    const { AppRegistry, Platform } = reactNative;
    jest.replaceProperty(Platform, "OS", "android");
    const register = jest
      .spyOn(AppRegistry, "registerHeadlessTask")
      .mockImplementation(() => undefined);
    const wipe = jest.fn(erased);
    link.startWatchLink(wipe);
    const [name, provider] = register.mock.calls[0];
    // The name AirhopWatchTaskService.kt starts.
    expect(name).toBe("Airhop.WatchPanic");
    mockTake.mockResolvedValueOnce("r10");
    await provider()(undefined);
    expect(wipe).toHaveBeenCalledTimes(1);
  });

  it("takes a request that lands while the last one is closing", async () => {
    const wipe = jest.fn(erased);
    link.startWatchLink(wipe);
    mockTake.mockResolvedValueOnce("r11");
    mockEnd.mockImplementationOnce(() => {
      mockTake.mockResolvedValueOnce("r12");
      void link.answerPanicRequest();
      return Promise.resolve();
    });
    await link.answerPanicRequest();
    expect(sent().at(-1)).toMatchObject({
      answer: { id: "r12", outcome: "erased" },
    });
    expect(wipe).toHaveBeenCalledTimes(1);
  });

  it("gives every caller the answer in flight", async () => {
    const fallback = jest.fn(erased);
    link.startWatchLink(fallback);
    mockTake.mockResolvedValueOnce("r13");
    const first = link.answerPanicRequest();
    const second = link.answerPanicRequest();
    expect(second).toBe(first);
    await first;
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it("leaves an iOS request event to the screen until it is lost", async () => {
    const fallback = jest.fn(erased);
    const screen = jest.fn(erased);
    link.startWatchLink(fallback);
    mockTake.mockResolvedValueOnce("r14");
    mockEvent?.();
    await flush();
    expect(mockTake).not.toHaveBeenCalled();

    link.setWatchWipeRunner(screen);
    await flush();
    expect(screen).toHaveBeenCalledTimes(1);

    mockTake.mockResolvedValueOnce("r15");
    mockEvent?.();
    await flush();
    expect(screen).toHaveBeenCalledTimes(2);
    expect(fallback).not.toHaveBeenCalled();

    // The error screen has replaced it.
    link.setWatchWipeRunner(null);
    mockTake.mockResolvedValueOnce("r16");
    mockEvent?.();
    await flush();
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it("never wipes when native has no request, even as undefined", async () => {
    mockTake.mockResolvedValueOnce(undefined as unknown as null);
    const wipe = jest.fn(erased);
    link.startWatchLink(wipe);
    link.setWatchWipeRunner(wipe);
    await flush();
    expect(wipe).not.toHaveBeenCalled();
    expect(mockSetState).not.toHaveBeenCalled();
  });

  it("ends nothing when no request was waiting", async () => {
    link.startWatchLink(jest.fn());
    await link.answerPanicRequest();
    expect(mockTake).toHaveBeenCalledTimes(1);
    expect(mockEnd).not.toHaveBeenCalled();
  });
});
