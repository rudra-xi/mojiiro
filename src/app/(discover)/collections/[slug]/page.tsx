import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionDetail } from "@/components/discover/collections";
import { collections } from "@/data";
import {
  getCollectionBySlug,
  getComboBySlug,
  getPairBySlug,
  getThemeBySlug,
} from "@/utils/data";
import { BackButton } from "@/components";

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection not found" };

  const ogUrl = `/og/collection/${collection.slug}`;

  return {
    title: collection.name,
    description: collection.description,
    openGraph: {
      title: collection.name,
      description: collection.description,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: collection.name,
      description: collection.description,
      images: [ogUrl],
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const pairs = collection.pairSlugs
    .map(getPairBySlug)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const combos = (collection.comboSlugs ?? [])
    .map(getComboBySlug)
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const themes = (collection.themeSlugs ?? [])
    .map(getThemeBySlug)
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <CollectionDetail
      collection={collection}
      pairs={pairs}
      combos={combos}
      themes={themes}
    />
  );
}
