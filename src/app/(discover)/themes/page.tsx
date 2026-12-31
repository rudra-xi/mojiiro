"use client";

import * as React from "react";
import {
  DiscoverHeader,
  EmptyState,
  FilterBar,
} from "@/components/discover/shared";
import { ThemeGrid } from "@/components/discover/themes";
import { themes } from "@/data";

const MOODS = [
  "all",
  ...Array.from(new Set(themes.map((t) => t.aesthetic.mood))),
];

export default function ThemesPage() {
  const [filter, setFilter] = React.useState("all");

  const filtered = React.useMemo(
    () =>
      filter === "all"
        ? themes
        : themes.filter((t) => t.aesthetic.mood === filter),
    [filter],
  );

  return (
    <div>
      <DiscoverHeader
        title="Themes"
        description="shadcn-ready color systems with light and dark tokens. Copy any theme as CSS variables."
        count={filtered.length}
      >
        <FilterBar options={MOODS} value={filter} onChange={setFilter} />
      </DiscoverHeader>

      {filtered.length > 0 ? (
        <ThemeGrid themes={filtered} />
      ) : (
        <EmptyState
          title="No themes found"
          description="Try a different mood filter."
        />
      )}
    </div>
  );
}
