export type Theme = "light" | "dark";

const STORAGE_KEY = "airhop-theme";

const THEME_COLOR: Record<Theme, string> = {
  light: "#ffffff",
  dark: "#0c0d0e",
};

const listeners = new Set<() => void>();

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function writeStored(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    return;
  }
}

const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function systemTheme(): Theme {
  return systemDark.matches ? "dark" : "light";
}

let picked = readStored();
let current: Theme = picked ?? systemTheme();

function paint(theme: Theme) {
  document.documentElement.dataset.theme = theme;

  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((tag) => {
      tag.content = THEME_COLOR[theme];
    });
}

function publish(theme: Theme) {
  current = theme;
  paint(theme);
  listeners.forEach((notify) => notify());
}

if (picked) paint(picked);

systemDark.addEventListener("change", () => {
  if (picked) return;
  current = systemTheme();
  listeners.forEach((notify) => notify());
});

export function getTheme(): Theme {
  return current;
}

export function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function setTheme(theme: Theme) {
  if (current === theme) return;

  picked = theme;
  writeStored(theme);

  const root = document.documentElement;
  const clear = () => {
    delete root.dataset.themeSwitching;
    delete root.dataset.themeSweep;
  };

  root.dataset.themeSwitching = "";

  const sweepable =
    typeof document.startViewTransition === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!sweepable) {
    publish(theme);
    root.getBoundingClientRect();
    clear();
    return;
  }

  root.dataset.themeSweep = theme;
  const transition = document.startViewTransition(() => {
    publish(theme);
  });
  void transition.finished.then(clear, clear);
}
