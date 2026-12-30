import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { MojiiroLogo } from "@/components/mojiiro/logo";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-20 sm:px-6 sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          <MojiiroLogo className="size-3.5" />
          <span>文字色 · Type &amp; Color</span>
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Type in Color.
          <span className="block text-muted-foreground">
            Font pairings and themes, already in context.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base text-muted-foreground">
          Mojiiro is a curated gallery of font pairings, shadcn-ready themes,
          and full combos. Preview real surfaces, copy CSS tokens, and test
          ideas in the playground.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={
              <Link href="/themes">
                Explore Themes
                <ArrowRight weight="bold" className="size-4" />
              </Link>
            }
          />
          <Button
            variant="outline"
            nativeButton={false}
            size="lg"
            render={<Link href="/playground">Open Playground</Link>}
          />
        </div>

        <div className="mt-10 flex flex-wrap gap-6 text-xs uppercase tracking-wider text-muted-foreground">
          <span>Curated pairings</span>
          <span>shadcn tokens</span>
          <span>Live playground</span>
        </div>
      </div>
    </section>
  );
}
