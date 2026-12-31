"use client";

import type { Theme } from "@/types";
import type { GoogleFont } from "@/utils/google-fonts";
import { FontPicker } from "./font-picker";
import { ThemePicker } from "./theme-picker";

export type PlaygroundControls = {
  headingFont: string;
  bodyFont: string;
  themeSlug: string;
  radius: number;
  scale: number;
};

export function ControlsPanel({
  fonts,
  themes,
  controls,
  onChange,
}: {
  fonts: GoogleFont[];
  themes: Theme[];
  controls: PlaygroundControls;
  onChange: (patch: Partial<PlaygroundControls>) => void;
}) {
  return (
    <div className="space-y-6">
      <FontPicker
        fonts={fonts}
        value={controls.headingFont}
        onChange={(headingFont) => onChange({ headingFont })}
        label="Heading font"
      />
      <FontPicker
        fonts={fonts}
        value={controls.bodyFont}
        onChange={(bodyFont) => onChange({ bodyFont })}
        label="Body font"
      />
      <ThemePicker
        themes={themes}
        value={controls.themeSlug}
        onChange={(themeSlug) => onChange({ themeSlug })}
      />
    </div>
  );
}
