"use client";

import { GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { DISCOVER_NAV_ITEMS } from "../../constants";
import { MojiiroLogo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1.5fr_1fr_1fr]">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
              <MojiiroLogo className="size-5" />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              mojiiro
            </span>
            <span className="text-xs text-muted-foreground">文字色</span>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            A curated font-pairing and shadcn theme gallery. Type &amp; color in
            harmony.
          </p>
        </div>

        {/* Discover + Project — side by side on mobile */}
        <div className="grid grid-cols-2 gap-6 lg:contents">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Discover
            </p>
            <ul className="space-y-2 text-sm">
              {DISCOVER_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Project
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/playground"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Playground
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/rudra-xi/mojiiro"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GithubLogoIcon weight="bold" className="size-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/goutam-rudraxi"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <LinkedinLogoIcon weight="bold" className="size-4" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <p>
            © {new Date().getFullYear()} Mojiiro. Built by{" "}
            <Link
              href="https://github.com/rudra-xi"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              rudra-xi
            </Link>
            .
          </p>
          <p>MIT License</p>
        </div>
      </div>
    </footer>
  );
}
