"use client";

import { useTheme } from "next-themes";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { THEME_TOGGLE_OPTIONS as OPTIONS } from "@/constants";
import { cn } from "@/lib/utils";

function HalfCircleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10121 10121"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full", className)}
    >
      <circle
        cx="5060.5"
        cy="5060.5"
        r="4870.5"
        fill="url(#mojiiro-toggle-grad)"
        strokeWidth="380"
        stroke="currentColor"
      />
      <defs>
        <linearGradient
          id="mojiiro-toggle-grad"
          x1="190"
          y1="5060.5"
          x2="9931"
          y2="5060.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.5" stopColor="white" />
          <stop offset="0.5" stopColor="black" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const current = mounted
    ? (OPTIONS.find((o) => o.value === theme) ?? OPTIONS[0])
    : null;

  const cycleTheme = () => {
    const index = OPTIONS.findIndex((o) => o.value === theme);
    const next = OPTIONS[(index + 1) % OPTIONS.length];
    setTheme(next.value);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={
        mounted ? `Theme: ${current?.label}. Click to switch.` : "Toggle theme"
      }
      title={mounted ? `Theme: ${current?.label}` : "Toggle theme"}
      onClick={cycleTheme}
      className={cn(
        "group relative size-9 overflow-hidden rounded-full p-0",
        "transition-transform duration-500 ease-out",
        "hover:rotate-180 dark:hover:bg-muted/0",
        className,
      )}
    >
      {mounted ? (
        <HalfCircleIcon className="size-5" />
      ) : (
        <span className="size-5" aria-hidden />
      )}
    </Button>
  );
}
