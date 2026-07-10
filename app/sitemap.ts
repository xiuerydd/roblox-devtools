import type { MetadataRoute } from "next";

const DOMAIN = "https://devtools.robloxguides.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/luau-snippets",
    "/devex-calculator",
    "/debugging",
    "/publishing",
    "/monetization",
    "/studio-tips",
    "/marketplace-guide",
    "/getting-started",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookie-policy",
  ];
  return paths.map((p) => ({
    url: `${DOMAIN}${p}`,
    lastModified: new Date("2026-07-01"),
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : p.startsWith("/privacy") || p.startsWith("/terms") || p.startsWith("/cookie") ? 0.3 : 0.7,
  }));
}
