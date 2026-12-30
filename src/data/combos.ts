import type { Combo } from "@/types";

export const combos: Combo[] = [
  {
    slug: "paper-editorial",
    name: "Paper Editorial",
    description:
      "Fraunces + Inter on the warm Mono Paper theme — a crisp editorial surface.",
    pairSlug: "fraunces-inter",
    themeSlug: "mono-paper",
    mode: "light",
    monoFont: "JetBrains Mono",
    tokenHints: {
      background: "#f7f4ee",
      primary: "#1a1a1a",
      accent: "#c98b2e",
    },
    category: "editorial",
    tags: ["editorial", "paper", "light"],
    featured: true,
  },
  {
    slug: "midnight-dashboard",
    name: "Midnight Dashboard",
    description:
      "Space Grotesk + IBM Plex on Midnight Ink — a dark technical product surface.",
    pairSlug: "space-grotesk-ibm-plex",
    themeSlug: "midnight-ink",
    mode: "dark",
    monoFont: "IBM Plex Mono",
    tokenHints: {
      background: "#0b1118",
      primary: "#7fb6e0",
      accent: "#3aa6c9",
    },
    category: "technical",
    tags: ["product", "dark", "technical"],
    featured: true,
  },
];
