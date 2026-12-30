import type { Theme, ThemeMode, ThemeTokens } from "@/types";

type CssVarStyle = Record<string, string>;

/** Convert a token map into inline CSS custom properties (`--background: ...`). */
export function tokensToCssVars(tokens: Partial<ThemeTokens>): CssVarStyle {
  const vars: CssVarStyle = {};
  for (const [key, value] of Object.entries(tokens)) {
    if (!value) continue;
    vars[`--${key}`] = value;
  }
  return vars;
}

/** Pick the token map for a given mode, falling back to light. */
export function resolveThemeTokens(theme: Theme, mode: ThemeMode): ThemeTokens {
  if (mode === "dark" && theme.tokens.dark) return theme.tokens.dark;
  return theme.tokens.light;
}

/** Full inline style object for applying a theme to a wrapper element. */
export function themeToStyle(
  theme: Theme,
  mode: ThemeMode,
): React.CSSProperties {
  return tokensToCssVars(
    resolveThemeTokens(theme, mode),
  ) as React.CSSProperties;
}

/** Alias kept for README / helper naming parity. */
export const themeToCssVars = tokensToCssVars;
