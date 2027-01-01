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
    comboSlugs: ["paper-editorial", "rose-editorial"],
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
    pairSlugs: ["space-grotesk-ibm-plex", "inter-fira-code"],
    comboSlugs: [
      "midnight-dashboard",
      "lime-technical",
      "steel-dashboard",
      "indigo-product",
    ],
    themeSlugs: ["midnight-ink", "lime-violet", "steel-blue", "indigo-teal"],
    category: "technical",
    tags: ["dark", "technical", "product"],
    featured: true,
  },
  {
    slug: "expressive-vivid",
    name: "Expressive Vivid",
    description:
      "Saturated primaries, playful type pairings, and soft rounded surfaces for bold products.",
    intro:
      "A louder collection: vivid violets, corals, and fuchsias with expressive type and generous radii. Great for landing pages, marketing, and consumer apps.",
    pairSlugs: [
      "plus-jakarta-sans-jetbrains-mono",
      "quicksand-courier-new",
      "geist-fira-code",
    ],
    comboSlugs: [
      "violet-studio",
      "coral-playful",
      "violet-fuchsia-expressive",
      "sunny-playful",
    ],
    themeSlugs: [
      "violet-studio",
      "rose-coral",
      "violet-fuchsia",
      "sunny-coral",
    ],
    category: "expressive",
    tags: ["expressive", "vivid", "playful"],
    featured: true,
  },
  {
    slug: "clean-product",
    name: "Clean Product",
    description:
      "Crisp white surfaces, neutral type pairings, and restrained accents for everyday apps.",
    intro:
      "Dependable product themes that stay out of the way: white or near-white backgrounds, neutral body text, and a single confident primary.",
    pairSlugs: [
      "google-sans-roboto-mono",
      "geist-geist-mono",
      "outfit-fira-code",
    ],
    comboSlugs: [
      "lavender-editorial",
      "blue-google-product",
      "lime-mono-terminal",
    ],
    themeSlugs: ["warm-lavender", "blue-google", "lime-mono"],
    category: "technical",
    tags: ["clean", "product", "light"],
  },
];
