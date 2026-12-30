export type ThemeMode = "light" | "dark";

/**
 * shadcn/ui CSS variable token map.
 * Keys are kebab-case without the `--` prefix so they map 1:1 to CSS vars.
 */
export interface ThemeTokens {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  border: string;
  input: string;
  ring: string;
  radius: string;
}

export type ThemeTokenKey = keyof ThemeTokens;

/** Optional non-color metadata carried on a theme. */
export interface ThemeAesthetic {
  mood: string;
  contrast: "low" | "medium" | "high";
  surface: "flat" | "soft" | "glass" | "editorial";
  tags: string[];
}
