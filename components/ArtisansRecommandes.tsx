"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, MapPin, Star, MessageCircle, ArrowRight, Camera } from "lucide-react";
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
      .from("artisans_publics").select("*")
      .order("verifie", { ascending: false })
      .limit(12)
      .then(({ data }) => {
        if (Array.isArray(data) && data.length > 0) {
          // Trier pour mettre en avant les artisans qui ont des réalisations en photo
          const tries = [...data].sort((a, b) => {
            const nbA = extrairePhotos(a.realisations).length;
            const nbB = extrairePhotos(b.realisations).length;
            if (nbB !== nbA) return nbB - nbA;
            return (b.verifie ? 1 : 0) - (a.verifie ? 1 : 0);
          });
          setArtisans(tries.slice(0, 6).map((r) => ({ ...r, disponible: true, telephone: null })) as ArtisanRecommande[]);
        }
      });
  }, []);

  if (!artisans || artisans.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 pt-6 pb-8">
      <div className="flex items-end justify-between gap-2 mb-5">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-700">
            Sélection de confiance
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">
            Artisans vérifiés près de chez vous
          </h2>
        </div>
        <Link
          href="/artisans"
          className="text-xs sm:text-sm font-extrabold text-orange-700 hover:underline shrink-0"
        >
          Voir tous →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {artisans.map((artisan) => {
          const initiales = (artisan.name || "A")
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          const photos = extrairePhotos(artisan.realisations).slice(0, 3);

          const noteVal =
            typeof artisan.note === "number" && artisan.note > 0
              ? artisan.note.toFixed(1)
              : "5.0";
          const nbAvis = typeof artisan.avis === "number" ? artisan.avis : 0;

          return (
            <article
              key={artisan.id}
              className="bg-white rounded-3xl border border-gray-200 hover:border-orange-300 p-5 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="relative shrink-0">
                    {artisan.avatar_url ? (
                      <Image
                        unoptimized
                        src={artisan.avatar_url}
                        alt={artisan.name}
                        width={60}
                        height={60}
                        className="w-15 h-15 rounded-2xl object-cover border border-gray-200"
                      />
                    ) : (
                      <div className="w-15 h-15 rounded-2xl bg-orange-100 text-orange-800 font-black text-base flex items-center justify-center border border-orange-200">
                        {initiales}
                      </div>
                    )}
                    {artisan.disponible !== false && (
                      <span
                        title="Disponible maintenant"
                        className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white"
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <h3 className="text-base font-extrabold text-gray-900 truncate">
                        {artisan.name}
                      </h3>
                      {artisan.verifie && (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Vérifié</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-bold text-orange-700 mt-0.5 truncate">
                      {artisan.metier}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 mt-1.5 text-xs text-gray-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-500" />
                        <span>
                          {artisan.commune || "Abidjan"}
                          {artisan.quartier ? ` • ${artisan.quartier}` : ""}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        <span>
                          {noteVal} {nbAvis > 0 ? `(${nbAvis})` : ""}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {photos.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5 text-orange-700" />
                      <span>Réalisations récentes ({photos.length})</span>
                    </p>
                    <div className={`grid gap-2 ${photos.length === 1 ? "grid-cols-1" : photos.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
                      {photos.map((photoUrl, idx) => (
                        <Link
                          key={idx}
                          href={`/artisans/${artisan.id}`}
                          className="h-16 w-full rounded-xl overflow-hidden border border-gray-200 bg-gray-100 block"
                        >
                          <Image
                            unoptimized
                            src={photoUrl}
                            alt={`Chantier ${artisan.name} ${idx + 1}`}
                            width={140}
                            height={90}
                            className="w-full h-16 object-cover hover:scale-105 transition"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2">
                <Link
                  href={`/artisans/${artisan.id}`}
                  className="inline-flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-xs py-2.5 px-3 rounded-xl transition"
                >
                  <span>Voir la fiche</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/artisans/${artisan.id}#contact`}
                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs py-2.5 px-3 rounded-xl transition shadow-2xs"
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