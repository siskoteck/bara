"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { METIERS, COMMUNES } from "@/lib/constantes";

export interface StatsReellesBara {
  artisansVerifies: number;
  photosRealisations: number;
  avisClients: number;
}

type CodeMetier =
  | "clim"
  | "plombier"
  | "elec"
  | "serrurier"
  | "meca"
  | "menuisier"
  | "peintre"
  | "carreleur";

function PictogrammeMetierBara({ code, className = "w-4 h-4" }: { code: CodeMetier; className?: string }) {
  switch (code) {
    case "plombier":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <path d="M4 10h10v4H4z" />
          <path d="M14 12h4a2 2 0 0 1 2 2v4" />
          <path d="M9 6v4M6 6h6" />
        </svg>
      );
    case "elec":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <path d="M13 2L5 14h6l-1 8 9-12h-6l0-8z" />
        </svg>
      );
    case "clim":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <rect x="3" y="5" width="18" height="8" rx="1" />
          <path d="M7 10h10M7 17c0 1.5-1 2.5-1 3M12 17c0 1.5-1 2.5-1 3M17 17c0 1.5-1 2.5-1 3" />
        </svg>
      );
    case "menuisier":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <path d="M3 15l12-12 4 4-12 12H3v-4z" />
          <path d="M12 6l4 4" />
        </svg>
      );
    case "peintre":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <rect x="4" y="4" width="13" height="5" />
          <path d="M17 6.5h3v5.5h-8v8" />
        </svg>
      );
    case "carreleur":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <rect x="3" y="3" width="18" height="18" />
          <path d="M12 3v18M3 12h18" />
        </svg>
      );
    case "meca":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2-2 2.2-2.2z" />
        </svg>
      );
    case "serrurier":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className}>
          <circle cx="8" cy="12" r="4" />
          <path d="M12 12h9M17 12v3M20 12v4" />
        </svg>
      );
  }
}

const URGENCES_RAPIDES: { label: string; metier: string; code: CodeMetier }[] = [
  { label: "Clim / Split", metier: "Climatisation / Froid", code: "clim" },
  { label: "Fuite d'eau", metier: "Plombier", code: "plombier" },
  { label: "Panne élec", metier: "Électricien", code: "elec" },
  { label: "Serrure", metier: "Serrurier / Ferronnier / Soudeur", code: "serrurier" },
  { label: "Mécanique", metier: "Mécanicien auto", code: "meca" },
];

const METIERS_VITRINE: { titre: string; desc: string; tarif: string; code: CodeMetier }[] = [
  { titre: "Plombier", desc: "Fuites, sanitaires", tarif: "Dès 5 000 FCFA", code: "plombier" },
  { titre: "Électricien", desc: "Pannes, tableaux", tarif: "Dès 5 000 FCFA", code: "elec" },
  { titre: "Climatisation / Froid", desc: "Entretien split, gaz", tarif: "Dès 10 000 FCFA", code: "clim" },
  { titre: "Menuisier bois", desc: "Portes, placards", tarif: "Sur devis", code: "menuisier" },
  { titre: "Peintre en bâtiment", desc: "Intérieur, façade", tarif: "Sur devis", code: "peintre" },
  { titre: "Carreleur", desc: "Sol, salle de bain", tarif: "Sur devis", code: "carreleur" },
  { titre: "Mécanicien auto", desc: "Diagnostic, entretien", tarif: "Dès 10 000 FCFA", code: "meca" },
  { titre: "Serrurier / Ferronnier / Soudeur", desc: "Portails, serrures", tarif: "Dès 5 000 FCFA", code: "serrurier" },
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
      <section className="bg-[#F7F7F5] dark:bg-[#0f1523] pt-6 pb-8 px-4 border-b border-stone-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400 mb-2">
            L&apos;annuaire des vrais artisans d&apos;Abidjan · 13 communes
          </p>

          <h1 className="text-2xl sm:text-4xl font-black text-[#1C1917] dark:text-slate-100 tracking-tight leading-snug">
            Trouvez un artisan fiable à Abidjan
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] dark:text-slate-300 mt-2 max-w-2xl leading-relaxed font-normal">
            Des artisans à Abidjan, avec badge pour les profils vérifiés. Contact direct sur WhatsApp, sans intermédiaire.
          </p>
          <form
            onSubmit={lancerRecherche}
            className="mt-5 bg-white dark:bg-[#111827] p-2 sm:p-2.5 rounded-xl border border-stone-300 dark:border-slate-700 grid grid-cols-1 md:grid-cols-12 gap-2"
          >
            <div className="md:col-span-5 relative flex items-center">
              <label htmlFor="bara-hero-metier" className="sr-only">
                Quel métier recherchez-vous ?
              </label>
              <select
                id="bara-hero-metier"
                value={metierChoisi}
                onChange={(e) => setMetierChoisi(e.target.value)}
                className="w-full px-3.5 py-3 rounded-lg bg-[#F7F7F5] dark:bg-[#1e293b] border border-stone-200 dark:border-slate-700 text-sm font-medium text-[#1C1917] dark:text-slate-100 focus:outline-none focus:border-[#C2410C]"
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
              <label htmlFor="bara-hero-commune" className="sr-only">
                Dans quelle commune ?
              </label>
              <select
                id="bara-hero-commune"
                value={communeChoisie}
                onChange={(e) => setCommuneChoisie(e.target.value)}
                className="w-full px-3.5 py-3 rounded-lg bg-[#F7F7F5] dark:bg-[#1e293b] border border-stone-200 dark:border-slate-700 text-sm font-medium text-[#1C1917] dark:text-slate-100 focus:outline-none focus:border-[#C2410C]"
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
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#57534E] dark:text-slate-300 mr-1">
              Dépannage :
            </span>
            {URGENCES_RAPIDES.map((u) => (
              <Link
                key={u.label}
                href={`/artisans?metier=${encodeURIComponent(u.metier)}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white dark:bg-[#111827] border border-stone-300 dark:border-slate-700 hover:border-[#C2410C] text-[#1C1917] dark:text-slate-100 transition"
              >
                <span className="text-[#C2410C] dark:text-orange-400">
                  <PictogrammeMetierBara code={u.code} className="w-3.5 h-3.5" />
                </span>
                <span>{u.label}</span>
              </Link>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-stone-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#57534E] dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
              <span>
                <strong className="font-bold text-[#1C1917] dark:text-slate-100">{stats.artisansVerifies}</strong> profil{stats.artisansVerifies > 1 ? "s" : ""} vérifié{stats.artisansVerifies > 1 ? "s" : ""}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#C2410C] dark:bg-orange-400" />
              <span>
                <strong className="font-bold text-[#1C1917] dark:text-slate-100">{stats.photosRealisations}</strong> chantiers en photo
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
              <span>0 FCFA de commission</span>
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1C1917] dark:text-slate-100">
              Métiers les plus demandés à Abidjan
            </h2>
            <p className="text-xs text-[#57534E] dark:text-slate-300 mt-0.5 font-normal">
              Tarifs indicatifs • Choisissez une spécialité
            </p>
          </div>
          <Link
            href="/artisans"
            className="text-xs font-semibold text-[#C2410C] dark:text-orange-400 hover:underline shrink-0"
          >
            Tout l&apos;annuaire →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {METIERS_VITRINE.map((item, idx) => {
            const masqueSurMobile = !afficherTousMetiers && idx >= 6;
            return (
              <Link
                key={item.titre}
                href={`/artisans?metier=${encodeURIComponent(item.titre)}`}
                className={`group bg-white dark:bg-[#111827] hover:border-[#C2410C] dark:hover:border-orange-500 rounded-xl border border-stone-200 dark:border-slate-800 p-3 sm:p-3.5 transition flex-col justify-between ${
                  masqueSurMobile ? "hidden sm:flex" : "flex"
                }`}
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-500/15 text-[#C2410C] dark:text-orange-400 flex items-center justify-center mb-2.5">
                    <PictogrammeMetierBara code={item.code} className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[#1C1917] dark:text-slate-100 group-hover:text-[#C2410C] dark:group-hover:text-orange-400 leading-snug">
                    {item.titre}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-slate-300 mt-0.5">{item.desc}</p>
                </div>
                <span className="mt-2.5 text-xs font-medium text-[#57534E] dark:text-slate-400">
                  {item.tarif}
                </span>
              </Link>
            );
          })}
        </div>

        {METIERS_VITRINE.length > 6 && (
          <div className="mt-4 text-center sm:hidden">
            <button
              type="button"
              onClick={() => setAfficherTousMetiers((v) => !v)}
              className="inline-flex items-center justify-center bg-white dark:bg-[#111827] border border-stone-300 dark:border-slate-700 hover:border-[#C2410C] text-[#1C1917] dark:text-slate-100 font-semibold text-xs px-4 py-2 rounded-lg transition cursor-pointer"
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