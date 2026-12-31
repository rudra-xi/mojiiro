import type { Collection } from "@/types";

export function CollectionHero({ collection }: { collection: Collection }) {
  return (
    <div className="space-y-3 border-b border-border pb-8">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Collection
      </p>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {collection.name}
      </h1>
      <p className="max-w-2xl text-sm text-muted-foreground">
        {collection.intro}
      </p>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {collection.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
