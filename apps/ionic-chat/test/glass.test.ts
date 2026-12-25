import { describe, expect, it } from "vitest";
import { clampTint, DEFAULT_TINT, loadTint, saveTint, tintToFill } from "../src/glass";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k: string) => (k in data ? data[k]! : null),
    setItem: (k: string, v: string) => { data[k] = v; },
  };
}

describe("Liquid Glass transparency", () => {
  it("defaults to the midpoint, like the iOS 27 slider", () => {
    expect(DEFAULT_TINT).toBe(0.5);
    expect(loadTint(memoryStorage())).toBe(0.5);
  });

  it("clamps to 0..1 and rejects junk", () => {
    expect(clampTint(-1)).toBe(0);
    expect(clampTint(7)).toBe(1);
    expect(clampTint("0.25")).toBe(0.25);
    expect(clampTint("abc")).toBe(DEFAULT_TINT);
    expect(clampTint(Number.NaN)).toBe(DEFAULT_TINT);
  });

  it("saves and loads a value", () => {
    const s = memoryStorage();
    saveTint(0.9, s);
    expect(loadTint(s)).toBe(0.9);
  });

  it("ignores a corrupt stored value", () => {
    expect(loadTint(memoryStorage({ "chat-ui.glassTint": "not-a-number" }))).toBe(DEFAULT_TINT);
  });

  it("survives blocked storage", () => {
    const blocked = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
    expect(loadTint(blocked)).toBe(DEFAULT_TINT);
    expect(() => saveTint(0.3, blocked)).not.toThrow();
  });

  it("maps tint to a fill that stays legible at ultraclear and near opaque at tinted", () => {
    expect(tintToFill(0)).toBe(0.18);
    expect(tintToFill(0.5)).toBe(0.53);
    expect(tintToFill(1)).toBe(0.88);
  });
});
