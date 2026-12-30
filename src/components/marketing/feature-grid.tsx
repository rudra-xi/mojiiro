"use client";

import Link from "next/link";
import { FEATURES } from "@/constants";

export function FeatureGrid() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <div className="mb-10 space-y-2">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          What&apos;s inside
        </p>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          A small, focused toolkit for type &amp; color
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              href={feature.href}
              className="group rounded-lg border border-border p-5 duration-300 transition-colors hover:border-foreground/40"
            >
              <Icon
                weight="bold"
                className="size-5 text-primary/70 duration-300 transition-colors group-hover:text-primary"
              />
              <p className="mt-4 text-sm font-medium">{feature.title}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
