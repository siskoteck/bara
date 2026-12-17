import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/artisans", "/artisans/", "/demandes-clients", "/tarifs", "/sos-urgence"],
        disallow: ["/admin", "/api/", "/auth/", "/mon-profil", "/mon-compte", "/mes-demandes"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
