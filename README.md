# Mojiiro 🎨

Mojiiro (文字色 — _type & color_) is a curated font-pairing and theme gallery built for designers who care about typography, color harmony, and interface atmosphere. Explore balanced typeface combinations, preview shadcn-ready design tokens, and discover cohesive visual identities across light and dark surfaces. Every theme is copy-ready; every pairing is meant to be seen in context. No guesswork.

---

<!--![Mojiiro preview](public/preview.png)-->

<!--**Live Demo:** [![Live Demo](https://img.shields.io/badge/Live%20Demo-%23000000.svg?logo=vercel&logoColor=white)](https://mojiiro.vercel.app)-->

---

## Key Features ✨

- **Font Pairings** — Browse curated heading/body combinations with live specimen previews. Each pairing shows hierarchy, weight contrast, and intended use (editorial, product UI, display, etc.).
- **Combos** — Full typographic systems combining a display face, body face, and mono accent. Preview them against real UI blocks instead of isolated specimens.
- **Themes** — Hand-tuned color palettes mapped to shadcn/ui CSS variables (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, etc.). Copy tokens directly into your project.
- **Collections** — Thematic groups of pairs, combos, and themes (e.g., "Editorial Minimal", "Brutalist Dark", "Warm Technical") for faster discovery.
- **Playground** — Mix a font pairing with a theme, tweak tokens live, and preview the result on a realistic UI canvas before exporting.
- **Theme Gallery** — Every theme is rendered across cards, buttons, inputs, badges, and dialogs so you see the full surface, not just swatches.
- **Dynamic OG Images** — Per-pair, per-combo, per-theme, and per-collection Open Graph images generated on demand via `app/og/[type]/[slug]/route.tsx`.
- **Instant Theme Switching** — Light/dark and theme variants apply via CSS custom properties with no flash.
- **SEO & Discovery** — Route-level metadata, `sitemap.ts`, and `robots.ts` wired for clean indexing of every pair, combo, theme, and collection.
- **Monochrome Identity** — The UI chrome stays neutral so the typography and theme colors carry the visual weight. The brand mark acts as the only ornamental element.

---

## Tech Stack 🛠️

### Core Framework & Runtime

- ![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js&logoColor=white) — Next.js 16 App Router with route groups: `(marketing)`, `(discover)`, and `(core)`.
- ![React](https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB) — Server Components by default; client components only where interaction requires it.
- ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff) — Strict typing across data loaders, token helpers, and component props.

### UI & Styling

- ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-%2338B2AC.svg?logo=tailwind-css&logoColor=white) — Utility-first styling with theme tokens exposed as CSS variables.
- ![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000?logo=shadcnui&logoColor=fff) — Components under `src/components/ui/`, built on [Base UI](https://base-ui.com) (`@base-ui/react`): button, card, command, dialog, popover, select, sheet, tabs, toggle-group, tooltip, etc.
- **Figtree** — Loaded via `next/font/google`, self-hosted at build time. Neutral geometric sans for the UI chrome so previewed typefaces stand out.
- **CSS Custom Properties** — Theme tokens applied on `<html>` so previews and app chrome share the same palette.
- **Hugeicons** — Icon set (`@hugeicons/react` + `@hugeicons/core-free-icons`) for consistent UI affordances.

### Tooling

- ![Biome](https://img.shields.io/badge/Biome-60A5FA?logo=biome&logoColor=white) — Lint + format in one tool. No ESLint, no Prettier.
- ![Bun](https://img.shields.io/badge/Bun-000?logo=bun&logoColor=fff) — Package manager and script runner.

---

## Architecture & Design Patterns 🏗️

```plaintext
mojiiro/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (marketing)/          # Public landing + about
│   │   │   ├── about/page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── (discover)/           # Browse surfaces
│   │   │   ├── collections/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── combos/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── pairs/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── themes/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   └── layout.tsx
│   │   ├── (core)/               # Interactive surfaces
│   │   │   └── playground/
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── og/[type]/[slug]/     # Dynamic OG image route
│   │   │   └── route.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── layout.tsx
│   │   ├── provider.tsx
│   │   ├── globals.css
│   │   ├── utilities.css
│   │   ├── icon.svg
│   │   ├── favicon.ico
│   │   └── apple-icon.png
│   ├── components/
│   │   ├── mojiiro/              # App-level chrome & shared shell
│   │   │   ├── browse-shell.tsx
│   │   │   ├── site-header.tsx
│   │   │   ├── site-footer.tsx
│   │   │   ├── nav-links.tsx
│   │   │   ├── logo.tsx
│   │   │   ├── theme-provider.tsx
│   │   │   └── theme-toggle.tsx
│   │   ├── marketing/            # Landing + about components
│   │   ├── discover/
│   │   │   ├── shared/           # Filter bar, search, empty state, pagination
│   │   │   ├── pairs/            # Pair card, grid, detail, specimen
│   │   │   ├── combos/           # Combo card, grid, detail, preview
│   │   │   ├── themes/           # Theme card, grid, detail, token list, copy button
│   │   │   └── collections/      # Collection card, grid, detail, hero
│   │   ├── playground/           # Picker, canvas, controls, token editor, export bar
│   │   └── ui/                   # shadcn primitives
│   └── lib/
│       └── utils.ts              # `cn` helper re-export
├── public/                       # Static assets
├── biome.json                    # Lint + format rules
├── next.config.ts                # Next config
└── package.json
```

### Key Engineering Decisions

1. **Route Groups Map to Product Surfaces**
   `(marketing)` holds the public story, `(discover)` holds the browsable catalogue (pairs, combos, themes, collections), and `(core)` holds the interactive playground. Each group has its own `layout.tsx`, so navigation chrome and metadata can differ without conditionals.

2. **Components Mirror Routes**
   Every discover surface has its own folder under `components/discover/*` with a consistent `card → grid → detail → preview` pattern. Shared discovery UI lives in `components/discover/shared/` to avoid duplication.

3. **Token-First Theme Model**
   Themes are stored as shadcn-compatible token maps (background, foreground, primary, muted, border, etc.), not raw hex dumps. That makes copy-paste into a real project trivial and keeps light/dark parity explicit.

4. **Live Specimens Instead of Static Previews**
   Pairings and combos render real text blocks (headings, paragraphs, labels, code) rather than fixed specimen images. The same components power list cards, detail pages, and the playground canvas.

5. **Dynamic OG Images per Entity**
   `app/og/[type]/[slug]/route.tsx` generates Open Graph images for pairs, combos, themes, and collections. Sharing a specific theme or pairing produces a matching card instead of a generic site image.

6. **Metadata Template with Absolute Fallback**
   `layout.tsx` sets `metadataBase` and uses `title.template` (`%s | Mojiiro`) plus an `absolute` fallback so nested routes get consistent titles while the root can still override cleanly. App icons come from the file conventions (`icon.svg`, `favicon.ico`, `apple-icon.png`) under `src/app/`.

7. **Playground as a Composition Layer**
   The playground doesn't duplicate preview components; it composes the same pair and theme previews with local state, so what users see while tweaking is exactly what they get on detail pages.

8. **Neutral App Chrome**
   The global UI uses Figtree and monochrome surfaces so the previewed typefaces and theme palettes are the focus. The brand mark is the only decorative element and scales down cleanly to a favicon.

---

## Roadmap 🗺️

Current version: **v0.1.0 — Foundation**

### v0.1.0 — Foundation _(shipped)_

- [x] **Route architecture** — `(marketing)`, `(discover)`, `(core)` groups with dedicated layouts.
- [x] **Discover surfaces** — Pairs, combos, themes, and collections list + detail routes.
- [x] **Theme token model** — shadcn-compatible CSS variable maps for every theme.
- [x] **Playground shell** — Compose a pairing with a theme and preview on real UI blocks.
- [x] **Dynamic OG images** — Per-entity OG generation via `app/og/[type]/[slug]/route.tsx`.
- [x] **SEO plumbing** — `sitemap.ts`, `robots.ts`, and templated metadata.

### v0.2.0 — Discovery _(in progress)_

- [ ] **Search & filtering** — Filter pairs/combos/themes by mood, contrast, category, and font classification.
- [ ] **Keyboard-first browse** — Command palette for jumping to any pair, combo, theme, or collection.
- [ ] **Saved collections** — Local or account-backed favourites.
- [ ] **Related items** — "Pairs that work with this theme" and vice versa.

### v0.3.0 — Playground Depth

- [ ] **Live token editor** — Edit individual theme tokens and see changes immediately.
- [ ] **Font weight & scale controls** — Tune heading/body scale and weights inside the playground.
- [ ] **Export formats** — Copy as CSS variables, Tailwind config, or shadcn theme block.
- [ ] **Shareable playground state** — Encode a pairing + theme + overrides in the URL.

### v0.4.0 — Content & Curation

- [ ] **Editorial notes** — Short rationale for why each pairing works (contrast, x-height, mood).
- [ ] **Curated collections** — Hand-built sets for common product contexts (docs, dashboards, portfolios).
- [ ] **Contribution flow** — Submit a pairing or theme for review.

### v0.5.0 — Polish

- [ ] **Performance pass** — Font loading strategy, preview memoization, bundle trimming.
- [ ] **Accessibility audit** — Contrast checks on every theme token pair.
- [ ] **PWA & offline browse** — Installable gallery with cached themes.

---

## Getting Started 🏁

### Prerequisites

- ![Node.js](https://img.shields.io/badge/Node.js-6DA55F?logo=node.js&logoColor=white) — `v20.9.0` or higher (required by Next.js 16)
- ![Bun](https://img.shields.io/badge/Bun-000?logo=bun&logoColor=fff) — Package manager and script runner

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/rudra-xi/mojiiro.git
   cd mojiiro
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Run the development server**

   ```bash
   bun dev
   ```

   Navigate to [http://localhost:3000](http://localhost:3000).

4. **Build for production**

   ```bash
   bun run build
   bun run start
   ```

> Mojiiro is currently a gallery + playground with no database or auth dependency. If persistence (saved collections, accounts) is added later, environment variables will be documented here.

---

## Scripts & Commands 📜

| Script     | Command             | Description                        |
| :--------- | :------------------ | :--------------------------------- |
| **Dev**    | `bun dev`           | Next.js dev server with hot reload |
| **Build**  | `bun run build`     | Production bundle                  |
| **Start**  | `bun run start`     | Serve the production build         |
| **Lint**   | `bun run lint`      | Biome code checks                  |
| **Format** | `bun run format`    | Auto-format via Biome              |
| **Fix**    | `bun run check:fix` | Automated lint fixes + formatting  |

---

## Author & License 🪪

Developed by **rudra-xi**.

- [![GitHub](https://img.shields.io/badge/GitHub-%23121011.svg?logo=github&logoColor=white)](https://github.com/rudra-xi)
- [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=fff)](https://www.linkedin.com/in/goutra-rudraxi)

Distributed under the [![MIT License](https://img.shields.io/badge/MIT%20License-FFFFFF)](./LICENSE.md). Read [`LICENSE.md`](./LICENSE.md) for details.
