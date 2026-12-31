"use client";

import { useEffect } from "react";

export function GoogleFontLoader({ families }: { families: string[] }) {
  useEffect(() => {
    const unique = Array.from(new Set(families.filter(Boolean)));
    if (!unique.length) return;

    const familyParam = unique
      .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}`)
      .join("&");

    const url = `https://fonts.googleapis.com/css2?${familyParam}&display=swap`;

    const existing = document.getElementById("mojiiro-google-fonts");
    if (existing) existing.remove();

    const link = document.createElement("link");
    link.id = "mojiiro-google-fonts";
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  }, [families]);

  return null;
}
