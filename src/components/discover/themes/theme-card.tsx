import Link from "next/link";
import type { Theme } from "@/types";
import { ThemePreview } from "./theme-preview";

export function ThemeCard({ theme }: { theme: Theme }) {
  return (
    <Link
      href={`/themes/${theme.slug}`}
      className="group block focus:outline-none"
    >
      <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
        <ThemePreview theme={theme} compact />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium">{theme.name}</p>
          <p className="text-xs text-muted-foreground">
            {theme.aesthetic.mood}
          </p>
        </div>
        <span className="text-xs text-muted-foreground">
          {theme.tokens.dark ? "light / dark" : "light"}
        </span>
      </div>
    </Link>
  );
}
