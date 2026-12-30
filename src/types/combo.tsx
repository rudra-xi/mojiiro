import type { PairCategory } from "./pair";
import type { ThemeMode } from "./tokens";

export interface Combo {
  slug: string;
  name: string;
  description: string;
  /** References by slug — resolved against data at render time */
  pairSlug: string;
  themeSlug: string;
  mode: ThemeMode;
  /** Optional extra font overrides on top of the pair */
  monoFont?: string;
  /** Hint tokens surfaced as swatches on the card */
  tokenHints: {
    background: string;
    primary: string;
    accent: string;
  };
  category: PairCategory;
  tags: string[];
  featured?: boolean;
}
