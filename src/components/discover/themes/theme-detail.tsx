import { BackButton } from "@/components/mojiiro";
import type { Theme } from "@/types";
import { ThemeCopyButton } from "./theme-copy-button";
import { ThemePreview } from "./theme-preview";
import { ThemeTokenList } from "./theme-token-list";

export function ThemeDetail({ theme }: { theme: Theme }) {
  return (
    <div className="space-y-10">
      <BackButton fallbackHref="/themes" label="Back to themes" />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {theme.name}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {theme.description}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {theme.aesthetic.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <ThemeCopyButton theme={theme} mode={theme.mode} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ThemePreview theme={theme} mode="light" />
        {theme.tokens.dark ? (
          <ThemePreview theme={theme} mode="dark" />
        ) : (
          <div className="flex items-center justify-center rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
            This theme is light-only.
          </div>
        )}
      </div>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Tokens · {theme.mode}
        </h2>
        <ThemeTokenList theme={theme} mode={theme.mode} />
      </section>
    </div>
  );
}
