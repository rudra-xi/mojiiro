"use client";

import * as React from "react";
import { ComboGrid } from "@/components/discover/combos";
import {
  DiscoverHeader,
  EmptyState,
  FilterBar,
} from "@/components/discover/shared";
import { combos } from "@/data";

const MODES = ["all", "light", "dark"];

export default function CombosPage() {
  const [filter, setFilter] = React.useState("all");

  const filtered = React.useMemo(
    () => (filter === "all" ? combos : combos.filter((c) => c.mode === filter)),
    [filter],
  );

  return (
    <div>
      <DiscoverHeader
        title="Combos"
        description="Font pairings paired with themes — a full surface in one click."
        count={filtered.length}
      >
        <FilterBar options={MODES} value={filter} onChange={setFilter} />
      </DiscoverHeader>

      {filtered.length > 0 ? (
        <ComboGrid combos={filtered} />
      ) : (
        <EmptyState title="No combos found" description="Try another mode." />
      )}
    </div>
  );
}
