"use client";

import { Check, Copy } from "@phosphor-icons/react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import type { Theme, ThemeMode } from "@/types";
import { resolveThemeTokens } from "@/utils/theme";

export function ThemeCopyButton({
  theme,
  mode,
}: {
  theme: Theme;
  mode: ThemeMode;
}) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    const tokens = resolveThemeTokens(theme, mode);
    const css = Object.entries(tokens)
      .map(([key, value]) => `  --${key}: ${value};`)
      .join("\n");
    const block = `:root {\n${css}\n}`;
    await navigator.clipboard.writeText(block);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={copy}
      className="gap-1.5"
      aria-label="Copy theme tokens as CSS"
    >
      {copied ? (
        <Check weight="bold" className="size-4" />
      ) : (
        <Copy weight="bold" className="size-4" />
      )}
      {copied ? "Copied" : "Copy CSS"}
    </Button>
  );
}
