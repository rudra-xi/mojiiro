import {
  SlidersHorizontalIcon,
  StackIcon,
  SwatchesIcon,
  TextAaIcon,
} from "@phosphor-icons/react/dist/ssr";

export type NavItem = {
  href: string;
  label: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/fonts", label: "Fonts" },
  { href: "/pairs", label: "Pairs" },
  { href: "/combos", label: "Combos" },
  { href: "/themes", label: "Themes" },
  { href: "/collections", label: "Collections" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
];

export const DISCOVER_NAV_ITEMS = NAV_ITEMS.slice(0, 4);

export const STACK = [
  { name: "Next.js", note: "App Router, route groups, static params" },
  { name: "React", note: "Server components by default" },
  { name: "TypeScript", note: "Typed data and theme tokens" },
  { name: "Tailwind CSS", note: "Token-driven utilities" },
  { name: "shadcn/ui", note: "Headless primitives" },
  { name: "Zalando Sans", note: "UI chrome via next/font" },
  { name: "Phosphor Icons", note: "Weight-controlled icons" },
  { name: "Biome + Bun", note: "Lint, format, package manager" },
];

export const PRINCIPLES = [
  {
    title: "Context over swatches",
    body: "Pairings and themes are rendered on real UI blocks — headings, body copy, buttons, cards — so you can judge them in use.",
  },
  {
    title: "Copy-ready tokens",
    body: "Themes map directly to shadcn CSS variables. Copy them as a :root block and drop them into a project.",
  },
  {
    title: "Small and focused",
    body: "No accounts, no tracking, no clutter. Just a browsable gallery and a playground for testing ideas.",
  },
];

export const FAQS = [
  {
    question: "What is a font pairing?",
    answer:
      "A heading and body face chosen to work together. Mojiiro pairs expressive display or geometric headings with readable body faces and shows them on real surfaces.",
  },
  {
    question: "Are the themes shadcn-compatible?",
    answer:
      "Yes. Every theme is a map of shadcn CSS variables (background, foreground, primary, muted, border, ring, radius, etc.) that you can copy directly.",
  },
  {
    question: "What does the playground do?",
    answer:
      "It lets you combine a pairing with a theme, adjust key tokens, and preview the result on UI blocks before copying the tokens out.",
  },
  {
    question: "Do I need to install fonts manually?",
    answer:
      "Each pairing lists the exact font families and CSS stacks. Load them with next/font, Google Fonts, or your preferred font host.",
  },
  {
    question: "Is Mojiiro open source?",
    answer: "Yes. The project is MIT licensed and lives on GitHub.",
  },
];

export const FEATURES = [
  {
    icon: TextAaIcon,
    title: "Font Pairings",
    description:
      "Heading and body combinations with real specimen previews and font stacks.",
    href: "/pairs",
  },
  {
    icon: SwatchesIcon,
    title: "shadcn Themes",
    description:
      "Light and dark token maps ready to copy as CSS variables into your project.",
    href: "/themes",
  },
  {
    icon: StackIcon,
    title: "Combos",
    description:
      "Pairings paired with themes — a complete surface in one click.",
    href: "/combos",
  },
  {
    icon: SlidersHorizontalIcon,
    title: "Playground",
    description:
      "Mix a pairing with a theme, tweak tokens live, and export the result.",
    href: "/playground",
  },
];

export const THEME_TOGGLE_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;
