import { cn } from "@/lib/utils";
import type { Theme, ThemeMode } from "@/types";
import { themeToStyle } from "@/utils/theme";

export function ThemePreview({
  theme,
  mode,
  compact = false,
  className,
}: {
  theme: Theme;
  mode?: ThemeMode;
  compact?: boolean;
  className?: string;
}) {
  const activeMode = mode ?? theme.mode;

  return (
    <div
      style={themeToStyle(theme, activeMode)}
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-background text-foreground",
        className,
      )}
    >
      <div className={cn("space-y-3", compact ? "p-4" : "p-6")}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {theme.name}
          </span>
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
            {activeMode}
          </span>
        </div>

        <h3
          className={cn(
            "font-semibold tracking-tight",
            compact ? "text-lg" : "text-2xl",
          )}
        >
          Type & color in harmony
        </h3>

        <p className="text-sm text-muted-foreground">
          A calm surface with a clear hierarchy. Swap the theme to preview
          tokens in context.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Primary
          </button>
          <button
            type="button"
            className="rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
          >
            Secondary
          </button>
          <button
            type="button"
            className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground"
          >
            Accent
          </button>
        </div>

        <div className="flex gap-1.5 pt-1">
          <span className="size-4 rounded-full border border-border bg-background" />
          <span className="size-4 rounded-full border border-border bg-primary" />
          <span className="size-4 rounded-full border border-border bg-accent" />
          <span className="size-4 rounded-full border border-border bg-muted" />
        </div>
      </div>
    </div>
  );
}
