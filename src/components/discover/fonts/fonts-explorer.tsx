"use client";

import Link from "next/link";
import * as React from "react";
import {
  DiscoverHeader,
  EmptyState,
  FilterBar,
} from "@/components/discover/shared";
import { GoogleFontLoader } from "@/components/mojiiro/google-font-loader";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { GoogleFont } from "@/utils/google-fonts";

const CATEGORIES = [
  "all",
  "sans-serif",
  "serif",
  "display",
  "handwriting",
  "monospace",
];

export function FontsExplorer({ fonts }: { fonts: GoogleFont[] }) {
  const [category, setCategory] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [limit, setLimit] = React.useState(48);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return fonts.filter((font) => {
      const matchesCategory = category === "all" || font.category === category;
      const matchesQuery = !q || font.family.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [fonts, category, query]);

  const visible = filtered.slice(0, limit);

  // Load fonts for the currently visible slice only
  const families = React.useMemo(() => visible.map((f) => f.family), [visible]);

  return (
    <div>
      <GoogleFontLoader families={families} />

      <DiscoverHeader
        title="Fonts"
        description="Browse Google Fonts, preview each family live, and jump to pairings that use them."
        count={filtered.length}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <FilterBar
            options={CATEGORIES}
            value={category}
            onChange={(v) => {
              setCategory(v);
              setLimit(48);
            }}
          />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(48);
            }}
            placeholder="Search fonts…"
            className="sm:w-64"
          />
        </div>
      </DiscoverHeader>

      {visible.length > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((font) => (
              <Link
                key={font.family}
                href={`/fonts/${encodeURIComponent(font.family)}`}
                className="group rounded-lg border border-border p-4 transition-colors hover:border-foreground/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <p
                    className="text-xl leading-tight"
                    style={{ fontFamily: `"${font.family}", sans-serif` }}
                  >
                    {font.family}
                  </p>
                  <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {font.category}
                  </span>
                </div>
                <p
                  className="mt-3 text-sm text-muted-foreground"
                  style={{ fontFamily: `"${font.family}", sans-serif` }}
                >
                  The quick brown fox jumps over the lazy dog.
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {font.variants.length} variants ·{" "}
                  {font.subsets.slice(0, 3).join(", ")}
                </p>
              </Link>
            ))}
          </div>

          {limit < filtered.length ? (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((n) => n + 48)}
                className={cn(
                  "rounded-md border border-border px-4 py-2 text-sm",
                  "text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground",
                )}
              >
                Load more
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <EmptyState
          title="No fonts found"
          description="Try a different category or search term."
        />
      )}
    </div>
  );
}
