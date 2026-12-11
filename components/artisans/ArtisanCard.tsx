"use client";
import { formaterNomPropre } from "@/lib/utils";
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

  const estDisponible = artisan.disponible === true;

  return (
    <div
      className={`bg-white rounded-xl border p-3.5 transition flex flex-col justify-between ${
        urgence
          ? "border-[#B91C1C]/40 hover:border-[#B91C1C]"
          : "border-gray-200 hover:border-[#C2410C]"
      }`}
    >
      <Link href={`/artisans/${artisan.id}`} className="flex items-center gap-3 group">
        <div className="relative shrink-0">
          {artisan.avatar_url ? (
            <Image
              unoptimized
              src={artisan.avatar_url}
              alt={formaterNomPropre(artisan.name)}
              width={64}
              height={64}
              className="w-12 h-12 rounded-lg object-cover border border-gray-200"
            />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-stone-100 text-[#C2410C] font-bold text-sm flex items-center justify-center border border-gray-200">
              {initiales}
            </div>
          )}
          <span
            title={estDisponible ? "Disponible" : artisan.disponible === false ? "Indisponible" : "Disponibilité non renseignée"}
            className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${
              estDisponible ? "bg-[#047857]" : "bg-stone-400"
            }`}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="font-bold text-[#1F2937] text-sm sm:text-base group-hover:text-[#C2410C] transition truncate">
              {formaterNomPropre(artisan.name)}
            </h3>
            {artisan.verifie && <BadgeVerifie taille="sm" />}
          </div>

          <p className="text-xs text-[#57534E] mt-0.5 flex items-center gap-1.5 truncate font-normal">
            <span className="font-semibold text-[#C2410C] truncate">
              {artisan.metier}
              {artisan.metier === "Livreur" &&
                (artisan as unknown as { type_vehicule?: string | null }).type_vehicule && (
                  <span className="ml-1.5 text-[11px] font-medium text-[#57534E]">
                    ({(artisan as unknown as { type_vehicule?: string }).type_vehicule})
                  </span>
                )}
            </span>
            <span className="text-stone-300">•</span>
            <span className="inline-flex items-center gap-0.5 text-[#57534E] truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">{artisan.commune || "Abidjan"}</span>
            </span>
          </p>
        </div>
      </Link>

      <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
        <Link
          href={`/artisans/${artisan.id}`}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] hover:text-[#C2410C] transition"
        >
          {(artisan.recommandations ?? 0) > 0 && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
              <ThumbsUp className="w-3 h-3" />
              <span>{artisan.recommandations}</span>
            </span>
          )}
          <span>Voir la fiche →</span>
        </Link>

        {connecte ? (
          artisan.telephone && (
            <a
              href={genererLienWhatsAppArtisan(
                artisan.telephone,
                artisan.name,
                urgence
                  ? `URGENCE BARA : Bonjour ${formaterNomPropre(artisan.name)}, j'ai besoin d'une intervention rapide (${artisan.metier}).`
                  : undefined
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3 rounded-lg bg-[#047857] hover:bg-[#059669] text-white transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          )
        ) : (
          <Link
            href={`/auth/login?redirect=/artisans/${artisan.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold py-1.5 px-3 rounded-lg bg-[#C2410C] hover:bg-[#EA580C] text-white transition"
          >
            <Lock className="w-3 h-3" />
            <span>Contacter</span>
          </Link>
        )}
      </div>
    </div>
  );
}