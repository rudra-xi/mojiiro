import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PairCard } from "@/components/discover/pairs";
import { BackButton } from "@/components/mojiiro/back-button";
import { GoogleFontLoader } from "@/components/mojiiro/google-font-loader";
import { pairs } from "@/data";
import { fetchGoogleFonts } from "@/utils/google-fonts";

export async function generateStaticParams() {
  const families = new Set<string>();
  for (const pair of pairs) {
    families.add(pair.headingFont);
    families.add(pair.bodyFont);
    if (pair.monoFont) families.add(pair.monoFont);
  }
  return Array.from(families).map((family) => ({
    slug: encodeURIComponent(family),
  }));
}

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

  const relatedPairs = pairs.filter(
    (pair) =>
      pair.headingFont === family ||
      pair.bodyFont === family ||
      pair.monoFont === family,
  );

  return (
    <div className="space-y-10">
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

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Variants
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {font.variants.map((variant) => (
            <span
              key={variant}
              className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
            >
              {variant}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Subsets
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {font.subsets.map((subset) => (
            <span
              key={subset}
              className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
            >
              {subset}
            </span>
          ))}
        </div>
      </section>

      {relatedPairs.length > 0 ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Pairings with {font.family}
            </h2>
            <Link
              href="/pairs"
              className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              View all pairs
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPairs.map((pair) => (
              <PairCard key={pair.slug} pair={pair} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
