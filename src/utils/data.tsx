import { collections } from "@/data/collections";
import { combos } from "@/data/combos";
import { pairs } from "@/data/pairs";
import { themes } from "@/data/themes";
import type { Collection, Combo, FontPair, Theme } from "@/types";

export type ContentType = "pair" | "combo" | "theme" | "collection";

export function getPairBySlug(slug: string): FontPair | undefined {
  return pairs.find((p) => p.slug === slug);
}

export function getComboBySlug(slug: string): Combo | undefined {
  return combos.find((c) => c.slug === slug);
}

export function getThemeBySlug(slug: string): Theme | undefined {
  return themes.find((t) => t.slug === slug);
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getAllSlugsByType(type: ContentType): { slug: string }[] {
  switch (type) {
    case "pair":
      return pairs.map((p) => ({ slug: p.slug }));
    case "combo":
      return combos.map((c) => ({ slug: c.slug }));
    case "theme":
      return themes.map((t) => ({ slug: t.slug }));
    case "collection":
      return collections.map((c) => ({ slug: c.slug }));
  }
}

export function resolveCombo(combo: Combo): {
  pair?: FontPair;
  theme?: Theme;
} {
  return {
    pair: getPairBySlug(combo.pairSlug),
    theme: getThemeBySlug(combo.themeSlug),
  };
}
