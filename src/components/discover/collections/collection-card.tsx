import Link from "next/link";
import type { Collection } from "@/types";

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group block rounded-lg border border-border p-5 transition-colors hover:border-foreground/40"
    >
      <p className="text-sm font-medium">{collection.name}</p>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {collection.description}
      </p>
      <p className="mt-4 text-xs text-muted-foreground">
        {collection.pairSlugs.length} pairs ·{" "}
        {collection.themeSlugs?.length ?? 0} themes
      </p>
    </Link>
  );
}
