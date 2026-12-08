"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  MapPin,
  ShieldCheck,
  Camera,
  Star,
  Droplets,
  Zap,
  Snowflake,
  Hammer,
  Paintbrush,
  Car,
  KeyRound,
  LayoutGrid,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { METIERS, COMMUNES } from "@/lib/constantes";

export interface StatsReellesBara {
  artisansVerifies: number;
  photosRealisations: number;
  avisClients: number;
}

const URGENCES_RAPIDES = [
  { label: "Clim / Split", metier: "Climatisation / Froid", icon: Snowflake, ton: "bg-cyan-50 text-cyan-800 border-cyan-200 hover:bg-cyan-100" },
  { label: "Fuite d'eau", metier: "Plombier", icon: Droplets, ton: "bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100" },
  { label: "Panne élec", metier: "Électricien", icon: Zap, ton: "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100" },
  { label: "Serrure", metier: "Serrurier / Ferronnier / Soudeur", icon: KeyRound, ton: "bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100" },
  { label: "Mécanique", metier: "Mécanicien auto", icon: Car, ton: "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100" },
];

const METIERS_VITRINE = [
  { titre: "Plombier", desc: "Fuites, sanitaires", tarif: "Dès 5 000 FCFA", icon: Droplets, badge: "bg-blue-100 text-blue-700" },
  { titre: "Électricien", desc: "Pannes, tableaux", tarif: "Dès 5 000 FCFA", icon: Zap, badge: "bg-amber-100 text-amber-700" },
  { titre: "Climatisation / Froid", desc: "Entretien split, gaz", tarif: "Dès 10 000 FCFA", icon: Snowflake, badge: "bg-cyan-100 text-cyan-700" },
  { titre: "Menuisier bois", desc: "Portes, placards", tarif: "Sur devis", icon: Hammer, badge: "bg-orange-100 text-orange-700" },
  { titre: "Peintre en bâtiment", desc: "Intérieur, façade", tarif: "Sur devis", icon: Paintbrush, badge: "bg-purple-100 text-purple-700" },
  { titre: "Carreleur", desc: "Sol, salle de bain", tarif: "Sur devis", icon: LayoutGrid, badge: "bg-teal-100 text-teal-700" },
  { titre: "Mécanicien auto", desc: "Diagnostic, entretien", tarif: "Dès 10 000 FCFA", icon: Car, badge: "bg-emerald-100 text-emerald-700" },
  { titre: "Serrurier / Ferronnier / Soudeur", desc: "Portails, serrures", tarif: "Dès 5 000 FCFA", icon: KeyRound, badge: "bg-rose-100 text-rose-700" },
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
      <section className="bg-gradient-to-b from-orange-50/90 via-white to-gray-50/40 pt-6 pb-10 px-4 border-b border-orange-100/80">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-white border border-orange-200 text-orange-800 text-xs font-extrabold px-3 py-1 rounded-full shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-orange-700" />
              <span>District d&apos;Abidjan • 13 Communes • Contact WhatsApp Direct</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight leading-tight">
            Un artisan de confiance{" "}
            <span className="text-orange-700">près de chez vous</span>, en 2 minutes.
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-2.5 max-w-2xl leading-relaxed">
            Des artisans à Abidjan, avec badge pour les profils vérifiés. Discutez gratuitement sur WhatsApp, sans aucun intermédiaire.
          </p>

          <form
            onSubmit={lancerRecherche}
            className="mt-6 bg-white p-2.5 sm:p-3 rounded-3xl border border-gray-200 shadow-lg shadow-orange-950/5 grid grid-cols-1 md:grid-cols-12 gap-2.5"
          >
            <div className="md:col-span-5 relative flex items-center">
              <Search className="w-4 h-4 text-orange-700 absolute left-3.5 pointer-events-none" />
              <label htmlFor="bara-hero-metier" className="sr-only">
                Quel métier recherchez-vous ?
              </label>
              <select
                id="bara-hero-metier"
                value={metierChoisi}
                onChange={(e) => setMetierChoisi(e.target.value)}
                className="w-full pl-10 pr-3 py-3.5 rounded-2xl bg-gray-50 hover:bg-gray-100/80 border border-gray-200 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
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
              <MapPin className="w-4 h-4 text-orange-700 absolute left-3.5 pointer-events-none" />
              <label htmlFor="bara-hero-commune" className="sr-only">
                Dans quelle commune ?
              </label>
              <select
                id="bara-hero-commune"
                value={communeChoisie}
                onChange={(e) => setCommuneChoisie(e.target.value)}
                className="w-full pl-10 pr-3 py-3.5 rounded-2xl bg-gray-50 hover:bg-gray-100/80 border border-gray-200 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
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
              className="md:col-span-3 bg-orange-700 hover:bg-orange-800 text-white font-extrabold text-sm py-3.5 px-5 rounded-2xl transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Rechercher</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-600 mr-1">Urgences :</span>
            {URGENCES_RAPIDES.map((u) => {
              const Icone = u.icon;
              return (
                <Link
                  key={u.label}
                  href={`/artisans?metier=${encodeURIComponent(u.metier)}`}
                  className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition ${u.ton}`}
                >
                  <Icone className="w-3.5 h-3.5" />
                  <span>{u.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl">
            <div className="bg-white rounded-2xl border border-gray-200/90 p-2.5 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-gray-900 leading-none">
                  {stats.artisansVerifies} vérifiés
                </p>
                <p className="text-[11px] sm:text-xs text-gray-600 mt-1 leading-tight">Identité contrôlée</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-2.5 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-gray-900 leading-none">
                  {stats.photosRealisations} photos
                </p>
                <p className="text-[11px] sm:text-xs text-gray-600 mt-1 leading-tight">Chantiers réels</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-2.5 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-gray-900 leading-none">
                  100 % Gratuit
                </p>
                <p className="text-[11px] sm:text-xs text-gray-600 mt-1 leading-tight">Zéro commission</p>
              </div>
            </div>
          </div>
        </div>

        {METIERS_VITRINE.length > 6 && (
          <div className="mt-4 text-center sm:hidden">
            <button
              type="button"
              onClick={() => setAfficherTousMetiers((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 bg-white border border-orange-300 text-orange-700 hover:bg-orange-50 font-extrabold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer"
            >
              <span>
                {afficherTousMetiers
                  ? "Réduire la liste des métiers"
                  : `Voir tous les métiers (${METIERS_VITRINE.length})`}
              </span>
            </button>
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-10 pb-4">
        <div className="flex items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">
              Métiers les plus demandés à Abidjan
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
              Tarifs indicatifs transparents • Sélectionnez une spécialité
            </p>
          </div>
          <Link
            href="/artisans"
            className="text-xs sm:text-sm font-extrabold text-orange-700 hover:underline shrink-0"
          >
            Tout l&apos;annuaire →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {METIERS_VITRINE.map((item, idx) => {
            const masqueSurMobile = !afficherTousMetiers && idx >= 6;
            const Icone = item.icon;
            return (
              <Link
                key={item.titre}
                href={`/artisans?metier=${encodeURIComponent(item.titre)}`}
                className={`group bg-white hover:bg-orange-50/40 rounded-2xl border border-gray-200 hover:border-orange-300 p-3.5 sm:p-4 transition shadow-2xs flex-col justify-between ${masqueSurMobile ? "hidden sm:flex" : "flex"}`}
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${item.badge}`}>
                    <Icone className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-gray-900 group-hover:text-orange-700 leading-snug">
                    {item.titre}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-600 mt-1 leading-tight">{item.desc}</p>
                </div>
                <span className="mt-3 inline-block text-xs font-extrabold text-orange-800 bg-orange-50 border border-orange-200/80 px-2.5 py-1 rounded-lg w-fit">
                  {item.tarif}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}