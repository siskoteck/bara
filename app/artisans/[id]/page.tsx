import { SITE_URL } from "@/lib/siteUrl";
import { formaterNomPropre, extraireInfosPro } from "@/lib/utils";
import { SUPABASE_PUBLIC_KEY } from "@/lib/supabaseConfig";
import Image from "next/image";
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
import { PartageSecuriteProche } from "@/components/PartageSecuriteProche";
import { EnvoyerDemandeArtisan } from "@/components/artisans/EnvoyerDemandeArtisan";
import { GalerieRealisationsLightbox } from "@/components/artisans/GalerieRealisationsLightbox";
import { SectionAvisArtisan } from "@/components/artisans/SectionAvisArtisan";
import type { ArtisanRow, AvisRow } from "@/types/database";


async function chargerArtisan(id: string): Promise<{
  artisan: ArtisanRow | null;
  avisListe: AvisRow[];
  similaires: ArtisanRow[];
}> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    SUPABASE_PUBLIC_KEY;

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
  const titre = `${formaterNomPropre(artisan.name)} - ${artisan.metier} à ${communeTxt} | BARA Abidjan`;
  const desc =
    artisan.description?.trim().slice(0, 155) ||
    `Contactez ${formaterNomPropre(artisan.name)}, ${artisan.metier} à ${communeTxt} sur BARA Abidjan. Intervention rapide et devis direct sur WhatsApp.`;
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
  const estNouveau =
    Date.now() - new Date(artisan.created_at).getTime() < 30 * 24 * 60 * 60 * 1000;

  let telWa = (artisan.telephone || "").replace(/\D/g, "");
  if (telWa.length === 10 && telWa.startsWith("0")) telWa = "225" + telWa;
  const messagePreRempli = `Bonjour, je vous contacte via BARA pour un besoin en ${artisan.metier} à ${artisan.commune || "Abidjan"}.`;
  const lienWaDirect = telWa
    ? `https://wa.me/${telWa}?text=${encodeURIComponent(messagePreRempli)}`
    : null;

  const rawRealisations: unknown = artisan.realisations;
  const realisations: string[] = Array.isArray(rawRealisations)
    ? rawRealisations.filter((u): u is string => typeof u === "string" && u.trim().length > 0)
    : [];

  const infosPro = extraireInfosPro(artisan.description);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: artisan.name,
    description: infosPro.texteLibre || `${artisan.metier} à ${artisan.commune || "Abidjan"}`,
    image: [
      ...(artisan.avatar_url ? [artisan.avatar_url] : []),
      ...realisations.filter((u) => !/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u)),
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: artisan.commune || "Abidjan",
      addressRegion: "Abidjan",
      addressCountry: "CI",
    },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />


      <Link
        href="/artisans"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-orange-700"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Retour aux artisans</span>
      </Link>

      {/* 2. Hero */}
      <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            {artisan.avatar_url ? (
                            <Image unoptimized src={artisan.avatar_url}
                alt={formaterNomPropre(artisan.name)}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-gray-200" width={160} height={160} />
            ) : (
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-orange-100 text-orange-700 font-black text-2xl sm:text-3xl flex items-center justify-center border border-orange-200">
                {initiales}
              </div>
            )}
            <span
              title={estDisponible ? "En ligne" : "Occupé"}
              className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                estDisponible ? "bg-emerald-500" : "bg-gray-400"
              }`}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-black text-gray-900 truncate">
              {formaterNomPropre(artisan.name)}
            </h1>

            <p className="text-xs sm:text-sm text-gray-600 flex flex-wrap items-center gap-1.5">
              <span className="font-extrabold text-orange-700">{artisan.metier}</span>
              <span className="text-gray-300">•</span>
              <span className="inline-flex items-center gap-1 text-gray-600">
                <MapPin className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                <span>
                  {artisan.commune || "Abidjan"}
                  {artisan.quartier ? ` (${artisan.quartier})` : ""}
                </span>
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {artisan.verifie && (
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Identité contrôlée par BARA</span>
                </span>
              )}

              {estNouveau && (
                <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  <span>Nouveau sur BARA</span>
                </span>
              )}

              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  estDisponible
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    estDisponible ? "bg-emerald-500" : "bg-gray-400"
                  }`}
                />
                <span>{estDisponible ? "En ligne" : "Occupé"}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

            {/* Bloc confiance 5 secondes (C3) */}
      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className={`w-4 h-4 shrink-0 ${artisan.verifie ? "text-[#047857]" : "text-gray-400"}`} />
          <span className="font-semibold text-[#1F2937] dark:text-slate-100">
            {artisan.verifie ? "Identité contrôlée par BARA" : "Profil inscrit sur BARA"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 shrink-0 text-[#C2410C]" />
          <span className="font-semibold text-[#1F2937] dark:text-slate-100">
            {realisations.length} photo{realisations.length > 1 ? "s" : ""} de chantiers
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 shrink-0 text-[#C2410C]" />
          <span className="font-semibold text-[#1F2937] dark:text-slate-100 truncate">
            Zone : {artisan.commune || "Abidjan"}{artisan.quartier ? ` · ${artisan.quartier}` : ""}
          </span>
        </div>
      </section>

      {/* Chantiers réalisés (A3) — au-dessus du texte long */}
      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-slate-100">
            Chantiers réalisés ({realisations.length})
          </h2>
          {realisations.length > 0 && (
            <span className="text-xs text-gray-500 dark:text-slate-300">
              {artisan.metier} · {artisan.commune || "Abidjan"}
            </span>
          )}
        </div>
        {realisations.length > 0 ? (
          <GalerieRealisationsLightbox
            photos={realisations}
            nomArtisan={formaterNomPropre(artisan.name)}
            metier={artisan.metier}
            commune={artisan.commune}
            quartier={artisan.quartier}
          />
        ) : (
          <p className="text-xs sm:text-sm text-gray-600 bg-[#FFF7ED] border border-orange-200 rounded-lg p-3.5">
            Pas encore de photo. Demandez des exemples sur WhatsApp.
          </p>
        )}
      </section>

      {/* 3. À propos */}
      <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-2">
        <h2 className="text-sm sm:text-base font-black text-gray-900">À propos</h2>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          {infosPro.texteLibre ||
            `${formaterNomPropre(artisan.name)} est un professionnel spécialisé en ${artisan.metier} intervenant à ${
              artisan.commune || "Abidjan"
            } et dans les communes voisines. Travail soigné, respect des délais et devis transparent avant intervention.`}
        </p>
      </section>

      {(infosPro.specialites || infosPro.zoneIntervention || infosPro.horaires || infosPro.tarifIndicatif) && (
        <section className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 space-y-3">
          <h2 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-slate-100">
            Spécialités &amp; Conditions d&apos;intervention
          </h2>
          {infosPro.specialites && (
            <div className="flex flex-wrap gap-1.5">
              {infosPro.specialites.split(",").map((tag, i) => {
                const t = tag.trim();
                if (!t) return null;
                return (
                  <span
                    key={t + i}
                    className="text-xs font-semibold bg-[#FFF7ED] text-[#C2410C] border border-orange-200 px-2.5 py-1 rounded-md"
                  >
                    {t}
                  </span>
                );
              })}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            {infosPro.zoneIntervention && (
              <div className="rounded-lg bg-gray-50 border border-gray-200 p-2.5">
                <p className="text-gray-500 font-medium">Zone d&apos;intervention</p>
                <p className="font-bold text-[#1F2937] dark:text-slate-100 mt-0.5">{infosPro.zoneIntervention}</p>
              </div>
            )}
            {infosPro.horaires && (
              <div className="rounded-lg bg-gray-50 border border-gray-200 p-2.5">
                <p className="text-gray-500 font-medium">Horaires indicatifs</p>
                <p className="font-bold text-[#1F2937] dark:text-slate-100 mt-0.5">{infosPro.horaires}</p>
              </div>
            )}
            {infosPro.tarifIndicatif && (
              <div className="rounded-lg bg-gray-50 border border-gray-200 p-2.5">
                <p className="text-gray-500 font-medium">Tarif indicatif</p>
                <p className="font-bold text-[#047857] mt-0.5">{infosPro.tarifIndicatif}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Infos pratiques */}
      <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-sm sm:text-base font-black text-gray-900">Infos pratiques</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <MapPin className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-gray-800">Zone d&apos;intervention</p>
              <p className="text-gray-600 mt-0.5">
                {artisan.commune || "Tout Abidjan"}
                {artisan.quartier ? ` (${artisan.quartier})` : ""} et environs
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-gray-800">Horaires habituels</p>
              <p className="text-gray-600 mt-0.5">Lun – Sam • 07h30 – 19h00 (Urgences sur appel)</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <Banknote className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-gray-800">Tarifs indicatifs</p>
              <p className="text-gray-600 mt-0.5">Devis gratuit et transparent avant démarrage</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <Award className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-gray-800">Expérience & Garantie</p>
              <p className="text-gray-600 mt-0.5">
                {artisan.verifie ? "Profil contrôlé BARA Abidjan" : "Artisan local qualifié à Abidjan"}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* 5. Portfolio / Réalisations (galerie avec zoom) */}
      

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
            Discutez directement avec {formaterNomPropre(artisan.name)} sans intermédiaire ni commission.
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
          artisanName={formaterNomPropre(artisan.name)}
          artisanMetier={artisan.metier}
          artisanCommune={artisan.commune || "Abidjan"}
          telephoneArtisan={artisan.telephone}
        />

        <ArtisanProfilActions
          artisanId={artisan.id}
          artisanUserId={artisan.user_id}
          recommandationsInitiales={artisan.recommandations ?? 0}
          artisanName={formaterNomPropre(artisan.name)}
          artisanMetier={artisan.metier}
          artisanCommune={artisan.commune || "Abidjan"}
          telephone={artisan.telephone}
          hasPhone={true}
          telephone2={(artisan as unknown as { telephone_2?: string | null }).telephone_2 ?? null}
        />
        <PartageSecuriteProche
          id={artisan.id}
          nom={formaterNomPropre(artisan.name)}
          metier={artisan.metier}
          commune={artisan.commune}
          quartier={artisan.quartier}
          telephone={artisan.telephone}
          verifie={artisan.verifie}
          estConnecte={true}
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
                                    <Image unoptimized src={sim.avatar_url}
                    alt={sim.name}
                    className="w-11 h-11 rounded-xl object-cover border border-gray-200 shrink-0" width={160} height={160} />
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-700 font-black text-sm flex items-center justify-center shrink-0">
                    {(sim.name || "A").slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-gray-900 truncate">{sim.name}</p>
                  <p className="text-xs font-semibold text-orange-700 truncate">{sim.metier}</p>
                  <p className="text-xs text-gray-500 truncate">📍 {sim.commune || "Abidjan"}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}