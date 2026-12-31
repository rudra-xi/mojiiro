import type { Metadata } from "next";
import { FontsExplorer } from "@/components";
import { fetchGoogleFonts } from "@/utils/google-fonts";

export const metadata: Metadata = {
  title: "Fonts",
  description:
    "Browse Google Fonts with live previews, category filters, and links to pairings that use them.",
};

export default async function FontsPage() {
  const fonts = await fetchGoogleFonts();
  return <FontsExplorer fonts={fonts} />;
}
