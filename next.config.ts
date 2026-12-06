import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // Old GoDaddy sitemap, still listed in Search Console
      { source: "/sitemap.website.xml", destination: "/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;
