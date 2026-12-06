import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/404" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
