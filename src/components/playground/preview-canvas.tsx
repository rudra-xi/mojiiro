"use client";

import { GoogleFontLoader } from "@/components/mojiiro/google-font-loader";
import type { Theme } from "@/types";
import { resolveThemeTokens, tokensToCssVars } from "@/utils/theme";
import type { PlaygroundControls } from "./controls-panel";

export function PreviewCanvas({
  theme,
  controls,
  tokenOverrides,
}: {
  theme: Theme;
  controls: PlaygroundControls;
  tokenOverrides: Record<string, string>;
}) {
  const base = resolveThemeTokens(theme, theme.mode);
  const merged = { ...base, ...tokenOverrides };
  const style = tokensToCssVars(merged) as React.CSSProperties;

  return (
    <div
      style={style}
      className="rounded-lg border border-border bg-background p-6 text-foreground"
    >
      <GoogleFontLoader families={[controls.headingFont, controls.bodyFont]} />

      <p className="text-xs uppercase tracking-wider text-muted-foreground">
        Playground preview
      </p>

      <h2
        className="mt-2 font-semibold tracking-tight"
        style={{
          fontFamily: `"${controls.headingFont}", sans-serif`,
          fontSize: `${2 * controls.scale}rem`,
        }}
      >
        Type &amp; color in harmony
      </h2>

      <p
        className="mt-3 max-w-xl text-sm text-muted-foreground"
        style={{
          fontFamily: `"${controls.bodyFont}", sans-serif`,
        }}
      >
        This preview reflects the selected theme, fonts, and token overrides.
        Adjust controls to see changes update instantly.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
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
    </div>
  );
}
