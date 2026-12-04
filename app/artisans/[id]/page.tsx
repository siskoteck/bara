import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import {
  MapPin,
  ArrowLeft,
  Camera,
  ShieldCheck,
  Clock,
  MessageCircle,
  Banknote,
  Award,
  Sparkles,
} from "lucide-react";
import { BadgeVerifie } from "@/components/BadgeVerifie";
import { ArtisanProfilActions } from "@/components/artisans/ArtisanProfilActions";
import { EnvoyerDemandeArtisan } from "@/components/artisans/EnvoyerDemandeArtisan";
import { GalerieRealisationsLightbox } from "@/components/artisans/GalerieRealisationsLightbox";
import { SectionAvisArtisan } from "@/components/artisans/SectionAvisArtisan";
import type { ArtisanRow, AvisRow } from "@/types/database";

const SITE_URL = "https://" + "bara-six-beta" + ".vercel.app";

async function chargerArtisan(id: string): Promise<{
  artisan: ArtisanRow | null;
  avisListe: AvisRow[];
  similaires: ArtisanRow[];
}> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return { artisan: null, avisListe: [], similaires: [] };

  const sb = createClient(url, key);
  const [resArt, resAvis] = await Promise.all([
    sb.from("artisans_publics").select("*").eq("id", id).maybeSingle(),
    sb
      .from("avis")
      .select("*")
      .eq("artisan_id", id)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  const artisanData = (resArt.data as ArtisanRow | null) ?? null;
  let similaires: ArtisanRow[] = [];

  if (artisanData) {
    const { data: simData } = await sb
      .from("artisans_publics")
      .select("id, name, metier, commune, quartier, avatar_url, verifie, note, avis")
      .neq("id", id)
      .or(`metier.eq."${artisanData.metier}",commune.eq."${artisanData.commune || "Abidjan"}"`)
      .order("verifie", { ascending: false })
      .limit(3);
    similaires = (simData as ArtisanRow[]) || [];
  }

  return {
    artisan: artisanData,
    avisListe: (resAvis.data as AvisRow[]) || [],
    similaires,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { artisan } = await chargerArtisan(id);

  if (!artisan) {
    return {
      metadataBase: new URL(SITE_URL),
      title: "Artisan introuvable | BARA Abidjan",
    };
  }

  const communeTxt = artisan.commune || "Abidjan";
  const titre = `${artisan.name} - ${artisan.metier} à ${communeTxt} | BARA Abidjan`;
  const desc =
    artisan.description?.trim().slice(0, 155) ||
    `Contactez ${artisan.name}, ${artisan.metier} à ${communeTxt} sur BARA Abidjan. Intervention rapide et devis direct sur WhatsApp.`;
  const premiereReal = Array.isArray(artisan.realisations) ? artisan.realisations.at(0) : undefined;
  const photo = artisan.avatar_url || (typeof premiereReal === "string" ? premiereReal : null);

  return {
    metadataBase: new URL(SITE_URL),
    title: titre,
    description: desc,
    openGraph: {
      type: "profile",
      siteName: "BARA Abidjan",
      locale: "fr_CI",
      url: `${SITE_URL}/artisans/${id}`,
      title: titre,
      description: desc,
      images: photo ? [{ url: photo, width: 1200, height: 630, alt: artisan.name }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: titre,
      description: desc,
      images: photo ? [photo] : [],
    },
  };
}
      {/* 5. Portfolio / Réalisations (galerie avec zoom) */}
      {realisations.length > 0 && (
        <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-3">
          <h2 className="text-sm sm:text-base font-black text-gray-900 flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-orange-700" />
            <span>Réalisations & Chantiers ({realisations.length})</span>
          </h2>
          <GalerieRealisationsLightbox photos={realisations} nomArtisan={artisan.name} />
        </section>
      )}

      {/* 6. Avis clients */}
      <SectionAvisArtisan
        artisanId={artisan.id}
        artisanUserId={artisan.user_id}
        avisInitiaux={avisListe}
      />
      {/* 7. CTA principal : gros bouton WhatsApp + message pré-rempli & demande */}
      <section className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-200 p-4 sm:p-6 shadow-xs space-y-4">
        <div>
          <h2 className="text-base sm:text-lg font-black text-gray-900">
            Besoin d&apos;une intervention rapide ?
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
            Discutez directement avec {artisan.name} sans intermédiaire ni commission.
          </p>
        </div>

        {lienWaDirect && (
          <a
            href={lienWaDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-sm sm:text-base py-3.5 px-6 rounded-2xl shadow-md transition active:scale-[0.99]"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Contacter sur WhatsApp</span>
          </a>
        )}

        <EnvoyerDemandeArtisan
          artisanId={artisan.id}
          artisanUserId={artisan.user_id}
          artisanName={artisan.name}
          artisanMetier={artisan.metier}
          artisanCommune={artisan.commune || "Abidjan"}
          telephoneArtisan={artisan.telephone}
        />

        <ArtisanProfilActions
          artisanId={artisan.id}
          artisanUserId={artisan.user_id}
          recommandationsInitiales={artisan.recommandations ?? 0}
          artisanName={artisan.name}
          artisanMetier={artisan.metier}
          artisanCommune={artisan.commune || "Abidjan"}
          telephone={artisan.telephone}
          hasPhone={true}
          telephone2={(artisan as unknown as { telephone_2?: string | null }).telephone_2 ?? null}
        />
      </section>
      {/* 8. Artisans similaires (même métier / même commune) */}
      {similaires.length > 0 && (
        <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-gray-900">
              Artisans similaires à Abidjan
            </h2>
            <Link
              href="/artisans"
              className="text-xs font-bold text-orange-700 hover:underline"
            >
              Tout l&apos;annuaire →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {similaires.map((sim) => (
              <Link
                key={sim.id}
                href={`/artisans/${sim.id}`}
                className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-orange-400 hover:bg-orange-50/30 transition"
              >
                {sim.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={sim.avatar_url}
                    alt={sim.name}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-cover border border-gray-200 shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-700 font-black text-sm flex items-center justify-center shrink-0">
                    {(sim.name || "A").slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-gray-900 truncate">{sim.name}</p>
                  <p className="text-[11px] font-semibold text-orange-700 truncate">{sim.metier}</p>
                  <p className="text-[10px] text-gray-500 truncate">📍 {sim.commune || "Abidjan"}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}