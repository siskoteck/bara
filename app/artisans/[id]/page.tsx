import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { MapPin, Wrench, Star, Clock, ArrowLeft, ThumbsUp, Camera } from "lucide-react";
import { BadgeVerifie } from "@/components/BadgeVerifie";
import { ArtisanProfilActions } from "@/components/artisans/ArtisanProfilActions";
import { SectionAvisArtisan } from "@/components/artisans/SectionAvisArtisan";
import type { ArtisanRow, AvisRow } from "@/types/database";

const SITE_URL = "https://vercel.app";

async function chargerArtisan(id: string): Promise<{
  artisan: ArtisanRow | null;
  avisListe: AvisRow[];
}> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return { artisan: null, avisListe: [] };

  const sb = createClient(url, key);
  const [resArt, resAvis] = await Promise.all([
    sb.from("artisans").select("*").eq("id", id).maybeSingle(),
    sb
      .from("avis")
      .select("*")
      .eq("artisan_id", id)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return {
    artisan: (resArt.data as ArtisanRow | null) ?? null,
    avisListe: (resAvis.data as AvisRow[]) || [],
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
  const { artisan, avisListe } = await chargerArtisan(id);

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
  const realisations = Array.isArray(artisan.realisations)
    ? artisan.realisations.filter((u): u is string => typeof u === "string" && u.trim().length > 0)
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href="/artisans"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-600 hover:text-orange-700"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Retour à tous les artisans</span>
      </Link>

      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          {artisan.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={artisan.avatar_url}
              alt={artisan.name}
              className="w-24 h-24 rounded-3xl object-cover border border-gray-200 shrink-0"
            />
          ) : (
            <div className="w-24 h-24 rounded-3xl bg-orange-100 text-orange-700 font-black text-3xl flex items-center justify-center border border-orange-200 shrink-0">
              {initiales}
            </div>
          )}

          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
                {artisan.name}
              </h1>
              {artisan.verifie && <BadgeVerifie />}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-semibold text-gray-700">
              <span className="inline-flex items-center gap-1.5 text-orange-700 font-extrabold">
                <Wrench className="w-4 h-4" />
                <span>{artisan.metier}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>
                  {artisan.commune || "Abidjan"}
                  {artisan.quartier ? ` (${artisan.quartier})` : ""}
                </span>
              </span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                  estDisponible
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{estDisponible ? "Disponible" : "Occupé"}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-600 pt-1">
              {(artisan.note ?? 0) > 0 && (
                <span className="inline-flex items-center gap-1 text-amber-700">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>
                    {Number(artisan.note).toFixed(1)} / 5 ({artisan.avis || 0} avis)
                  </span>
                </span>
              )}
              {(artisan.recommandations ?? 0) > 0 && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{artisan.recommandations} recommandation(s)</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {artisan.description && (
          <div className="bg-gray-50 rounded-2xl p-4 text-sm text-gray-700 leading-relaxed">
            {artisan.description}
          </div>
        )}

        <ArtisanProfilActions
          artisanId={artisan.id}
          artisanUserId={artisan.user_id}
          recommandationsInitiales={artisan.recommandations ?? 0}
          artisanName={artisan.name}
          artisanMetier={artisan.metier}
          artisanCommune={artisan.commune || "Abidjan"}
          telephone={artisan.telephone}
        />
      </div>

      {realisations.length > 0 && (
        <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
            <Camera className="w-5 h-5 text-orange-700" />
            <span>Photos de réalisations ({realisations.length})</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {realisations.map((url, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={idx}
                src={url}
                alt={`Réalisation ${idx + 1} de ${artisan.name}`}
                className="w-full h-44 rounded-2xl object-cover border border-gray-200"
              />
            ))}
          </div>
        </section>
      )}

      {avisListe.length > 0 && (
        <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            <span>Avis clients ({avisListe.length})</span>
          </h2>
          <div className="space-y-3">
            {avisListe.map((av) => (
              <div
                key={av.id}
                className="border border-gray-100 bg-gray-50 rounded-2xl p-4 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-gray-900">
                    {av.auteur || "Client BARA"}
                  </span>
                  <span className="text-xs font-extrabold text-amber-700">
                    {av.note} / 5 ★
                  </span>
                </div>
                <p className="text-sm text-gray-700">{av.commentaire}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}