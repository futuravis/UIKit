/**
 * Motion tokens. One place for every duration and spring so the SwiftUI app can use the same numbers.
 *
 * A spring is described like SwiftUI's `.spring(response:dampingFraction:)`:
 *  - response: the period of the undamped oscillation in seconds (smaller is snappier)
 *  - dampingFraction: 1 settles without overshoot, below 1 overshoots and bounces
 */
export interface SpringSpec {
  response: number;
  dampingFraction: number;
}

export const MOTION = {
  /** Sliding indicator under the filter tabs. */
  tabSpring: { response: 0.42, dampingFraction: 0.8 } satisfies SpringSpec,
  /** Each list row fading and sliding in after a tab change. */
  rowDurationMs: 260,
  /** Extra delay per row, so rows arrive one after another. */
  rowStaggerMs: 28,
  /** Rows beyond this index start together, so a long list never waits. */
  rowStaggerCap: 8,
} as const;

/** Position of a unit-step spring response at time t (seconds), starting at rest and settling at 1. */
export function springAt({ response, dampingFraction: z }: SpringSpec, t: number): number {
  const w0 = (2 * Math.PI) / response;
  if (z >= 1) return 1 - Math.exp(-w0 * t) * (1 + w0 * t); // critically damped
  const wd = w0 * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
}

/** Time in seconds until the oscillation stays within 0.2% of the target. */
export function settleSeconds({ response, dampingFraction: z }: SpringSpec): number {
  const w0 = (2 * Math.PI) / response;
  return Math.min(-Math.log(0.002) / (Math.min(z, 1) * w0 || w0), 1.6);
}

const round = (n: number) => Number(n.toFixed(4));

/**
 * Converts a spring into a CSS `linear()` easing and the duration to pair it with.
 * `linear()` can overshoot past 1, which is how the bounce is drawn.
 */
export function springCss(spec: SpringSpec, samples = 48): { easing: string; durationMs: number } {
  const seconds = settleSeconds(spec);
  const points: number[] = [];
  for (let i = 0; i < samples; i++) points.push(round(springAt(spec, (seconds * i) / samples)));
  points.push(1); // end exactly on target
  return { easing: `linear(${points.join(", ")})`, durationMs: Math.round(seconds * 1000) };
}

/** Publishes the tokens as CSS custom properties on <html>, for the stylesheet to use. */
export function applyMotionTokens(root: HTMLElement = document.documentElement) {
  const tab = springCss(MOTION.tabSpring);
  root.style.setProperty("--spring-tab", tab.easing);
  root.style.setProperty("--spring-tab-duration", `${tab.durationMs}ms`);
  root.style.setProperty("--row-duration", `${MOTION.rowDurationMs}ms`);
  root.style.setProperty("--row-stagger", `${MOTION.rowStaggerMs}ms`);
}
