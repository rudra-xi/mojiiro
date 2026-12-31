import type { Theme } from "@/types";
import { ThemeCard } from "./theme-card";

export function ThemeGrid({ themes }: { themes: Theme[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {themes.map((theme) => (
        <ThemeCard key={theme.slug} theme={theme} />
      ))}
    </div>
  );
}
