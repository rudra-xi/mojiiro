import Link from "next/link";
import type { FontPair } from "@/types";
import { PairSpecimen } from "./pair-specimen";

export function PairCard({ pair }: { pair: FontPair }) {
  return (
    <Link
      href={`/pairs/${pair.slug}`}
      className="group block focus:outline-none"
    >
      <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
        <PairSpecimen pair={pair} compact />
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-sm font-medium">{pair.name}</p>
        <p className="text-xs text-muted-foreground">
          {pair.headingFont} · {pair.bodyFont}
        </p>
      </div>
    </Link>
  );
}
