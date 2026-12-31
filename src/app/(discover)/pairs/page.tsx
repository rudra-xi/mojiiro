"use client";

import * as React from "react";
import { PairGrid } from "@/components/discover/pairs";
import {
  DiscoverHeader,
  EmptyState,
  FilterBar,
} from "@/components/discover/shared";
import { pairs } from "@/data";

const CATEGORIES = [
  "all",
  ...Array.from(new Set(pairs.map((p) => p.category))),
];

export default function PairsPage() {
  const [filter, setFilter] = React.useState("all");

  const filtered = React.useMemo(
    () =>
      filter === "all" ? pairs : pairs.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <div>
      <DiscoverHeader
        title="Pairs"
        description="Curated heading and body pairings with real specimen previews."
        count={filtered.length}
      >
        <FilterBar options={CATEGORIES} value={filter} onChange={setFilter} />
      </DiscoverHeader>

      {filtered.length > 0 ? (
        <PairGrid pairs={filtered} />
      ) : (
        <EmptyState
          title="No pairs found"
          description="Try another category."
        />
      )}
    </div>
  );
}
