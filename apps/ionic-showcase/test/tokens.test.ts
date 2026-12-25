import { describe, expect, it } from "vitest";
import { FALLBACK_THEME, initials, themeToCssVars } from "../src/tokens";

describe("initials (same rule as DSAvatar on iOS)", () => {
  it("takes the first letters of the first two words", () => {
    expect(initials("Siva Ram")).toBe("SR");
    expect(initials("madonna")).toBe("M");
    expect(initials("  ada   lovelace byron ")).toBe("AL");
  });

  it("returns ? for blank names", () => {
    expect(initials("")).toBe("?");
    expect(initials("   ")).toBe("?");
  });
});

describe("themeToCssVars", () => {
  it("maps colors to Ionic variables with rgb, contrast, shade and tint", () => {
    const vars = themeToCssVars(FALLBACK_THEME);
    expect(vars["--ion-color-primary"]).toBe("#0A84FF");
    expect(vars["--ion-color-primary-rgb"]).toBe("10, 132, 255");
    expect(vars["--ion-color-primary-contrast"]).toBe("#FFFFFF");
    expect(vars["--ion-color-primary-shade"]).toBe("#0974E0");
    expect(vars["--ion-color-primary-tint"]).toBe("#2390FF");
    expect(vars["--ion-background-color"]).toBe("#F2F2F7");
  });

  it("maps spacing, radius and font size to --ds-* pixel variables", () => {
    const vars = themeToCssVars(FALLBACK_THEME);
    expect(vars["--ds-space-md"]).toBe("16px");
    expect(vars["--ds-radius-lg"]).toBe("16px");
    expect(vars["--ds-font-body"]).toBe("17px");
  });

  it("falls back to the bundled light theme for missing tokens", () => {
    const partial = { name: "x", isDefault: false, tokens: { color: { primary: "#112233" }, spacing: {}, radius: {}, fontSize: {} } };
    const vars = themeToCssVars(partial);
    expect(vars["--ion-color-primary"]).toBe("#112233");
    expect(vars["--ion-background-color"]).toBe("#F2F2F7");
    expect(vars["--ds-space-lg"]).toBe("24px");
  });
});
