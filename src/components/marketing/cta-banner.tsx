"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-4 py-16 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Start in the Playground
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Mix a pairing with a theme, tweak tokens live, and copy the result.
          </p>
        </div>
        <Button
          size="lg"
          nativeButton={false}
          render={
            <Link href="/playground">
              Open Playground
              <ArrowRightIcon weight="bold" className="size-4" />
            </Link>
          }
        />
      </div>
    </section>
  );
}
