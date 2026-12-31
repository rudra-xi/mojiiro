import { ComboCard } from "@/components/discover/combos";
import { PairCard } from "@/components/discover/pairs";
import { ThemeCard } from "@/components/discover/themes";
import { BackButton } from "@/components/mojiiro";
import type { Collection, Combo, FontPair, Theme } from "@/types";
import { CollectionHero } from "./collection-hero";

export function CollectionDetail({
  collection,
  pairs,
  combos,
  themes,
}: {
  collection: Collection;
  pairs: FontPair[];
  combos: Combo[];
  themes: Theme[];
}) {
  return (
    <div className="space-y-12">
      <BackButton fallbackHref="/collections" label="Back to collections" />
      <CollectionHero collection={collection} />

      {pairs.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Pairs
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pairs.map((pair) => (
              <PairCard key={pair.slug} pair={pair} />
            ))}
          </div>
        </section>
      ) : null}

      {themes.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Themes
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map((theme) => (
              <ThemeCard key={theme.slug} theme={theme} />
            ))}
          </div>
        </section>
      ) : null}

      {combos.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Combos
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {combos.map((combo) => (
              <ComboCard key={combo.slug} combo={combo} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
