import { SUPABASE_PUBLIC_KEY } from "@/lib/supabaseConfig";
import { cacheLife } from "next/cache";
import { BannierePromoOraimo } from "@/components/BannierePromoOraimo";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { Wrench } from "lucide-react";
import { HomeSearchSection, type StatsReellesBara } from "@/components/home/HomeSearchSection";
import { ArtisansRecommandes, type ArtisanRecommande } from "@/components/ArtisansRecommandes";
import { BannierePub } from "@/components/BannierePub";

async function chargerStatsReelles(): Promise<StatsReellesBara> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = SUPABASE_PUBLIC_KEY;
  if (!url || !key) return { artisansVerifies: 0, photosRealisations: 0, avisClients: 0 };

  const supabase = createClient(url, key);
  const [resArtisans, resAvis] = await Promise.all([
    supabase.from("artisans_publics").select("*"),
    supabase.from("avis").select("id", { count: "exact", head: true }),
  ]);

  let artisansVerifies = 0;
  let photosRealisations = 0;
  if (Array.isArray(resArtisans.data)) {
    for (const row of resArtisans.data) {
      if (row.verifie) artisansVerifies += 1;
      if (Array.isArray(row.realisations)) photosRealisations += row.realisations.length;
    }
  }
  return { artisansVerifies, photosRealisations, avisClients: resAvis.count || 0 };
}

async function chargerArtisansRecommandesServeur(): Promise<ArtisanRecommande[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = SUPABASE_PUBLIC_KEY;
  if (!url || !key) return [];

  const supabase = createClient(url, key);
  const { data } = await supabase
    .from("artisans_publics").select("*")
    .order("verifie", { ascending: false })
    .limit(12);

  if (!Array.isArray(data)) return [];
  const tries = [...data].sort((a, b) => (Array.isArray(b.realisations) ? b.realisations.filter((u: unknown) => typeof u === "string" && !/\.(mp4|webm|mov|avi|mkv|m4v|3gp)$/i.test(u.split("?")[0])).length : 0) - (Array.isArray(a.realisations) ? a.realisations.filter((u: unknown) => typeof u === "string" && !/\.(mp4|webm|mov|avi|mkv|m4v|3gp)$/i.test(u.split("?")[0])).length : 0));
  return tries.slice(0, 6).map((row) => ({ ...row, disponible: true, telephone: null })) as ArtisanRecommande[];
}

export default async function HomePage() {
  const [stats, artisansInitiaux] = await Promise.all([chargerStatsReelles(), chargerArtisansRecommandesServeur()]);
  return (
    <div className="bg-[#F7F7F5] dark:bg-[#090d16]">
      <BannierePromoOraimo />
      <HomeSearchSection stats={stats} />
      <BannierePub emplacement="accueil" />
      <ArtisansRecommandes artisansInitiaux={artisansInitiaux} />
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="bg-[#1C1917] dark:bg-[#111827] text-white rounded-xl border border-stone-800 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">Espace Professionnel Abidjan</span>
            <h2 className="text-xl sm:text-2xl font-bold mt-1 mb-2">Vous êtes artisan à Abidjan ?</h2>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl">Créez votre fiche professionnelle gratuitement, montrez vos réalisations et recevez des clients directement sur WhatsApp.</p>
          </div>
          <Link href="/auth/register" className="inline-flex items-center gap-2 bg-[#C2410C] hover:bg-[#EA580C] text-white font-bold text-sm px-6 py-3.5 rounded-lg transition shrink-0">
            <Wrench className="w-5 h-5" />
            <span>Créer mon profil artisan</span>
          </Link>
        </div>
      </section>
    </div>
  );
}