import { BackButton } from "@/components/mojiiro";
import type { FontPair } from "@/types";
import { PairPreview } from "./pair-preview";

export function PairDetail({ pair }: { pair: FontPair }) {
  return (
    <div className="space-y-8">
      <BackButton fallbackHref="/pairs" label="Back to pairs" />
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {pair.name}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {pair.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {pair.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <PairPreview pair={pair} />

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Font stacks
        </h2>
        <div className="space-y-2 text-sm">
          <p>
            <span className="text-muted-foreground">Heading: </span>
            <code>{pair.headingStack}</code>
          </p>
          <p>
            <span className="text-muted-foreground">Body: </span>
            <code>{pair.bodyStack}</code>
          </p>
          {pair.monoFont ? (
            <p>
              <span className="text-muted-foreground">Mono: </span>
              <code>{pair.monoFont}</code>
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
