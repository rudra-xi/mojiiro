import type { Metadata } from "next";
import { PlaygroundShell } from "@/components/playground";
import { themes } from "@/data";
import { fetchGoogleFonts } from "@/utils/google-fonts";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Mix a font pairing with a theme, tweak tokens live, and copy the result.",
};

export default async function PlaygroundPage() {
  const fonts = await fetchGoogleFonts();
  return <PlaygroundShell fonts={fonts} themes={themes} />;
}
