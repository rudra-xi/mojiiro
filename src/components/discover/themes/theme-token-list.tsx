import type { Theme, ThemeMode } from "@/types";
import { resolveThemeTokens } from "@/utils/theme";

export function ThemeTokenList({
  theme,
  mode,
}: {
  theme: Theme;
  mode: ThemeMode;
}) {
  const tokens = resolveThemeTokens(theme, mode);

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {Object.entries(tokens).map(([key, value]) => (
        <div
          key={key}
          className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-sm"
        >
          <code className="text-xs text-muted-foreground">--{key}</code>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium">{value}</span>
            {key !== "radius" ? (
              <span
                className="size-4 shrink-0 rounded-full border border-border"
                style={{ backgroundColor: value }}
                aria-hidden
              />
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
