import { useSyncExternalStore } from "react";

export type Layout = "phone" | "tablet" | "desktop";

/** Minimum widths in CSS pixels. iPads (768 to 1366) get the split view; wide windows get the rail. */
export const TABLET_MIN = 768;
export const DESKTOP_MIN = 1200;

export function layoutFor(width: number): Layout {
  if (width >= DESKTOP_MIN) return "desktop";
  if (width >= TABLET_MIN) return "tablet";
  return "phone";
}

const QUERIES = [`(min-width: ${TABLET_MIN}px)`, `(min-width: ${DESKTOP_MIN}px)`];

function snapshot(): Layout {
  return layoutFor(window.innerWidth);
}

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

/** Current layout. Re-renders when the window crosses a breakpoint, including on rotation. */
export function useLayout(): Layout {
  return useSyncExternalStore(subscribe, snapshot, () => "phone");
}
