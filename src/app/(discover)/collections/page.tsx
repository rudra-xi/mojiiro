"use client";

import * as React from "react";
import { CollectionGrid } from "@/components/discover/collections";
import {
  DiscoverHeader,
  EmptyState,
  FilterBar,
} from "@/components/discover/shared";
import { collections } from "@/data";

const CATEGORIES = [
  "all",
  ...Array.from(new Set(collections.map((c) => c.category))),
];

export default function CollectionsPage() {
  const [filter, setFilter] = React.useState("all");

  const filtered = React.useMemo(
    () =>
      filter === "all"
        ? collections
        : collections.filter((c) => c.category === filter),
    [filter],
  );

  return (
    <div>
      <DiscoverHeader
        title="Collections"
        description="Curated sets of pairs, themes, and combos for common product contexts."
        count={filtered.length}
      >
        <FilterBar options={CATEGORIES} value={filter} onChange={setFilter} />
      </DiscoverHeader>

      {filtered.length > 0 ? (
        <CollectionGrid collections={filtered} />
      ) : (
        <EmptyState
          title="No collections found"
          description="Try another category."
        />
      )}
    </div>
  );
}
