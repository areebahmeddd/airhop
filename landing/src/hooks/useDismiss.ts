import { useEffect, type RefObject } from "react";

export function useDismiss(
  open: boolean,
  close: () => void,
  wrapper: RefObject<HTMLElement | null>,
  toggle: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;

    function onLeave(e: PointerEvent | FocusEvent) {
      if (!wrapper.current?.contains(e.target as Node)) close();
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close, wrapper, toggle]);
}
