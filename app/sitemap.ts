import { SUPABASE_PUBLIC_KEY } from "@/lib/supabaseConfig";
import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/siteUrl";
import { METIERS, COMMUNES } from "@/lib/constantes";

const DATE_REFERENCE = new Date("2026-04-01T00:00:00.000Z");

function slugify(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routesStatiques: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: DATE_REFERENCE, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/artisans`, lastModified: DATE_REFERENCE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/tarifs`, lastModified: DATE_REFERENCE, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/conseils`, lastModified: DATE_REFERENCE, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/comment-ca-marche`, lastModified: DATE_REFERENCE, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/auth/register`, lastModified: DATE_REFERENCE, changeFrequency: "monthly", priority: 0.6 },
  ];

  const routesMetiers: MetadataRoute.Sitemap = [];
  for (const metier of METIERS) {
    const mSlug = slugify(metier);
    routesMetiers.push({
      url: `${SITE_URL}/services/${mSlug}`,
      lastModified: DATE_REFERENCE,
      changeFrequency: "weekly",
      priority: 0.75,
    });
    for (const commune of COMMUNES) {
      routesMetiers.push({
        url: `${SITE_URL}/services/${mSlug}-${slugify(commune)}`,
        lastModified: DATE_REFERENCE,
        changeFrequency: "weekly",
        priority: 0.65,
      });
    }
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = SUPABASE_PUBLIC_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return [...routesStatiques, ...routesMetiers];

  const sb = createClient(url, key);
  const { data: artisans } = await sb
    .from("artisans_publics")
    .select("id, created_at")
    .order("created_at", { ascending: false })
    .limit(500);

  const routesArtisans: MetadataRoute.Sitemap = (artisans || []).map((a) => ({
    url: `${SITE_URL}/artisans/${a.id}`,
    lastModified: a.created_at ? new Date(a.created_at) : DATE_REFERENCE,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...routesStatiques, ...routesMetiers, ...routesArtisans];
}