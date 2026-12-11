"use client";
import { formaterNomPropre } from "@/lib/utils";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, MapPin, Star, MessageCircle, Camera } from "lucide-react";
import { supabase } from "@/lib/supabase";

export interface ArtisanRecommande {
  id: string | number;
  name: string;
  metier: string;
  commune: string | null;
  quartier?: string | null;
  telephone: string | null;
  disponible: boolean | null;
  note?: number | null;
  avis?: number | null;
  avatar_url?: string | null;
  verifie?: boolean | null;
  realisations?: string[] | string | null;
}

function estUrlImage(u: string): boolean {
  const propre = u.split("?")[0].toLowerCase().trim();
  if (!propre) return false;
  if (/\.(mp4|webm|mov|avi|mkv|m4v|3gp)$/.test(propre)) return false;
  return true;
}

function extrairePhotos(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.filter((x): x is string => typeof x === "string" && estUrlImage(x));
  }
  if (typeof val === "string" && val.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed.filter((x): x is string => typeof x === "string" && estUrlImage(x));
      }
    } catch {}
  }
  return [];
}

export function ArtisansRecommandes({
  artisansInitiaux = [],
}: {
  artisansInitiaux?: ArtisanRecommande[];
}) {
  const [artisans, setArtisans] = useState<ArtisanRecommande[]>(artisansInitiaux);

  useEffect(() => {
    supabase
      .from("artisans_publics")
      .select("*")
      .order("verifie", { ascending: false })
      .limit(12)
      .then(({ data }) => {
        if (Array.isArray(data) && data.length > 0) {
          const tries = [...data].sort((a, b) => {
            const nbA = extrairePhotos(a.realisations).length;
            const nbB = extrairePhotos(b.realisations).length;
            if (nbB !== nbA) return nbB - nbA;
            return (b.verifie ? 1 : 0) - (a.verifie ? 1 : 0);
          });
          setArtisans(
            tries.slice(0, 6).map((r) => ({
              ...r,
              disponible: r.disponible ?? null,
              telephone: null,
            })) as ArtisanRecommande[]
          );
        }
      });
  }, []);

  if (!artisans || artisans.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 pt-6 pb-8">
      <div className="flex items-end justify-between gap-2 mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
            Annuaire terrain · Abidjan
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#1F2937] dark:text-slate-100 mt-0.5">
            Artisans et chantiers à Abidjan
          </h2>
        </div>
        <Link
          href="/artisans"
          className="text-xs font-semibold text-[#C2410C] dark:text-orange-400 hover:underline shrink-0"
        >
          Voir tous →
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {artisans.map((artisan) => {
          const initiales = (artisan.name || "A")
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          const photos = extrairePhotos(artisan.realisations).slice(0, 3);

          const nbAvis = typeof artisan.avis === "number" && artisan.avis > 0 ? artisan.avis : 0;
          const noteVal =
            nbAvis > 0 && typeof artisan.note === "number" && artisan.note > 0
              ? artisan.note.toFixed(1)
              : null;

          return (
            <article
              key={artisan.id}
              className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 hover:border-[#C2410C] dark:hover:border-orange-500 p-4 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="relative shrink-0">
                    {artisan.avatar_url ? (
                      <Image
                        unoptimized
                        src={artisan.avatar_url}
                        alt={formaterNomPropre(artisan.name)}
                        width={56}
                        height={56}
                        className="w-13 h-13 rounded-lg object-cover border border-gray-200 dark:border-slate-700"
                      />
                    ) : (
                      <div className="w-13 h-13 rounded-lg bg-stone-100 dark:bg-slate-800 text-[#C2410C] dark:text-orange-400 font-bold text-sm flex items-center justify-center border border-gray-200 dark:border-slate-700">
                        {initiales}
                      </div>
                    )}
                    {artisan.disponible === true && (
                      <span
                        title="Disponible maintenant"
                        className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#047857] border-2 border-white dark:border-[#111827]"
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-slate-100 truncate">
                        {formaterNomPropre(artisan.name)}
                      </h3>
                      {artisan.verifie && (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Vérifié</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-[#C2410C] dark:text-orange-400 mt-0.5 truncate">
                      {artisan.metier}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[#57534E] dark:text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#57534E] dark:text-slate-400" />
                        <span>
                          {artisan.commune || "Abidjan"}
                          {artisan.quartier ? ` · ${artisan.quartier}` : ""}
                        </span>
                      </span>
                      {noteVal && (
                        <span className="inline-flex items-center gap-1 font-medium text-[#57534E] dark:text-slate-300">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          <span>
                            {noteVal} ({nbAvis})
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {photos.length === 0 && (
                  <div className="mt-3.5 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#C2410C] bg-[#FFF7ED] border border-orange-200 px-2.5 py-0.5 rounded-md">
                      Nouveau sur BARA
                    </span>
                    <span className="text-[11px] text-gray-500">
                      Profil actif à Abidjan
                    </span>
                  </div>
                )}

                {photos.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-gray-100 dark:border-slate-800">
                    <p className="text-[11px] font-medium text-[#57534E] dark:text-slate-400 mb-2 inline-flex items-center gap-1">
                      <Camera className="w-3 h-3 text-[#C2410C] dark:text-orange-400" />
                      <span>Réalisations ({photos.length})</span>
                    </p>
                    <div
                      className={`grid gap-1.5 ${
                        photos.length === 1
                          ? "grid-cols-1"
                          : photos.length === 2
                          ? "grid-cols-2"
                          : "grid-cols-3"
                      }`}
                    >
                      {photos.map((photoUrl, idx) => (
                        <Link
                          key={idx}
                          href={`/artisans/${artisan.id}`}
                          className="h-16 w-full rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 bg-stone-100 dark:bg-slate-800 block"
                        >
                          <Image
                            unoptimized
                            src={photoUrl}
                            alt={`Chantier ${formaterNomPropre(artisan.name)} ${idx + 1}`}
                            width={140}
                            height={90}
                            className="w-full h-16 object-cover hover:opacity-90 transition"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3.5 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <Link
                  href={`/artisans/${artisan.id}`}
                  className="text-xs font-medium text-[#57534E] dark:text-slate-300 hover:text-[#C2410C] dark:hover:text-orange-400 transition"
                >
                  Voir la fiche →
                </Link>

                <Link
                  href={`/artisans/${artisan.id}#contact`}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#047857] hover:bg-[#059669] text-white font-semibold text-xs py-1.5 px-3.5 rounded-lg transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}