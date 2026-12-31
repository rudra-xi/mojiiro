import { ArrowLeft, Compass } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { MojiiroLogo } from "@/components/mojiiro/logo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Not Found",
};

const QUICK_LINKS = [
  { href: "/pairs", label: "Pairs" },
  { href: "/themes", label: "Themes" },
  { href: "/combos", label: "Combos" },
  { href: "/fonts", label: "Fonts" },
  { href: "/playground", label: "Playground" },
];

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-5xl flex-1 flex-col items-center justify-center gap-8 px-4 py-16 text-center sm:px-6">
      <div className="flex flex-col items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          <MojiiroLogo className="size-3.5" />
          <span>404 · Not Found</span>
        </span>

        <h1 className="text-6xl font-semibold tracking-tight sm:text-7xl">
          404
        </h1>

        <p className="max-w-md text-sm text-muted-foreground sm:text-base">
          This page doesn&apos;t exist — or it moved somewhere else in the
          gallery.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button render={<Link href="/" />}>
          <ArrowLeft weight="bold" className="size-4" />
          Back home
        </Button>
        <Button variant="outline" render={<Link href="/themes" />}>
          <Compass weight="bold" className="size-4" />
          Browse themes
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="uppercase tracking-wider">Try</span>
        {QUICK_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </main>
  );
}
