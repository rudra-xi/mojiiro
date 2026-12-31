import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThemeDetail } from "@/components/discover/themes";
import { themes } from "@/data";
import { getThemeBySlug } from "@/utils/data";

export function generateStaticParams() {
  return themes.map((theme) => ({ slug: theme.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) return { title: "Theme not found" };

  const ogUrl = `/og/theme/${theme.slug}`;

  return {
    title: theme.name,
    description: theme.description,
    openGraph: {
      title: theme.name,
      description: theme.description,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: theme.name,
      description: theme.description,
      images: [ogUrl],
    },
  };
}

export default async function ThemePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) notFound();

  return <ThemeDetail theme={theme} />;
}
