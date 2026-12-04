import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { MapPin, ArrowLeft, Camera, ShieldCheck, Clock, MessageCircle } from "lucide-react";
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

export default async function FicheArtisanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { artisan, avisListe, similaires } = await chargerArtisan(id);

  if (!artisan) {
    notFound();
  }

  const initiales = (artisan.name || "BA")
    .split(" ")
    .map((n) => n.at(0) || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const estDisponible = artisan.disponible !== false;
  let telWa = (artisan.telephone || "").replace(/\D/g, "");
  if (telWa.length === 10 && telWa.startsWith("0")) telWa = "225" + telWa;
  const lienWaDirect = telWa
    ? `https://whatsapp.com${telWa}&text=${encodeURIComponent(
        `Bonjour ${artisan.name}, j'ai trouvé votre profil (${artisan.metier}) sur BARA Abidjan et j'aimerais un devis.`
      )}`
    : null;

  const realisations = Array.isArray(artisan.realisations)
    ? artisan.realisations.filter((u): u is string => typeof u === "string" && u.trim().length > 0)
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: artisan.name,
    description: artisan.description || `${artisan.metier} à ${artisan.commune || "Abidjan"}`,
    image: artisan.avatar_url || undefined,
    url: `${SITE_URL}/artisans/${artisan.id}`,
    telephone: artisan.telephone || undefined,
    areaServed: {
      "@type": "City",
      name: artisan.commune || "Abidjan",
      addressCountry: "CI",
    },
    ...(Number(artisan.avis ?? 0) > 0 && Number(artisan.note ?? 0) > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(artisan.note).toFixed(1),
            reviewCount: Number(artisan.avis),
          },
        }
      : {}),
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4 min-h-[85vh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/artisans"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-orange-700"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Artisans</span>
      </Link>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative shrink-0">
            {artisan.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={artisan.avatar_url}
                alt={artisan.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-gray-200"
              />
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-orange-100 text-orange-700 font-black text-xl sm:text-2xl flex items-center justify-center border border-orange-200">
                {initiales}
              </div>
            )}
            <span
              title={estDisponible ? "Disponible" : "Occupé"}
              className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
                estDisponible ? "bg-emerald-500" : "bg-gray-400"
              }`}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-lg sm:text-2xl font-black text-gray-900 truncate">
                {artisan.name}
              </h1>
              {artisan.verifie && <BadgeVerifie taille="sm" />}
            </div>

            <p className="text-xs sm:text-sm text-gray-600 flex flex-wrap items-center gap-1.5">
              <span className="font-extrabold text-orange-700">{artisan.metier}</span>
              {artisan.metier === "Livreur" && (artisan as unknown as { type_vehicule?: string | null }).type_vehicule && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-orange-100 text-orange-800">
                  {(artisan as unknown as { type_vehicule?: string }).type_vehicule === "Vélo"
                    ? "🚲 Vélo"
                    : (artisan as unknown as { type_vehicule?: string }).type_vehicule === "Moto"
                    ? "🏍️ Moto"
                    : "🚗 Véhicule"}
                </span>
              )}
              <span className="text-gray-300">•</span>
              <span className="inline-flex items-center gap-1 text-gray-600">
                <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span>
                  {artisan.commune || "Abidjan"}
                  {artisan.quartier ? ` (${artisan.quartier})` : ""}
                </span>
              </span>
            </p>

            <p className="text-[11px] font-semibold text-gray-500">
              {estDisponible ? "🟢 Disponible maintenant" : "⚪ Actuellement occupé"}
            </p>
          </div>
        </div>

        {artisan.description && (
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1 border-t border-gray-100">
            {artisan.description}
          </p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-[11px] text-gray-600">
          <div className="flex items-center gap-1.5 bg-gray-50 rounded-xl px-2.5 py-2">
            <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
            <span className="truncate font-semibold">Zone : {artisan.commune || "Tout Abidjan"}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-50 rounded-xl px-2.5 py-2">
            <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate font-semibold">Réponse rapide</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center gap-1.5 bg-gray-50 rounded-xl px-2.5 py-2">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="truncate font-semibold">
              {artisan.verifie ? "Identité vérifiée" : "Devis gratuit"}
            </span>
          </div>
        </div>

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
      </div>

      {realisations.length > 0 && (
        <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-3">
          <h2 className="text-sm sm:text-base font-black text-gray-900 flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-orange-700" />
            <span>Réalisations ({realisations.length})</span>
          </h2>
          <GalerieRealisationsLightbox photos={realisations} nomArtisan={artisan.name} />
        </section>
      )}

      <SectionAvisArtisan
        artisanId={artisan.id}
        artisanUserId={artisan.user_id}
        avisInitiaux={avisListe}
      />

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
              Tout voir →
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

      {lienWaDirect && (
        <div className="sm:hidden fixed bottom-16 inset-x-3 z-30">
          <a
            href={lienWaDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold text-xs py-3 px-4 rounded-2xl shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Contacter {artisan.name} sur WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
}