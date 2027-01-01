import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import LayoutProvider from "./provider";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mojiiro.vercel.app"),
  title: {
    template: "%s | Mojiiro",
    default: "Mojiiro | Type in Color",
    absolute: "Mojiiro",
  },
  description:
    "Mojiiro is a curated font pairing and theme gallery exploring typography, color harmony, and modern interface aesthetics. A focused space for discovering balanced typefaces, shadcn theme tokens, and cohesive visual identities.",
  authors: [{ name: "rudra-xi", url: "https://rudra-geek-nook.vercel.app/" }],
  creator: "rudra-xi",
  keywords: [
    "Mojiiro",
    "font pairing",
    "typography gallery",
    "theme generator",
    "shadcn themes",
    "design tokens",
    "color palette",
    "type & color",
    "modern UI design",
    "font combinations",
  ],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Mojiiro — Type & Color in Harmony",
    description:
      "A sharp visual collection of font pairings, curated color themes, and shadcn-ready design tokens. Built for designers who care about typography and atmosphere.",
    url: "/",
    type: "website",
    siteName: "Mojiiro",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mojiiro – A font pairing and theme gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mojiiro | Font Pairing & Theme Gallery",
    description:
      "A curated, scroll-first experience centered on typeface pairings, color themes, and modern design tokens.",
    creator: "rudra-xi",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn("h-full antialiased font-sans", figtree.variable)}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LayoutProvider>{children}</LayoutProvider>
      </body>
    </html>
  );
}
