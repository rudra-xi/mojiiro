import Link from "next/link";
import type { Combo } from "@/types";
import { ComboSwatch } from "./combo-swatch";

export function ComboCard({ combo }: { combo: Combo }) {
  return (
    <Link
      href={`/combos/${combo.slug}`}
      className="group block rounded-lg border border-border p-4 transition-colors hover:border-foreground/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm font-medium">{combo.name}</p>
          <p className="text-xs text-muted-foreground">
            {combo.pairSlug} · {combo.themeSlug}
          </p>
        </div>
        <ComboSwatch combo={combo} />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{combo.description}</p>
    </Link>
  );
}
