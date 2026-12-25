import { useCallback, useEffect, useRef } from "react";

/**
 * Liquid Glass transparency, as in iOS 27's Settings > Appearance > Liquid Glass slider:
 * 0 = ultraclear, 1 = fully tinted, 0.5 = Apple's default midpoint.
 */
export const DEFAULT_TINT = 0.5;
const STORAGE_KEY = "chat-ui.glassTint";

export function clampTint(value: unknown): number {
  const n = typeof value === "number" ? value : Number.parseFloat(String(value));
  if (!Number.isFinite(n)) return DEFAULT_TINT;
  return Math.min(1, Math.max(0, n));
}

export function loadTint(storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage): number {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    return raw == null ? DEFAULT_TINT : clampTint(raw);
  } catch {
    return DEFAULT_TINT; // storage blocked (private mode): fall back to the default
  }
}

export function saveTint(value: number, storage: Pick<Storage, "setItem"> | undefined = globalThis.localStorage): void {
  try {
    storage?.setItem(STORAGE_KEY, String(clampTint(value)));
  } catch {
    // Not persisting is acceptable; the value still applies for this session.
  }
}

/**
 * Glass fill opacity for a tint value. Ultraclear keeps some fill so text stays legible;
 * fully tinted is close to opaque, like the tinted end of the iOS slider.
 */
export function tintToFill(tint: number): number {
  return Math.round((0.18 + clampTint(tint) * 0.7) * 100) / 100;
}

export function applyTint(tint: number, root: HTMLElement = document.documentElement): void {
  const t = clampTint(tint);
  root.style.setProperty("--glass-tint", String(t));
  root.style.setProperty("--glass-fill", String(tintToFill(t)));
}

/**
 * Minimize the floating tab bar while scrolling down, restore when scrolling up or near the top.
 * Use on a tab page's IonContent: <IonContent scrollEvents onIonScroll={onScroll}>.
 */
export function useMinimizeOnScroll() {
  const last = useRef(0);
  useEffect(() => () => document.body.classList.remove("tabs-min"), []);
  return useCallback((e: CustomEvent<{ scrollTop: number }>) => {
    const y = e.detail.scrollTop;
    const delta = y - last.current;
    last.current = y;
    if (y < 24) document.body.classList.remove("tabs-min");
    else if (delta > 6) document.body.classList.add("tabs-min");
    else if (delta < -6) document.body.classList.remove("tabs-min");
  }, []);
}
