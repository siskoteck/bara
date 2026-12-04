import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/artisans",
          "/artisans/", "/services/",
          "/sos-urgence",
          "/demandes-clients",
          "/demande",
          "/comment-ca-marche",
          "/tarifs",
          "/conseils",
          "/a-propos",
          "/contact",
          "/mentions-legales",
          "/confidentialite",
          "/cgu",
        ],
        disallow: ["/admin", "/dashboard/", "/mon-profil", "/mes-demandes", "/api/", "/auth/"],
      },
    ],
    sitemap: "https://bara-six-beta.vercel.app/sitemap.xml",
    host: "https://bara-six-beta.vercel.app",
  };
}