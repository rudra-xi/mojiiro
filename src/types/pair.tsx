export type PairCategory =
  | "editorial"
  | "product"
  | "display"
  | "technical"
  | "minimal"
  | "expressive";

export interface FontPair {
  slug: string;
  name: string;
  headingFont: string;
  bodyFont: string;
  /** Optional mono accent for code / UI labels */
  monoFont?: string;
  /** CSS font stack / Google Font family name used in previews */
  headingStack: string;
  bodyStack: string;
  category: PairCategory;
  description: string;
  /** Short specimen headline */
  specimen: {
    eyebrow?: string;
    title: string;
    body: string;
  };
  tags: string[];
  featured?: boolean;
}
