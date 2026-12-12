import type { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.filter((r) => r !== "/thank-you").map((r) => ({
    url: r === "/" ? `${SITE.url}/` : `${SITE.url}${r}`,
    lastModified: "2026-12-11",
  }));
}
