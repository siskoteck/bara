"use client";
import Image from "next/image";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, MessageCircle, Lock, ThumbsUp } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { BadgeVerifie } from "@/components/BadgeVerifie";
import type { Artisan } from "@/lib/types";
import { genererLienWhatsAppArtisan } from "@/lib/utils";

interface ArtisanCardProps {
  artisan: Artisan;
  urgence?: boolean;
}

export function ArtisanCard({ artisan, urgence = false }: ArtisanCardProps) {
  const [connecte, setConnecte] = useState(false);

  useEffect(() => {
    let actif = true;
    supabase.auth.getSession().then(({ data }) => {
      if (actif) setConnecte(Boolean(data.session?.user));
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, session) => {
      if (actif) setConnecte(Boolean(session?.user));
    });
    return () => {
      actif = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const initiales = (artisan.name || "BA")
    .split(" ")
    .map((n) => n.at(0) || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const estDisponible = artisan.disponible !== false;

  return (
    <div
      className={`animate-bara-fade-up bg-white rounded-2xl border p-4 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition flex flex-col justify-between ${
        urgence
          ? "border-red-200 hover:border-red-400"
          : "border-gray-200/90 hover:border-orange-500"
      }`}
    >
      {/* En-tête compact : Avatar + Nom + Métier • Commune */}
      <Link href={`/artisans/${artisan.id}`} className="flex items-center gap-3 group">
        <div className="relative shrink-0">
          {artisan.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <Image unoptimized src={artisan.avatar_url} alt={artisan.name} width={64} height={64} className="w-12 h-12 rounded-xl object-cover border border-gray-200" />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-700 font-black text-sm flex items-center justify-center border border-orange-200">
              {initiales}
            </div>
          )}
          <span
            title={estDisponible ? "Disponible" : "Occupé"}
            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
              estDisponible ? "bg-emerald-500" : "bg-gray-400"
            }`}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="font-extrabold text-gray-900 text-sm sm:text-base group-hover:text-orange-700 transition truncate">
              {artisan.name}
            </h3>
            {artisan.verifie && <BadgeVerifie taille="sm" />}
          </div>

          <p className="text-xs text-gray-600 mt-0.5 flex items-center gap-1.5 truncate">
            <span className="font-bold text-orange-700 truncate">{artisan.metier}
            {artisan.metier === "Livreur" && (artisan as unknown as { type_vehicule?: string | null }).type_vehicule && (
              <span className="ml-1.5 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-extrabold bg-orange-50 text-orange-800 border border-orange-200">
                {(artisan as unknown as { type_vehicule?: string }).type_vehicule === "Vélo"
                  ? "🚲 Vélo"
                  : (artisan as unknown as { type_vehicule?: string }).type_vehicule === "Moto"
                  ? "🏍️ Moto"
                  : "🚗 Véhicule"}
              </span>
            )}</span>
            <span className="text-gray-300">•</span>
            <span className="inline-flex items-center gap-0.5 text-gray-500 truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">{artisan.commune || "Abidjan"}</span>
            </span>
          </p>
        </div>
      </Link>

      {/* Pied épuré : Note / Recommandations + 1 bouton d'action compact */}
      <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
        <Link
          href={`/artisans/${artisan.id}`}
          className="flex items-center gap-2.5 text-xs text-gray-500 hover:text-gray-800"
        >
          {(artisan.recommandations ?? 0) > 0 && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <ThumbsUp className="w-3 h-3" />
              <span>{artisan.recommandations}</span>
            </span>
          )}
          {!(artisan.recommandations ?? 0) && (
            <span className="text-xs font-semibold text-gray-400 hover:text-orange-700">
              Voir la fiche →
            </span>
          )}
        </Link>

        {connecte ? (
          artisan.telephone && (
            <a
              href={genererLienWhatsAppArtisan(
                artisan.telephone,
                artisan.name,
                urgence
                  ? `URGENCE BARA : Bonjour ${artisan.name}, j'ai besoin d'une intervention rapide (${artisan.metier}).`
                  : undefined
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold py-1.5 px-3.5 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 text-white transition shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          )
        ) : (
          <Link
            href={`/auth/login?redirect=/artisans/${artisan.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold py-1.5 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 transition"
          >
            <Lock className="w-3 h-3" />
            <span>Contacter</span>
          </Link>
        )}
      </div>
    </div>
  );
}