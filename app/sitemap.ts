import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { METIERS, COMMUNES } from "@/lib/constantes";

const SITE_URL = "https://" + "bara-six-beta" + ".vercel.app";

function slugifier(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const maintenant = new Date();
  const routesStatiques: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: maintenant, changeFrequency: "hourly", priority: 1.0 },
    { url: `${SITE_URL}/artisans`, lastModified: maintenant, changeFrequency: "hourly", priority: 0.95 },
    { url: `${SITE_URL}/sos-urgence`, lastModified: maintenant, changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE_URL}/demandes-clients`, lastModified: maintenant, changeFrequency: "hourly", priority: 0.85 },
    { url: `${SITE_URL}/demande`, lastModified: maintenant, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/comment-ca-marche`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/tarifs`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/conseils`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/a-propos`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/mentions-legales`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/confidentialite`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/cgu`, lastModified: maintenant, changeFrequency: "monthly", priority: 0.3 },
  ];

  const routesServicesLocales: MetadataRoute.Sitemap = [];
  for (const m of METIERS) {
    for (const c of COMMUNES) {
      routesServicesLocales.push({
        url: `${SITE_URL}/services/${slugifier(m)}-${slugifier(c)}`,
        lastModified: maintenant,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return [...routesStatiques, ...routesServicesLocales];

  const sb = createClient(url, key);
  const { data } = await sb
    .from("artisans_publics")
    .select("id, created_at, derniere_activite")
    .order("verifie", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(1000);

  const routesArtisans: MetadataRoute.Sitemap = (data || []).map((art) => {
    const dateMaj = art.derniere_activite || art.created_at;
    return {
      url: `${SITE_URL}/artisans/${art.id}`,
      lastModified: dateMaj ? new Date(dateMaj) : maintenant,
      changeFrequency: "weekly",
      priority: 0.85,
    };
  });

  return [...routesStatiques, ...routesServicesLocales, ...routesArtisans];
}