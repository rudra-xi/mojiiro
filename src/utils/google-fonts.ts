export type GoogleFont = {
  family: string;
  variants: string[];
  subsets: string[];
  category: string;
};

const API_KEY = process.env.GOOGLE_FONTS_API_KEY;

let cache: GoogleFont[] | null = null;

export async function fetchGoogleFonts(): Promise<GoogleFont[]> {
  if (cache) return cache;
  if (!API_KEY) {
    console.warn("GOOGLE_FONTS_API_KEY is not set");
    return [];
  }

  const res = await fetch(
    `https://www.googleapis.com/webfonts/v1/webfonts?key=${API_KEY}&sort=popularity`,
    { cache: "no-store" }, // avoid Next data cache (>2MB limit)
  );

  if (!res.ok) {
    console.error("Google Fonts API error:", res.status, await res.text());
    return [];
  }

  const data = await res.json();
  cache = (data.items ?? []) as GoogleFont[];
  return cache;
}
