"use client";

import * as React from "react";
import { BackButton } from "@/components/mojiiro/back-button";
import type { Theme } from "@/types";
import type { GoogleFont } from "@/utils/google-fonts";
import { resolveThemeTokens } from "@/utils/theme";
import { ControlsPanel, type PlaygroundControls } from "./controls-panel";
import { ExportBar } from "./export-bar";
import { PreviewCanvas } from "./preview-canvas";
import { TokenEditor } from "./token-editor";

export function PlaygroundShell({
  fonts,
  themes,
}: {
  fonts: GoogleFont[];
  themes: Theme[];
}) {
  const firstTheme = themes[0];
  const [controls, setControls] = React.useState<PlaygroundControls>({
    headingFont: fonts[0]?.family ?? "Inter",
    bodyFont: fonts[1]?.family ?? "Inter",
    themeSlug: firstTheme?.slug ?? "",
    radius: 8,
    scale: 1,
  });

  const [overrides, setOverrides] = React.useState<Record<string, string>>({});

  const theme = themes.find((t) => t.slug === controls.themeSlug) ?? firstTheme;

  const patch = (partial: Partial<PlaygroundControls>) => {
    if (partial.themeSlug && partial.themeSlug !== controls.themeSlug) {
      setOverrides({});
    }
    setControls((prev) => ({ ...prev, ...partial }));
  };

  const mergedTokens = {
    ...resolveThemeTokens(theme, theme.mode),
    ...overrides,
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
      <BackButton fallbackHref="/" label="Back" />

      <div className="grid flex-1 gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6">
          <ControlsPanel
            fonts={fonts}
            themes={themes}
            controls={controls}
            onChange={patch}
          />
          <TokenEditor
            tokens={mergedTokens}
            onTokenChange={(key, value) =>
              setOverrides((prev) => ({ ...prev, [key]: value }))
            }
          />
          <ExportBar tokens={mergedTokens} />
        </aside>

        <main className="min-w-0">
          <PreviewCanvas
            theme={theme}
            controls={controls}
            tokenOverrides={overrides}
          />
        </main>
      </div>
    </div>
  );
}
