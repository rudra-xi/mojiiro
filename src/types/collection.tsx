import type { PairCategory } from "./pair";

export interface Collection {
  slug: string;
  name: string;
  description: string;
  /** Short editorial intro shown on the detail hero */
  intro: string;
  /** Slugs referencing other entities */
  pairSlugs: string[];
  comboSlugs?: string[];
  themeSlugs?: string[];
  category: PairCategory | "mixed";
  tags: string[];
  featured?: boolean;
}
