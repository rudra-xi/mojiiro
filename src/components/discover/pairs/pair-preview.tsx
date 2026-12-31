import { GoogleFontLoader } from "@/components/mojiiro/google-font-loader";
import type { FontPair } from "@/types";
import { PairSpecimen } from "./pair-specimen";

export function PairPreview({ pair }: { pair: FontPair }) {
  return (
    <div className="space-y-4">
      <GoogleFontLoader families={[pair.headingFont, pair.bodyFont]} />
      <PairSpecimen pair={pair} />
      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
        <span className="rounded-full border border-border px-2 py-0.5">
          {pair.headingFont}
        </span>
        <span className="rounded-full border border-border px-2 py-0.5">
          {pair.bodyFont}
        </span>
        {pair.monoFont ? (
          <span className="rounded-full border border-border px-2 py-0.5">
            {pair.monoFont}
          </span>
        ) : null}
      </div>
    </div>
  );
}
