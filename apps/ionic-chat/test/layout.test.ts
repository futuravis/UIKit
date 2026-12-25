import { describe, expect, it } from "vitest";
import { DESKTOP_MIN, layoutFor, TABLET_MIN } from "../src/layout";
import { isTabId, tabForPath } from "../src/nav";

describe("layoutFor", () => {
  it("uses the documented breakpoints", () => {
    expect(TABLET_MIN).toBe(768);
    expect(DESKTOP_MIN).toBe(1200);
  });

  it("phone below 768", () => {
    expect(layoutFor(320)).toBe("phone");
    expect(layoutFor(393)).toBe("phone");
    expect(layoutFor(767)).toBe("phone");
  });

  it("tablet from 768 to 1199, covering iPad portrait and landscape", () => {
    expect(layoutFor(768)).toBe("tablet");
    expect(layoutFor(820)).toBe("tablet"); // iPad Air portrait
    expect(layoutFor(1180)).toBe("tablet"); // iPad Air landscape
    expect(layoutFor(1199)).toBe("tablet");
  });

  it("desktop from 1200", () => {
    expect(layoutFor(1200)).toBe("desktop");
    expect(layoutFor(1440)).toBe("desktop");
  });
});

describe("tabForPath", () => {
  it("maps tab URLs to their tab", () => {
    expect(tabForPath("/tabs/calls")).toBe("calls");
    expect(tabForPath("/tabs/settings")).toBe("settings");
  });

  it("treats conversations and unknown paths as Chats", () => {
    expect(tabForPath("/chat/meera")).toBe("chats");
    expect(tabForPath("/")).toBe("chats");
    expect(tabForPath("/tabs/nope")).toBe("chats");
  });

  it("isTabId validates ids", () => {
    expect(isTabId("updates")).toBe(true);
    expect(isTabId("nope")).toBe(false);
    expect(isTabId(undefined)).toBe(false);
  });
});
