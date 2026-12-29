import type { MetadataRoute } from "next";
import { collections, combos, pairs, themes } from "@/data";

const BASE_URL = "https://mojiiro.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/fonts",
    "/pairs",
    "/combos",
    "/themes",
    "/collections",
    "/playground",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const pairRoutes: MetadataRoute.Sitemap = pairs.map((p) => ({
    url: `${BASE_URL}/pairs/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const comboRoutes: MetadataRoute.Sitemap = combos.map((c) => ({
    url: `${BASE_URL}/combos/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const themeRoutes: MetadataRoute.Sitemap = themes.map((t) => ({
    url: `${BASE_URL}/themes/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const collectionRoutes: MetadataRoute.Sitemap = collections.map((c) => ({
    url: `${BASE_URL}/collections/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...pairRoutes,
    ...comboRoutes,
    ...themeRoutes,
    ...collectionRoutes,
  ];
}
