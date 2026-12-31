import { BackButton } from "@/components/mojiiro";
import type { Combo, FontPair, Theme } from "@/types";
import { ComboPreview } from "./combo-preview";

export function ComboDetail({
  combo,
  pair,
  theme,
}: {
  combo: Combo;
  pair?: FontPair;
  theme?: Theme;
}) {
  return (
    <div className="space-y-8">
      <BackButton fallbackHref="/combos" label="Back to combos" />
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {combo.name}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {combo.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {combo.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <ComboPreview combo={combo} pair={pair} theme={theme} />
    </div>
  );
}
