import type { Combo } from "@/types";
import { ComboCard } from "./combo-card";

export function ComboGrid({ combos }: { combos: Combo[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {combos.map((combo) => (
        <ComboCard key={combo.slug} combo={combo} />
      ))}
    </div>
  );
}
