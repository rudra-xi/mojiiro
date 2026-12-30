import type { ThemeAesthetic, ThemeMode, ThemeTokens } from "./tokens";

export interface Theme {
  slug: string;
  name: string;
  description: string;
  /** Default mode when applied */
  mode: ThemeMode;
  /** Token maps per mode. `dark` may be omitted if the theme is light-only. */
  tokens: {
    light: ThemeTokens;
    dark?: ThemeTokens;
  };
  aesthetic: ThemeAesthetic;
  author?: string;
  featured?: boolean;
}
