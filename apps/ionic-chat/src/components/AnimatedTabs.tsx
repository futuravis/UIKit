import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

export interface TabItem<T extends string> {
  id: T;
  label: string;
}

interface Props<T extends string> {
  items: readonly TabItem<T>[];
  value: T;
  onChange: (next: T) => void;
  label: string;
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A row of tabs with one indicator that slides behind the selected tab's label.
 * Layers inside the track, bottom to top: each chip's background, the sliding pill, each label.
 * Follows the WAI-ARIA tabs pattern: one tab stop, arrow keys, Home and End.
 */
export function AnimatedTabs<T extends string>({ items, value, onChange, label }: Props<T>) {
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const slots = useRef(new Map<T, HTMLDivElement>());
  const [pill, setPill] = useState<{ x: number; w: number }>();
  // Transitions switch on after the first paint, so the pill appears in place instead of sweeping in.
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const el = slots.current.get(value);
    // Ionic lays a page out at zero width before it is shown. Skip that: the observer measures again once it has a size.
    if (!el || el.offsetWidth === 0) return;
    setPill((p) => (p && p.x === el.offsetLeft && p.w === el.offsetWidth ? p : { x: el.offsetLeft, w: el.offsetWidth }));
  }, [value]);

  useLayoutEffect(measure, [measure]);

  // Enable transitions one frame after the first real measurement, so the pill appears in place.
  const measured = pill !== undefined;
  useEffect(() => {
    if (!measured) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [measured]);

  // Keep the pill on the right tab when the layout changes (rotation, window resize, font load).
  useEffect(() => {
    if (!track.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    return () => ro.disconnect();
  }, [measure]);

  // On narrow screens the row scrolls sideways: bring the selected tab into view.
  useEffect(() => {
    const el = slots.current.get(value);
    const box = scroller.current;
    if (!el || !box) return;
    const left = el.offsetLeft, right = left + el.offsetWidth;
    if (left < box.scrollLeft || right > box.scrollLeft + box.clientWidth) {
      box.scrollTo({ left: Math.max(0, left - 16), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }, [value]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = items.findIndex((t) => t.id === value);
    const last = items.length - 1;
    const target =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (target < 0) return;
    e.preventDefault();
    const next = items[target]!;
    onChange(next.id);
    slots.current.get(next.id)?.querySelector<HTMLButtonElement>("[role=tab]")?.focus();
  }

  return (
    <div className="chips" ref={scroller}>
      <div className="chips-track" role="tablist" aria-label={label} ref={track} onKeyDown={onKeyDown}>
        {pill && (
          <span
            className="chip-pill"
            data-ready={ready}
            aria-hidden="true"
            style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
          />
        )}
        {items.map((t) => (
          // The slot only groups a chip's background layer with its button. It is invisible to assistive tech.
          <div
            key={t.id}
            role="presentation"
            className="chip-slot"
            ref={(el) => { if (el) slots.current.set(t.id, el); else slots.current.delete(t.id); }}
          >
            <span className="chip-bg" aria-hidden="true" />
            <button
              type="button"
              role="tab"
              className="chip-tab"
              aria-selected={t.id === value}
              tabIndex={t.id === value ? 0 : -1}
              onClick={() => onChange(t.id)}
            >
              {t.label}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
