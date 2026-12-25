import { describe, expect, it } from "vitest";
import { MOTION, settleSeconds, springAt, springCss } from "../src/motion";

const points = (easing: string) => easing.slice("linear(".length, -1).split(", ").map(Number);

describe("springAt", () => {
  it("starts at rest and settles at the target", () => {
    const s = { response: 0.4, dampingFraction: 0.8 };
    expect(springAt(s, 0)).toBeCloseTo(0, 6);
    expect(springAt(s, 3)).toBeCloseTo(1, 3);
  });

  it("overshoots when under-damped", () => {
    const peak = Math.max(...Array.from({ length: 200 }, (_, i) => springAt({ response: 0.4, dampingFraction: 0.5 }, i / 100)));
    expect(peak).toBeGreaterThan(1.1);
  });

  it("does not overshoot when critically damped", () => {
    const peak = Math.max(...Array.from({ length: 300 }, (_, i) => springAt({ response: 0.4, dampingFraction: 1 }, i / 100)));
    expect(peak).toBeLessThanOrEqual(1);
  });

  it("a smaller response is faster", () => {
    const at = (response: number) => springAt({ response, dampingFraction: 0.9 }, 0.2);
    expect(at(0.25)).toBeGreaterThan(at(0.6));
  });
});

describe("springCss", () => {
  const css = springCss(MOTION.tabSpring);
  const p = points(css.easing);

  it("produces a linear() easing from 0 to exactly 1", () => {
    expect(css.easing.startsWith("linear(0, ")).toBe(true);
    expect(p[0]).toBe(0);
    expect(p.at(-1)).toBe(1);
    expect(p.length).toBe(49);
    expect(p.every(Number.isFinite)).toBe(true);
  });

  it("the tab spring bounces a little past the target", () => {
    expect(Math.max(...p)).toBeGreaterThan(1.005);
    expect(Math.max(...p)).toBeLessThan(1.25);
  });

  it("pairs the easing with its settle time, kept under 1.6 seconds", () => {
    expect(css.durationMs).toBe(Math.round(settleSeconds(MOTION.tabSpring) * 1000));
    expect(css.durationMs).toBeGreaterThan(150);
    expect(css.durationMs).toBeLessThanOrEqual(1600);
    expect(springCss({ response: 5, dampingFraction: 0.2 }).durationMs).toBeLessThanOrEqual(1600);
  });
});
