"use client";

import { ListIcon } from "@phosphor-icons/react";
import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { MojiiroLogo } from "./logo";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-semibold tracking-tight"
        >
          <MojiiroLogo className="size-8" />
          <span className="text-base">mojiiro</span>
          <span className="text-xs text-muted-foreground">文字色</span>
        </Link>

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center gap-1.5">
          <ThemeToggle />

          {/* Mobile menu — Drawer */}
          <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
            <DrawerTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden size-9"
                  aria-label="Open menu"
                >
                  <ListIcon weight="bold" className="size-5" />
                </Button>
              }
            />
            {/*TODO: h-fit for short menu [ if something added then keep h-auto full menu ]*/}
            <DrawerContent className="h-auto w-72">
              <DrawerHeader className="pb-4">
                <DrawerTitle
                  render={
                    <Link
                      href="/"
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-2 font-semibold tracking-tight"
                    >
                      <MojiiroLogo className="size-8" />
                      <span className="text-base">mojiiro</span>
                      <span className="text-xs text-muted-foreground">
                        文字色
                      </span>
                    </Link>
                  }
                />
              </DrawerHeader>
              <div className="px-2 pb-4">
                <NavLinks
                  className="flex-col items-stretch gap-1"
                  onNavigate={() => setOpen(false)}
                />
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
