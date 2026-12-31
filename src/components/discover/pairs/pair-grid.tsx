import type { FontPair } from "@/types";
import { PairCard } from "./pair-card";

export function PairGrid({ pairs }: { pairs: FontPair[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {pairs.map((pair) => (
        <PairCard key={pair.slug} pair={pair} />
      ))}
    </div>
  );
}
