# Mojiiro 🎨

Mojiiro (文字色 — _type & color_) is a curated font-pairing and theme gallery for designers who care about typography, color harmony, and interface atmosphere. It shows every pairing and theme on real UI, not on swatches. Every theme is shadcn-ready and copy-ready.

## Screenshots

| Home | Fonts |
| :--: | :---: |
| ![Home](public/screenshots/Home.png) | ![Fonts](public/screenshots/Fonts.png) |

| Pairs | Combos |
| :--: | :----: |
| ![Pairs](public/screenshots/Pairs.png) | ![Combos](public/screenshots/Combos.png) |

| Themes | Collections | Playground |
| :----: | :---------: | :--------: |
| ![Themes](public/screenshots/Themes.png) | ![Collections](public/screenshots/Collections.png) | ![Playground](public/screenshots/Playground.png) |

## What's Inside

- **Fonts** — Browse Google Fonts with live previews, category filter, and search. Each font page shows the pairings that use it.
- **Pairs** — 64 heading + body pairings with live specimens and CSS font stacks.
- **Combos** — 13 pairings tied to a theme, shown as a full UI surface.
- **Themes** — 13 shadcn token sets with light/dark maps, side-by-side previews, and one-click CSS copy.
- **Collections** — 4 groups of pairs, combos, and themes.
- **Playground** — Pick fonts and a theme, edit core tokens live, and copy the result as a `:root` CSS block.
- **Dynamic OG Images** — Per-pair, combo, theme, and collection images via `src/app/og/[type]/[slug]/route.tsx`.
- **SEO** — Route metadata, `sitemap.ts`, and `robots.ts`.

## Tech Stack

- **Next.js 16** (App Router, route groups: `(marketing)`, `(discover)`, `(core)`) with React 19, React Compiler, and TypeScript.
- **Tailwind CSS v4** with CSS variables in `src/app/globals.css`.
- **shadcn/ui** on Base UI (`@base-ui/react`). Config in `components.json`: style `base-rhea`, base color `zinc`, icon library `phosphor`.
- **Figtree** for app chrome via `next/font`. Preview fonts load at runtime from Google Fonts with `GoogleFontLoader`.
- **Phosphor Icons**, **next-themes**, **cmdk**, and **@bprogress/next** (top loading bar).
- **Biome** for lint and format. **Bun** as package manager.

## Project Layout

```plaintext
src/
├── app/            # Routes: (marketing), (discover), (core), og, sitemap, robots
├── components/
│   ├── mojiiro/    # Header, footer, logo, theme toggle, font loader, back button
│   ├── marketing/  # Hero, features, FAQ, CTA, about sections
│   ├── discover/   # fonts, pairs, combos, themes, collections, shared
│   ├── playground/ # Pickers, token editor, preview canvas, export bar
│   └── ui/         # shadcn / Base UI primitives
├── constants/      # Nav, stack list, principles, FAQs, feature cards
├── data/           # pairs, combos, themes, collections (static)
├── lib/utils.ts    # `cn` helper
├── types/          # FontPair, Combo, Theme, Collection, ThemeTokens
└── utils/          # data lookups, formatting, theme helpers, Google Fonts fetch
```

Content is static data in `src/data/`. There is no database or auth. Combo, collection, and font links resolve by slug at render time.

## Getting Started

Needs Node `>=20.9.0` and Bun.

1. Install dependencies: `bun install`
2. Add env vars to `.env.local`:

   ```bash
   GOOGLE_FONTS_API_KEY=your_key_here
   ```

   Get a key from the [Google Fonts API](https://developers.google.com/fonts/docs/developer_api). Without it, the font list is empty. Pairs, themes, combos, collections, and OG images still work.

3. Start the dev server: `bun dev`
4. Open [http://localhost:3000](http://localhost:3000).

Production build: `bun run build` then `bun run start`.

## Scripts

| Script     | Command             | Description                        |
| :--------- | :------------------ | :--------------------------------- |
| **Dev**    | `bun dev`           | Next.js dev server with hot reload |
| **Build**  | `bun run build`     | Production bundle                  |
| **Start**  | `bun run start`     | Serve the production build         |
| **Lint**   | `bun run lint`      | Biome code checks                  |
| **Format** | `bun run format`    | Auto-format via Biome              |
| **Fix**    | `bun run check:fix` | Automated lint fixes + formatting  |

## Author & License

Built by **rudra-xi** ([GitHub](https://github.com/rudra-xi) · [LinkedIn](https://www.linkedin.com/in/goutra-rudraxi)).

MIT License. See [`LICENSE.md`](./LICENSE.md).
