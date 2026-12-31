import { ImageResponse } from "next/og";
import {
  type ContentType,
  getCollectionBySlug,
  getComboBySlug,
  getPairBySlug,
  getThemeBySlug,
} from "@/utils/data";

export const runtime = "nodejs";

const VALID_TYPES = new Set<ContentType>([
  "pair",
  "combo",
  "theme",
  "collection",
]);

type OgPayload = {
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
  background: string;
  foreground: string;
};

const FALLBACK: OgPayload = {
  eyebrow: "Mojiiro",
  title: "Type & Color in Harmony",
  description: "A curated font pairing and shadcn theme gallery.",
  accent: "#c98b2e",
  background: "#f7f4ee",
  foreground: "#1a1a1a",
};

function getPayload(type: ContentType, slug: string): OgPayload {
  if (type === "pair") {
    const pair = getPairBySlug(slug);
    if (pair) {
      return {
        eyebrow: "Font Pair",
        title: pair.name,
        description: pair.description,
        accent: "#c98b2e",
        background: "#f7f4ee",
        foreground: "#1a1a1a",
      };
    }
  }

  if (type === "combo") {
    const combo = getComboBySlug(slug);
    if (combo) {
      return {
        eyebrow: "Combo",
        title: combo.name,
        description: combo.description,
        accent: combo.tokenHints.accent,
        background: combo.tokenHints.background,
        foreground: combo.tokenHints.primary,
      };
    }
  }

  if (type === "theme") {
    const theme = getThemeBySlug(slug);
    if (theme) {
      const tokens = theme.tokens.light;
      return {
        eyebrow: "Theme",
        title: theme.name,
        description: theme.description,
        accent: tokens.accent,
        background: tokens.background,
        foreground: tokens.foreground,
      };
    }
  }

  if (type === "collection") {
    const collection = getCollectionBySlug(slug);
    if (collection) {
      return {
        eyebrow: "Collection",
        title: collection.name,
        description: collection.description,
        accent: "#111111",
        background: "#f7f4ee",
        foreground: "#1a1a1a",
      };
    }
  }

  return FALLBACK;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ type: string; slug: string }> },
) {
  const { type, slug } = await params;

  if (!VALID_TYPES.has(type as ContentType)) {
    return new Response("Not found", { status: 404 });
  }

  const payload = getPayload(type as ContentType, slug);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: payload.background,
        color: payload.foreground,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 2,
          textTransform: "uppercase",
          opacity: 0.65,
        }}
      >
        <span>mojiiro · 文字色</span>
        <span>{payload.eyebrow}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {payload.title}
        </div>
        <div
          style={{
            fontSize: 28,
            lineHeight: 1.4,
            opacity: 0.75,
            maxWidth: 960,
          }}
        >
          {payload.description}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: 999,
            background: payload.accent,
            border: `2px solid ${payload.foreground}`,
          }}
        />
        <span style={{ fontSize: 22, opacity: 0.75 }}>mojiiro.vercel.app</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
