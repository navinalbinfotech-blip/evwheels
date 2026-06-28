import type { MetadataRoute } from "next";

const staticRoutes = ["", "/ev-cars", "/ev-scooters", "/compare", "/dealers", "/ev-stations/bangalore"];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://evwheelz.in";
  const now = new Date();

  return staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8
  }));
}
