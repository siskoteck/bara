import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },{ protocol: "https", hostname: "**.supabase.in" },
    ],
  },
  async redirects() {
    return [
      { source: "/dashboard", destination: "/mon-profil", permanent: true },
      { source: "/dashboard/:path*", destination: "/mon-profil", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(self)" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    staleTimes: { dynamic: 30, static: 180 },
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
};

export default nextConfig;
