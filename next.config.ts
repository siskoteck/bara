import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  experimental: { staleTimes: { dynamic: 30, static: 180 } },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
};

export default nextConfig;
