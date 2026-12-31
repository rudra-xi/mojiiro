import type { Collection } from "@/types";
import { CollectionCard } from "./collection-card";

export function CollectionGrid({ collections }: { collections: Collection[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((collection) => (
        <CollectionCard key={collection.slug} collection={collection} />
      ))}
    </div>
  );
}
