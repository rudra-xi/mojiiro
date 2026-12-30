import type { Collection } from "@/types";

export const collections: Collection[] = [
  {
    slug: "editorial-minimal",
    name: "Editorial Minimal",
    description:
      "Warm paper themes, serif-led pairings, and calm surfaces for reading-first products.",
    intro:
      "A tight set of pairings and themes for docs, essays, and editorial products. High contrast, paper backgrounds, and one accent color.",
    pairSlugs: ["fraunces-inter", "playfair-source-sans"],
    comboSlugs: ["paper-editorial"],
    themeSlugs: ["mono-paper", "rose-quartz"],
    category: "editorial",
    tags: ["editorial", "minimal", "paper"],
    featured: true,
  },
  {
    slug: "dark-technical",
    name: "Dark Technical",
    description:
      "Dark surfaces, geometric sans pairings, and mono accents for dashboards and dev tools.",
    intro:
      "Pairings and themes tuned for product UI: geometric headings, dependable body text, and a mono companion for code and tokens.",
    pairSlugs: ["space-grotesk-ibm-plex"],
    comboSlugs: ["midnight-dashboard"],
    themeSlugs: ["midnight-ink"],
    category: "technical",
    tags: ["dark", "technical", "product"],
    featured: true,
  },
];
