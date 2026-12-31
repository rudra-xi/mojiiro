import type { Combo, FontPair, Theme } from "@/types";
import { themeToStyle } from "@/utils/theme";

export function ComboPreview({
  combo,
  pair,
  theme,
}: {
  combo: Combo;
  pair?: FontPair;
  theme?: Theme;
}) {
  return (
    <div
      style={theme ? themeToStyle(theme, combo.mode) : undefined}
      className="overflow-hidden rounded-lg border border-border bg-background text-foreground"
    >
      <div className="space-y-3 p-6">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {combo.name}
        </span>
        <h3
          className="text-2xl font-semibold tracking-tight"
          style={pair ? { fontFamily: pair.headingStack } : undefined}
        >
          {pair?.specimen.title ?? "Combo preview"}
        </h3>
        <p
          className="text-sm text-muted-foreground"
          style={pair ? { fontFamily: pair.bodyStack } : undefined}
        >
          {pair?.specimen.body ?? combo.description}
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
            Primary
          </span>
          <span className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
            Accent
          </span>
        </div>
      </div>
    </div>
  );
}
