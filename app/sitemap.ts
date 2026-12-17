import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_PUBLIC_KEY } from "@/lib/supabaseConfig";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://vercel.app";

  const pagesStatiques: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/artisans`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.9 },
    { url: `${baseUrl}/demandes-clients`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.85 },
    { url: `${baseUrl}/tarifs`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.75 },
    { url: `${baseUrl}/sos-urgence`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/demande`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl || !SUPABASE_PUBLIC_KEY) {
    return pagesStatiques;
  }

  try {
    const supabase = createClient(supabaseUrl, SUPABASE_PUBLIC_KEY);
    const { data: artisans } = await supabase
      .from("artisans")
      .select("id, derniere_activite")
      .not("metier", "is", null)
      .limit(2000);

    const pagesArtisans: MetadataRoute.Sitemap = (artisans || []).map((a) => ({
      url: `${baseUrl}/artisans/${a.id}`,
      lastModified: a.derniere_activite ? new Date(a.derniere_activite) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...pagesStatiques, ...pagesArtisans];
  } catch {
    return pagesStatiques;
  }
}
