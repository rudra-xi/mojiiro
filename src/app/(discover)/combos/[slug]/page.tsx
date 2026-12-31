import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComboDetail } from "@/components/discover/combos";
import { combos } from "@/data";
import { getComboBySlug, resolveCombo } from "@/utils/data";

export function generateStaticParams() {
  return combos.map((combo) => ({ slug: combo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const combo = getComboBySlug(slug);
  if (!combo) return { title: "Combo not found" };

  const ogUrl = `/og/combo/${combo.slug}`;

  return {
    title: combo.name,
    description: combo.description,
    openGraph: {
      title: combo.name,
      description: combo.description,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: combo.name,
      description: combo.description,
      images: [ogUrl],
    },
  };
}

export default async function ComboPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const combo = getComboBySlug(slug);
  if (!combo) notFound();

  const { pair, theme } = resolveCombo(combo);

  return <ComboDetail combo={combo} pair={pair} theme={theme} />;
}
