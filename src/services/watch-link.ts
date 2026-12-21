// The phone's side of the watch companion. The watch is a remote, never a node:
// it is told only the unread count, whether it may ask for a panic wipe, and
// how its last request ended. The Data Layer may relay this through Google's
// servers, so it carries nothing a message could be rebuilt from.
//
// Module level: the state keeps moving with no screen, and an Android request
// arrives in a headless task with no UI at all.

import NativeAirhopWatch from "@bridge/NativeAirhopWatch";
import { useChatStore } from "@store/chat-store";
import { useSettingsStore } from "@store/settings-store";
import { sumUnread } from "@utils/unread";
import { AppRegistry, Platform } from "react-native";
import { nativeEvents } from "./native-events";
import { runningPanicWipe, type PanicWipeResult } from "./panic-wipe";
import { isPanicWipePending } from "./wipe-marker";

// A watch that reads a version it does not know asks for the phone app, so a
// change that breaks old readers bumps this.
const STATE_VERSION = 1;

// A busy room wakes the watch, and spends its widget reload budget, once per
// burst rather than once per message.
const COALESCE_MS = 1_000;

// Must match TASK_KEY in AirhopWatchTaskService.kt.
const TASK_KEY = "Airhop.WatchPanic";

type PanicOutcome = "erased" | "keys_kept" | "refused";

interface PanicAnswer {
  id: string;
  outcome: PanicOutcome;
}

export type WipeRunner = () => Promise<PanicWipeResult>;

// The answer rides on every later push: the watch keeps only the newest state,
// so a count change right after it would otherwise replace it unread.
function watchStatePayload(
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
// False once native reports no watch link (Android without Google Play
// services): the setting is hidden and nothing retries.
let linkAvailable = NativeAirhopWatch != null;
let fallbackRunner: WipeRunner | null = null;
let screenRunner: WipeRunner | null = null;
let lastAnswer: PanicAnswer | null = null;
let lastSent: string | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let inFlight: Promise<void> | null = null;
let again = false;

// The app icon badge's count, so the wrist and the phone never disagree.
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
  if (!linkAvailable) return;
  const payload = currentPayload();
  if (payload === lastSent) return;
  lastSent = payload;
  NativeAirhopWatch?.setState(payload).catch((e: unknown) => {
    if ((e as { code?: unknown }).code === "UNSUPPORTED") {
      linkAvailable = false;
      return;
    }
    lastSent = null;
  });
}

export function watchLinkAvailable(): boolean {
  return linkAvailable;
}

function schedulePush(): void {
  if (timer === null) timer = setTimeout(pushNow, COALESCE_MS);
}

// The on-screen wipe, the You tab's path, so the wiping screen and onboarding
// follow. Registering also answers a request that woke the app: answering any
// earlier would wipe headless while the app boots on the identity.
export function setWatchWipeRunner(runner: WipeRunner | null): void {
  screenRunner = runner;
  if (runner !== null) void answerPanicRequest();
}

// Callers share the answer in flight, so the Android headless task lives as
// long as the wipe. A call during one takes again afterwards, since its
// request may have landed after that take.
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

// Null refuses. A wipe already running is joined, and one a dead session left
// half done is finished, whatever the setting: the person asked for both.
function wipeFor(): WipeRunner | null {
  const running = runningPanicWipe();
  if (running !== null) return () => running;
  if (!isPanicWipePending() && !useSettingsStore.getState().watchPanicEnabled) {
    return null;
  }
  return screenRunner ?? fallbackRunner;
}

async function respond(): Promise<void> {
  if (!NativeAirhopWatch) return;
  const id = await NativeAirhopWatch.takePanicRequest().catch(() => null);
  // Ending with nothing taken could close the iOS background task of a
  // request that landed after the take.
  if (id === null) return;
  try {
    const runner = wipeFor();
    let outcome: PanicOutcome = "refused";
    if (runner !== null) {
      let keysDestroyed = false;
      try {
        ({ keysDestroyed } = await runner());
      } catch {
        // The wipe marker stays set, so the next launch finishes the job.
      }
      outcome = keysDestroyed ? "erased" : "keys_kept";
    }
    lastAnswer = { id, outcome };
    pushNow();
  } finally {
    await NativeAirhopWatch.endPanicRequest().catch(() => undefined);
  }
}

// Idempotent. `fallback` wipes when no screen is up: a headless Android task.
export function startWatchLink(fallback: WipeRunner): void {
  fallbackRunner = fallback;
  if (started || !NativeAirhopWatch) return;
  started = true;

  pushNow();
  useChatStore.subscribe(schedulePush);
  useSettingsStore.subscribe((state, prev) => {
    if (state.watchPanicEnabled !== prev.watchPanicEnabled) pushNow();
  });

  if (Platform.OS === "android") {
    AppRegistry.registerHeadlessTask(TASK_KEY, () => answerPanicRequest);
  } else {
    // iOS always mounts the app it relaunches, so an early request waits for
    // setWatchWipeRunner.
    nativeEvents(NativeAirhopWatch).addListener(
      "AirhopWatch.panicRequested",
      () => {
        if (screenRunner !== null) void answerPanicRequest();
      },
    );
  }
}
