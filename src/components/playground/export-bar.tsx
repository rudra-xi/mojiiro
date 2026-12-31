"use client";

import { Check, Copy } from "@phosphor-icons/react";
import * as React from "react";
import { Button } from "@/components/ui/button";

export function ExportBar({ tokens }: { tokens: Record<string, string> }) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    const css = Object.entries(tokens)
      .map(([key, value]) => `  --${key}: ${value};`)
      .join("\n");
    const block = `:root {\n${css}\n}`;
    await navigator.clipboard.writeText(block);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <p className="text-xs text-muted-foreground">
        Copy the current tokens as CSS variables.
      </p>
      <Button variant="outline" size="sm" onClick={copy} className="gap-1.5">
        {copied ? (
          <Check weight="bold" className="size-4" />
        ) : (
          <Copy weight="bold" className="size-4" />
        )}
        {copied ? "Copied" : "Copy CSS"}
      </Button>
    </div>
  );
}
