import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: 86400,
  },
  async redirects() {
    return [
      { source: '/sitemap-0.xml', destination: '/sitemap.xml', permanent: true },
    ];
  },
  async headers() {
    return ['/hero-grain.png', '/new-year-sparkle.gif', '/new-year-sparkle-still.gif'].map((source) => ({
      source,
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
      ],
    }));
  },
};

export default nextConfig;
