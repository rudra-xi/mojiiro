import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PairDetail } from "@/components/discover/pairs";
import { pairs } from "@/data";
import { getPairBySlug } from "@/utils/data";

export function generateStaticParams() {
  return pairs.map((pair) => ({ slug: pair.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pair = getPairBySlug(slug);
  if (!pair) return { title: "Pair not found" };

  const ogUrl = `/og/pair/${pair.slug}`;

  return {
    title: pair.name,
    description: pair.description,
    openGraph: {
      title: pair.name,
      description: pair.description,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: pair.name,
      description: pair.description,
      images: [ogUrl],
    },
  };
}

export default async function PairPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pair = getPairBySlug(slug);
  if (!pair) notFound();

  return <PairDetail pair={pair} />;
}
