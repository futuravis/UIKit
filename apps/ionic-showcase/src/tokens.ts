import type { Theme } from "@uikit/api-contract";

/** Bundled copy of the seeded `light` theme. Used before the first load and when the API is unreachable. */
export const FALLBACK_THEME: Theme = {
  name: "light",
  isDefault: true,
  tokens: {
    color: {
      primary: "#0A84FF", onPrimary: "#FFFFFF", background: "#F2F2F7", surface: "#FFFFFF",
      textPrimary: "#111111", textSecondary: "#6B6B70", border: "#D1D1D6",
      success: "#34C759", warning: "#FF9F0A", danger: "#FF3B30",
    },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    radius: { sm: 4, md: 8, lg: 16 },
    fontSize: { caption: 12, body: 17, title: 22, largeTitle: 34 },
  },
};

type Rgb = [number, number, number];

function hexToRgb(hex: string): Rgb {
  const v = hex.replace("#", "").slice(0, 6);
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as Rgb;
}

const toHex = (rgb: Rgb) => "#" + rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("").toUpperCase();

/** Ionic's color generator: shade mixes 12% black, tint mixes 10% white. */
const mix = (rgb: Rgb, target: number, amount: number): Rgb => rgb.map((c) => c + (target - c) * amount) as Rgb;

/** Missing tokens fall back to the bundled light theme, like the iOS package does. */
function pick<T>(values: Record<string, T>, key: string, fallback: Record<string, T>): T {
  return values[key] ?? (fallback[key] as T);
}

/** Variables Ionic needs for one named color: base, rgb, contrast, shade, tint. */
function ionColor(name: string, hex: string, contrast: string): Record<string, string> {
  const rgb = hexToRgb(hex);
  return {
    [`--ion-color-${name}`]: hex,
    [`--ion-color-${name}-rgb`]: rgb.join(", "),
    [`--ion-color-${name}-contrast`]: contrast,
    [`--ion-color-${name}-contrast-rgb`]: hexToRgb(contrast).join(", "),
    [`--ion-color-${name}-shade`]: toHex(mix(rgb, 0, 0.12)),
    [`--ion-color-${name}-tint`]: toHex(mix(rgb, 255, 0.1)),
  };
}

/**
 * Maps design tokens to CSS custom properties: Ionic's own variables for colors,
 * plus `--ds-*` variables for spacing, radius and font size used by the gallery styles.
 */
export function themeToCssVars(theme: Theme): Record<string, string> {
  const f = FALLBACK_THEME.tokens;
  const t = theme.tokens;
  const c = (k: string) => pick(t.color, k, f.color);
  const vars: Record<string, string> = {
    ...ionColor("primary", c("primary"), c("onPrimary")),
    ...ionColor("success", c("success"), "#FFFFFF"),
    ...ionColor("warning", c("warning"), "#FFFFFF"),
    ...ionColor("danger", c("danger"), "#FFFFFF"),
    "--ion-background-color": c("background"),
    "--ion-background-color-rgb": hexToRgb(c("background")).join(", "),
    "--ion-text-color": c("textPrimary"),
    "--ion-text-color-rgb": hexToRgb(c("textPrimary")).join(", "),
    "--ion-toolbar-background": c("surface"),
    "--ion-item-background": c("surface"),
    "--ion-card-background": c("surface"),
    "--ion-border-color": c("border"),
    "--ds-surface": c("surface"),
    "--ds-border": c("border"),
    "--ds-text-secondary": c("textSecondary"),
  };
  for (const [k, v] of Object.entries({ ...f.spacing, ...t.spacing })) vars[`--ds-space-${k}`] = `${v}px`;
  for (const [k, v] of Object.entries({ ...f.radius, ...t.radius })) vars[`--ds-radius-${k}`] = `${v}px`;
  for (const [k, v] of Object.entries({ ...f.fontSize, ...t.fontSize })) vars[`--ds-font-${k}`] = `${v}px`;
  return vars;
}

/** Same rule as DSAvatar.initials(from:) in the iOS package. */
export function initials(name: string): string {
  const letters = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!);
  return letters.length ? letters.join("").toUpperCase() : "?";
}
