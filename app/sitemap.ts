import type { MetadataRoute } from "next";
import { NEW_ROUTES, ROUTES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...ROUTES.filter((r) => r !== "/thank-you"), ...NEW_ROUTES].map((r) => ({
    url: r === "/" ? `${SITE.url}/` : `${SITE.url}${r}`,
    lastModified: "2026-12-12",
  }));
}
