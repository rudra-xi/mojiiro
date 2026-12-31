import { cn } from "@/lib/utils";
import type { FontPair } from "@/types";

export function PairSpecimen({
  pair,
  compact = false,
  className,
}: {
  pair: FontPair;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-6 text-card-foreground",
        compact && "p-4",
        className,
      )}
    >
      <p className="text-xs uppercase tracking-wider text-muted-foreground">
        {pair.specimen.eyebrow}
      </p>
      <h3
        className={cn(
          "mt-2 font-semibold tracking-tight",
          compact ? "text-xl" : "text-3xl",
        )}
        style={{ fontFamily: pair.headingStack }}
      >
        {pair.specimen.title}
      </h3>
      <p
        className="mt-3 text-sm text-muted-foreground"
        style={{ fontFamily: pair.bodyStack }}
      >
        {pair.specimen.body}
      </p>
    </div>
  );
}
