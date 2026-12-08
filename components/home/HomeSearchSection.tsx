"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  MapPin,
  ShieldCheck,
  Camera,
  Droplets,
  Zap,
  Snowflake,
  Hammer,
  Paintbrush,
  Car,
  KeyRound,
  LayoutGrid,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { METIERS, COMMUNES } from "@/lib/constantes";

export interface StatsReellesBara {
  artisansVerifies: number;
  photosRealisations: number;
  avisClients: number;
}

const URGENCES_RAPIDES = [
  { label: "Clim / Split", metier: "Climatisation / Froid", icon: Snowflake },
  { label: "Fuite d'eau", metier: "Plombier", icon: Droplets },
  { label: "Panne élec", metier: "Électricien", icon: Zap },
  { label: "Serrure", metier: "Serrurier / Ferronnier / Soudeur", icon: KeyRound },
  { label: "Mécanique", metier: "Mécanicien auto", icon: Car },
];

const METIERS_VITRINE = [
  { titre: "Plombier", desc: "Fuites, sanitaires", tarif: "Dès 5 000 FCFA", icon: Droplets },
  { titre: "Électricien", desc: "Pannes, tableaux", tarif: "Dès 5 000 FCFA", icon: Zap },
  { titre: "Climatisation / Froid", desc: "Entretien split, gaz", tarif: "Dès 10 000 FCFA", icon: Snowflake },
  { titre: "Menuisier bois", desc: "Portes, placards", tarif: "Sur devis", icon: Hammer },
  { titre: "Peintre en bâtiment", desc: "Intérieur, façade", tarif: "Sur devis", icon: Paintbrush },
  { titre: "Carreleur", desc: "Sol, salle de bain", tarif: "Sur devis", icon: LayoutGrid },
  { titre: "Mécanicien auto", desc: "Diagnostic, entretien", tarif: "Dès 10 000 FCFA", icon: Car },
  { titre: "Serrurier / Ferronnier / Soudeur", desc: "Portails, serrures", tarif: "Dès 5 000 FCFA", icon: KeyRound },
];

export function HomeSearchSection({ stats }: { stats: StatsReellesBara }) {
  const router = useRouter();
  const [metierChoisi, setMetierChoisi] = useState("");
  const [communeChoisie, setCommuneChoisie] = useState("");
  const [afficherTousMetiers, setAfficherTousMetiers] = useState(false);

  function lancerRecherche(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (metierChoisi) params.set("metier", metierChoisi);
    if (communeChoisie) params.set("commune", communeChoisie);
    const qs = params.toString();
    router.push(qs ? `/artisans?${qs}` : "/artisans");
  }

  return (
    <>
      <section className="bg-[#F7F7F5] pt-6 pb-8 px-4 border-b border-stone-200">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] mb-2">
            L&apos;annuaire des vrais artisans d&apos;Abidjan · 13 communes
          </p>

          <h1 className="text-2xl sm:text-4xl font-black text-[#1C1917] tracking-tight leading-snug">
            Trouvez un artisan fiable à Abidjan
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] mt-2 max-w-2xl leading-relaxed font-normal">
            Des artisans à Abidjan, avec badge pour les profils vérifiés. Contact direct sur WhatsApp, sans intermédiaire.
          </p>

          <form
            onSubmit={lancerRecherche}
            className="mt-5 bg-white p-2 sm:p-2.5 rounded-xl border border-stone-300 grid grid-cols-1 md:grid-cols-12 gap-2"
          >
            <div className="md:col-span-5 relative flex items-center">
              <Search className="w-4 h-4 text-[#C2410C] absolute left-3 pointer-events-none" />
              <label htmlFor="bara-hero-metier" className="sr-only">
                Quel métier recherchez-vous ?
              </label>
              <select
                id="bara-hero-metier"
                value={metierChoisi}
                onChange={(e) => setMetierChoisi(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-lg bg-[#F7F7F5] border border-stone-200 text-sm font-medium text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
              >
                <option value="">Quel métier recherchez-vous ?</option>
                {METIERS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-4 relative flex items-center">
              <MapPin className="w-4 h-4 text-[#C2410C] absolute left-3 pointer-events-none" />
              <label htmlFor="bara-hero-commune" className="sr-only">
                Dans quelle commune ?
              </label>
              <select
                id="bara-hero-commune"
                value={communeChoisie}
                onChange={(e) => setCommuneChoisie(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-lg bg-[#F7F7F5] border border-stone-200 text-sm font-medium text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
              >
                <option value="">Toutes les communes d&apos;Abidjan</option>
                {COMMUNES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="md:col-span-3 bg-[#C2410C] hover:bg-[#EA580C] text-white font-bold text-sm py-3 px-4 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Rechercher</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#57534E] mr-1">
              Dépannage :
            </span>
            {URGENCES_RAPIDES.map((u) => {
              const Icone = u.icon;
              return (
                <Link
                  key={u.label}
                  href={`/artisans?metier=${encodeURIComponent(u.metier)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-stone-300 hover:border-[#C2410C] text-[#1C1917] transition"
                >
                  <Icone className="w-3.5 h-3.5 text-[#C2410C]" />
                  <span>{u.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-stone-200/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#57534E]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#047857]" />
              <span>
                <strong className="font-bold text-[#1C1917]">{stats.artisansVerifies}</strong> profil{stats.artisansVerifies > 1 ? "s" : ""} vérifié{stats.artisansVerifies > 1 ? "s" : ""}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Camera className="w-4 h-4 text-[#C2410C]" />
              <span>
                <strong className="font-bold text-[#1C1917]">{stats.photosRealisations}</strong> chantiers en photo
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#047857]" />
              <span>0 FCFA de commission</span>
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1C1917]">
              Métiers les plus demandés à Abidjan
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5 font-normal">
              Tarifs indicatifs • Choisissez une spécialité
            </p>
          </div>
          <Link
            href="/artisans"
            className="text-xs font-semibold text-[#C2410C] hover:underline shrink-0"
          >
            Tout l&apos;annuaire →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {METIERS_VITRINE.map((item, idx) => {
            const Icone = item.icon;
            const masqueSurMobile = !afficherTousMetiers && idx >= 6;
            return (
              <Link
                key={item.titre}
                href={`/artisans?metier=${encodeURIComponent(item.titre)}`}
                className={`group bg-white hover:border-[#C2410C] rounded-xl border border-stone-200 p-3 sm:p-3.5 transition flex-col justify-between ${
                  masqueSurMobile ? "hidden sm:flex" : "flex"
                }`}
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#C2410C] flex items-center justify-center mb-2.5">
                    <Icone className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[#1C1917] group-hover:text-[#C2410C] leading-snug">
                    {item.titre}
                  </h3>
                  <p className="text-xs text-[#57534E] mt-0.5">{item.desc}</p>
                </div>
                <span className="mt-2.5 text-xs font-medium text-[#57534E]">
                  {item.tarif}
                </span>
              </Link>
            );
          })}
        </div>

        {METIERS_VITRINE.length > 6 && (
          <div className="mt-3.5 text-center sm:hidden">
            <button
              type="button"
              onClick={() => setAfficherTousMetiers((v) => !v)}
              className="inline-flex items-center justify-center bg-white border border-stone-300 hover:border-[#C2410C] text-[#1C1917] font-semibold text-xs px-4 py-2 rounded-lg transition cursor-pointer"
            >
              {afficherTousMetiers
                ? "Réduire les métiers"
                : `Voir tous les métiers (${METIERS_VITRINE.length})`}
            </button>
          </div>
        )}
      </section>
    </>
  );
}