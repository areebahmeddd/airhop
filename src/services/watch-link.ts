// The phone's side of the watch companion. The watch is a remote for this
// phone, never a node: it holds no keys and no history, so all it is told is
// the unread count the app icon badge shows, whether it may ask for a panic
// wipe, and how its last request ended.
//
// Data Layer may carry the state through Google's servers when Bluetooth is
// down, which is a second reason it holds nothing a message could be rebuilt
// from.
//
// Module level, like the notification pipeline: the state has to keep moving
// while no screen exists, and an Android watch request can arrive in a
// headless task with no UI mounted at all.

import NativeAirhopWatch from "@bridge/NativeAirhopWatch";
import { useChatStore } from "@store/chat-store";
import { useSettingsStore } from "@store/settings-store";
import { sumUnread } from "@utils/unread";
import { AppRegistry, Platform } from "react-native";
import { nativeEvents } from "./native-events";
import type { PanicWipeResult } from "./panic-wipe";
import { isPanicWipePending } from "./wipe-marker";

// The payload's shape. A watch reading a version it does not know shows only
// "Open Airhop on your phone", so a change that breaks old readers bumps this.
const STATE_VERSION = 1;

// A burst of arrivals settles into one push, so a busy room does not wake the
// watch, and spend its widget reload budget, once per message.
const COALESCE_MS = 1_000;

// Must match TASK_KEY in AirhopWatchTaskService.kt.
const TASK_KEY = "Airhop.WatchPanic";

export type PanicOutcome = "erased" | "keys_kept" | "refused";

interface PanicAnswer {
  id: string;
  outcome: PanicOutcome;
}

export type WipeRunner = () => Promise<PanicWipeResult>;

// The state as the watch reads it. The answer rides on every push after it,
// since the watch keeps only the newest state and a count change landing just
// after the answer would otherwise replace it unread.
export function watchStatePayload(
  unread: number,
  panicAllowed: boolean,
  answer: PanicAnswer | null,
): string {
  return JSON.stringify({
    v: STATE_VERSION,
    unread,
    panic: panicAllowed,
    ...(answer ? { answer } : {}),
  });
}

let started = false;
let fallbackRunner: WipeRunner | null = null;
let screenRunner: WipeRunner | null = null;
let lastAnswer: PanicAnswer | null = null;
let lastSent: string | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let inFlight: Promise<void> | null = null;
let again = false;

// The same number as the app icon badge (notification-pipeline), muted
// conversations left out, so the wrist and the phone never disagree.
function currentPayload(): string {
  const chat = useChatStore.getState();
  return watchStatePayload(
    sumUnread(chat.unreadCounts, chat.mutedChannels),
    useSettingsStore.getState().watchPanicEnabled,
    lastAnswer,
  );
}

function pushNow(): void {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
  const payload = currentPayload();
  if (payload === lastSent) return;
  lastSent = payload;
  NativeAirhopWatch?.setState(payload).catch(() => {
    // No watch link on this phone. Forgotten, so a later push tries again.
    lastSent = null;
  });
}

function schedulePush(): void {
  if (timer === null) timer = setTimeout(pushNow, COALESCE_MS);
}

// The wipe a watch request runs while the app is on screen: the same path as
// the You tab's, so the wiping screen covers it and onboarding follows. Without
// one, the fallback given to startWatchLink runs the wipe with no screen.
//
// A screen registering is also when a request that woke the app gets
// answered. An iOS relaunch fires its event before anything listens, and
// answering it any earlier would run the headless wipe while the app mounts
// and boots on the identity being erased.
export function setWatchWipeRunner(runner: WipeRunner | null): void {
  screenRunner = runner;
  if (runner !== null) void answerPanicRequest();
}

// Answers the request waiting in native, if any. Every path that might have
// one calls this, and each gets the answer in flight: the Android headless task
// must not end, and let its timers pause, while a wipe it found already running
// is still going. A call during one takes again once it settles, since the
// request it was made for may have landed after that answer's take.
export function answerPanicRequest(): Promise<void> {
  if (inFlight !== null) {
    again = true;
    return inFlight;
  }
  inFlight = (async () => {
    do {
      again = false;
      await respond();
    } while (again);
  })().finally(() => {
    inFlight = null;
  });
  return inFlight;
}

async function respond(): Promise<void> {
  if (!NativeAirhopWatch) return;
  const id = await NativeAirhopWatch.takePanicRequest().catch(() => null);
  // Nothing taken, nothing to end: ending here could close the iOS background
  // task of a request that landed after the take.
  if (id === null) return;
  try {
    // A wipe already running from the phone. A second would race it, and its
    // result is not this request's to report, so the watch is left to say it
    // could not confirm.
    if (isPanicWipePending()) return;
    const runner = screenRunner ?? fallbackRunner;
    let outcome: PanicOutcome = "refused";
    if (useSettingsStore.getState().watchPanicEnabled && runner !== null) {
      let keysDestroyed = false;
      try {
        ({ keysDestroyed } = await runner());
      } catch {
        // panicWipe leaves its marker set when it throws, so the next launch
        // finishes the job; the keys are the one thing not claimed here.
      }
      outcome = keysDestroyed ? "erased" : "keys_kept";
    }
    lastAnswer = { id, outcome };
    pushNow();
  } finally {
    await NativeAirhopWatch.endPanicRequest().catch(() => undefined);
  }
}

// Idempotent. `fallback` runs a watch-requested wipe when no screen has set a
// runner, which in practice is a headless Android task.
export function startWatchLink(fallback: WipeRunner): void {
  fallbackRunner = fallback;
  if (started || !NativeAirhopWatch) return;
  started = true;

  pushNow();
  useChatStore.subscribe(schedulePush);
  // The permission goes at once: the watch's button follows it.
  useSettingsStore.subscribe((state, prev) => {
    if (state.watchPanicEnabled !== prev.watchPanicEnabled) pushNow();
  });

  if (Platform.OS === "android") {
    AppRegistry.registerHeadlessTask(TASK_KEY, () => answerPanicRequest);
  } else {
    nativeEvents(NativeAirhopWatch).addListener(
      "AirhopWatch.panicRequested",
      () => void answerPanicRequest(),
    );
  }
}
