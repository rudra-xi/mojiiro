import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackButton } from "@/components";
import { GoogleFontLoader } from "@/components/mojiiro/google-font-loader";
import { fetchGoogleFonts } from "@/utils/google-fonts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const family = decodeURIComponent(slug);
  const title = `${family} — Font`;
  const description = `Preview ${family} and find pairings that use it.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function FontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const family = decodeURIComponent(slug);
  const fonts = await fetchGoogleFonts();
  const font = fonts.find((f) => f.family === family);
  if (!font) notFound();

  return (
    <div className="space-y-8">
      <BackButton fallbackHref="/fonts" label="Back to fonts" />
      <GoogleFontLoader families={[font.family]} />

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {font.category}
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight"
          style={{ fontFamily: `"${font.family}", sans-serif` }}
        >
          {font.family}
        </h1>
        <p className="text-sm text-muted-foreground">
          {font.variants.length} variants ·{" "}
          {font.subsets.slice(0, 6).join(", ")}
        </p>
      </div>

      <div
        className="rounded-lg border border-border p-6"
        style={{ fontFamily: `"${font.family}", sans-serif` }}
      >
        <p className="text-3xl leading-tight">
          The quick brown fox jumps over the lazy dog.
        </p>
        <p className="mt-4 text-base text-muted-foreground">
          Sphinx of black quartz, judge my vow. Pack my box with five dozen
          liquor jugs.
        </p>
      </div>
    </div>
  );
}
