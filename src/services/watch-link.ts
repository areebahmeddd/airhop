// The phone's side of the watch companion: the state it pushes and the panic
// requests it answers. The Data Layer may relay the state through Google's
// servers, so it carries nothing a message could be rebuilt from.
//
// Module level, since an Android request arrives in a headless task with no UI.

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

type WipeRunner = () => Promise<PanicWipeResult>;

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
// False once native reports no watch link: the setting is hidden and nothing
// retries.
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

// The on-screen wipe, so the wiping screen and onboarding follow. Registering
// also answers a request that woke the app: answering any earlier would wipe
// headless while the app boots on the identity.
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
  inFlight = answerAll().finally(() => {
    inFlight = null;
  });
  return inFlight;
}

// Takes until none is left. A request taken after a wipe gets that wipe's
// outcome: the wipe has reset the setting that would now refuse it.
async function answerAll(): Promise<void> {
  if (!NativeAirhopWatch) return;
  let wiped: PanicOutcome | null = null;
  let took = false;
  try {
    let id: string | null;
    do {
      again = false;
      id = await NativeAirhopWatch.takePanicRequest().catch(() => null);
      if (id === null) continue;
      took = true;
      const outcome: PanicOutcome = wiped ?? (await outcomeOf(wipeFor()));
      if (outcome !== "refused") wiped = outcome;
      lastAnswer = { id, outcome };
      pushNow();
    } while (id !== null || again);
  } finally {
    // Only after a take: ending with nothing taken could close the iOS
    // background task of a request still on its way.
    if (took) await NativeAirhopWatch.endPanicRequest().catch(() => undefined);
  }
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

async function outcomeOf(runner: WipeRunner | null): Promise<PanicOutcome> {
  if (runner === null) return "refused";
  try {
    const { keysDestroyed } = await runner();
    return keysDestroyed ? "erased" : "keys_kept";
  } catch {
    // The wipe marker stays set, so the next launch finishes the job.
    return "keys_kept";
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
