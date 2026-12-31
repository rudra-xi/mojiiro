"use client";

import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import type { ThemeTokens } from "@/types";

export function TokenEditor({
  tokens,
  onTokenChange,
}: {
  tokens: Partial<ThemeTokens>;
  onTokenChange: (key: keyof ThemeTokens, value: string) => void;
}) {
  const keys: (keyof ThemeTokens)[] = [
    "background",
    "foreground",
    "primary",
    "accent",
    "muted",
  ];

  const radiusValue = parseFloat((tokens.radius ?? "8px").replace("px", ""));

  return (
    <div className="space-y-4">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Tokens
      </p>

      {keys.map((key) => {
        const id = `token-${key}`;
        return (
          <div key={key} className="space-y-1.5">
            <label htmlFor={id} className="text-xs text-muted-foreground">
              --{key}
            </label>
            <div className="flex items-center gap-2">
              <span
                className="size-7 shrink-0 rounded-md border border-border"
                style={{ backgroundColor: tokens[key] }}
                aria-hidden
              />
              <Input
                id={id}
                value={tokens[key] ?? ""}
                onChange={(e) => onTokenChange(key, e.target.value)}
                className="h-8 text-xs"
              />
            </div>
          </div>
        );
      })}

      <div className="space-y-2 pt-2">
        <label htmlFor="token-radius" className="text-xs text-muted-foreground">
          Radius
        </label>
        <Slider
          id="token-radius"
          value={[radiusValue]}
          min={0}
          max={24}
          step={1}
          onValueChange={(value) => {
            const v = Array.isArray(value) ? value[0] : value;
            onTokenChange("radius", `${v}px`);
          }}
        />
      </div>
    </div>
  );
}
