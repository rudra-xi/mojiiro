"use client";

import { CaretUpDown, Check, MagnifyingGlass } from "@phosphor-icons/react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { GoogleFont } from "@/utils/google-fonts";

export function FontPicker({
  fonts,
  value,
  onChange,
  label = "Font",
}: {
  fonts: GoogleFont[];
  value: string;
  onChange: (family: string) => void;
  label?: string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button variant="outline" className="w-full justify-between gap-2">
              <span
                className="truncate"
                style={{ fontFamily: `"${value}", sans-serif` }}
              >
                {value}
              </span>
              <CaretUpDown className="size-4 text-muted-foreground" />
            </Button>
          }
        />
        <PopoverContent className="w-72 p-0" align="start">
          <Command>
            <CommandInput placeholder={`Search ${label.toLowerCase()}…`} />
            <CommandList>
              <CommandEmpty>No fonts found.</CommandEmpty>
              <CommandGroup>
                {fonts.map((font) => (
                  <CommandItem
                    key={font.family}
                    value={font.family}
                    onSelect={() => {
                      onChange(font.family);
                      setOpen(false);
                    }}
                  >
                    <Check
                      weight="bold"
                      className={cn(
                        "mr-2 size-4",
                        value === font.family ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <span
                      style={{ fontFamily: `"${font.family}", sans-serif` }}
                    >
                      {font.family}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
