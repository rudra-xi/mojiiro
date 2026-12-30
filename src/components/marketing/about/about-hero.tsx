import { MojiiroLogo } from "@/components/mojiiro/logo";

export function AboutHero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          About
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
          A small gallery for people who care about type and color.
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          Mojiiro (文字色 — type &amp; color) collects font pairings, shadcn
          themes, and full combos, then shows them on real surfaces instead of
          isolated swatches.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          <MojiiroLogo className="size-3.5" />
          <span>Built by rudra-xi</span>
        </div>
      </div>
    </section>
  );
}
