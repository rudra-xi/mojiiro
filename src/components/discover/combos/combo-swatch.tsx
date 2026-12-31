import type { Combo } from "@/types";

export function ComboSwatch({ combo }: { combo: Combo }) {
  return (
    <div className="flex items-center gap-1.5">
      {Object.entries(combo.tokenHints).map(([key, color]) => (
        <span
          key={key}
          className="size-4 rounded-full border border-border"
          style={{ backgroundColor: color }}
          title={`${key}: ${color}`}
        />
      ))}
    </div>
  );
}
