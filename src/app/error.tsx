"use client";

import { ArrowCounterClockwise, House } from "@phosphor-icons/react";
import Link from "next/link";
import * as React from "react";
import { MojiiroLogo } from "@/components/mojiiro/logo";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Log once for visibility in dev / monitoring
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-5xl flex-1 flex-col items-center justify-center gap-8 px-4 py-16 text-center sm:px-6">
      <div className="flex flex-col items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          <MojiiroLogo className="size-3.5" />
          <span>Error</span>
        </span>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Something went wrong
        </h1>

        <p className="max-w-md text-sm text-muted-foreground sm:text-base">
          An unexpected error occurred while loading this page. You can try
          again or head back home.
        </p>

        {error.digest ? (
          <p className="mt-2 font-mono text-xs text-muted-foreground/80">
            ref: {error.digest}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => reset()}>
          <ArrowCounterClockwise weight="bold" className="size-4" />
          Try again
        </Button>
        <Button variant="outline" render={<Link href="/" />}>
          <House weight="bold" className="size-4" />
          Go home
        </Button>
      </div>
    </main>
  );
}
