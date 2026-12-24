import { z } from "zod";

export const TOKEN_CATEGORIES = ["color", "spacing", "radius", "fontSize"] as const;
export const TokenCategory = z.enum(TOKEN_CATEGORIES);
export type TokenCategory = z.infer<typeof TokenCategory>;

export const HexColor = z.string().regex(/^#([0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, "Expected #RRGGBB or #RRGGBBAA");
export const TokenName = z.string().regex(/^[a-z][a-zA-Z0-9]*$/, "Use camelCase letters and digits").max(40);
export const ThemeName = z.string().regex(/^[a-z][a-z0-9-]*$/, "Use lowercase letters, digits, hyphens").max(32);

/** Numeric tokens (spacing, radius, fontSize) are points; color tokens are hex strings. */
export const NumericValue = z.number().finite().min(0).max(1000);

export function tokenValueSchema(category: TokenCategory) {
  return category === "color" ? HexColor : NumericValue;
}

export const TokenValue = z.union([HexColor, NumericValue]);
export type TokenValue = z.infer<typeof TokenValue>;

export const ThemeTokens = z.object({
  color: z.record(z.string(), HexColor),
  spacing: z.record(z.string(), NumericValue),
  radius: z.record(z.string(), NumericValue),
  fontSize: z.record(z.string(), NumericValue),
});
export type ThemeTokens = z.infer<typeof ThemeTokens>;

export const ThemeSummary = z.object({ name: ThemeName, isDefault: z.boolean() });
export type ThemeSummary = z.infer<typeof ThemeSummary>;

export const Theme = ThemeSummary.extend({ tokens: ThemeTokens });
export type Theme = z.infer<typeof Theme>;

export const CreateThemeRequest = z.object({ name: ThemeName, copyFrom: ThemeName.optional() });
export type CreateThemeRequest = z.infer<typeof CreateThemeRequest>;

export const SetTokenRequest = z.object({ value: TokenValue });
export type SetTokenRequest = z.infer<typeof SetTokenRequest>;

export const ComponentStatus = z.enum(["stable", "beta", "deprecated"]);
export const ComponentInfo = z.object({
  name: z.string(),
  description: z.string(),
  status: ComponentStatus,
});
export type ComponentInfo = z.infer<typeof ComponentInfo>;

export const ApiError = z.object({ error: z.string(), details: z.unknown().optional() });
export type ApiError = z.infer<typeof ApiError>;
