// Jest mock for BottomSheet. Reanimated has no native half under jest, so the
// sheet is its children while visible and nothing while hidden, and a caller
// waiting on the sheets to close runs at once. A suite that holds that caller
// back mocks the module with its own factory.
import type { ReactNode } from "react";

export default function BottomSheet({
  visible,
  children,
}: {
  visible: boolean;
  children: ReactNode;
}): ReactNode {
  return visible ? children : null;
}

export function afterSheetsClose(open: () => void): () => void {
  open();
  return () => {};
}
