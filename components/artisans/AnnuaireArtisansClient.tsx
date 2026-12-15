"use client";

import { TiroirFiltresArtisansMobile } from "@/components/artisans/TiroirFiltresArtisansMobile";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Wrench } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { METIERS, COMMUNES } from "@/lib/constantes";
import { ArtisanCard } from "@/components/artisans/ArtisanCard";
import type { Artisan } from "@/lib/types";

const METIERS_RAPIDES_ANNUAIRE = [
  "Plombier",
  "Électricien",
  "Climatisation / Froid",
  "Menuisier bois",
  "Mécanicien auto",
  "Serrurier / Ferronnier / Soudeur",
];

function normaliserTexte(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export function AnnuaireArtisansClient({
  artisansInitiaux,
}: {
  artisansInitiaux: Artisan[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const metierUrl = searchParams.get("metier") || "Tous";
  const communeUrl = searchParams.get("commune") || "Toutes";
  const queryUrl = searchParams.get("q") || "";
  const verifieUrl = searchParams.get("verifie") === "1";

  const [artisans] = useState<Artisan[]>(artisansInitiaux);
  const [utilisateurConnecte, setUtilisateurConnecte] = useState(false);
  const [filtreMetier, setFiltreMetier] = useState(metierUrl);
  const [filtreCommune, setFiltreCommune] = useState(communeUrl);
  const [recherche, setRecherche] = useState(queryUrl);
  const [uniquementDisponibles, setUniquementDisponibles] = useState(false);
  const [uniquementVerifies, setUniquementVerifies] = useState(verifieUrl);
  const [tri, setTri] = useState<"pertinence" | "recents" | "notes">("pertinence");

  useEffect(() => {
    setFiltreMetier(searchParams.get("metier") || "Tous");
    setFiltreCommune(searchParams.get("commune") || "Toutes");
    setRecherche(searchParams.get("q") || "");
    setUniquementVerifies(searchParams.get("verifie") === "1");
  }, [searchParams]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUtilisateurConnecte(Boolean(data.session?.user));
    });
  }, []);

  const artisansFiltres = artisans
    .filter((a) => {
      const matchMetier =
        filtreMetier === "Tous" ||
        normaliserTexte(a.metier || "").includes(normaliserTexte(filtreMetier));

      const matchCommune =
        filtreCommune === "Toutes" ||
        normaliserTexte(a.commune || "") === normaliserTexte(filtreCommune) ||
        normaliserTexte(a.quartier || "").includes(normaliserTexte(filtreCommune));

      const matchDispo = !uniquementDisponibles || a.disponible !== false;
      const matchVerifie = !uniquementVerifies || Boolean(a.verifie);

      const terme = normaliserTexte(recherche);
      const matchRecherche =
        !terme ||
        normaliserTexte(a.name || "").includes(terme) ||
        normaliserTexte(a.metier || "").includes(terme) ||
        normaliserTexte(a.commune || "").includes(terme) ||
        normaliserTexte(a.quartier || "").includes(terme) ||
        normaliserTexte(a.description || "").includes(terme);

      return matchMetier && matchCommune && matchDispo && matchVerifie && matchRecherche;
    })
    .sort((a, b) => {
      if (tri === "pertinence") {
        const relA = (a as Artisan & { realisations?: unknown[] }).realisations;
        const relB = (b as Artisan & { realisations?: unknown[] }).realisations;
        const photosA = Array.isArray(relA) ? relA.length : 0;
        const photosB = Array.isArray(relB) ? relB.length : 0;
        const completA = photosA >= 2 && Boolean(a.name && a.metier && a.commune) ? 1 : 0;
        const completB = photosB >= 2 && Boolean(b.name && b.metier && b.commune) ? 1 : 0;
        if (completB !== completA) return completB - completA;
        const diffVerif = (b.verifie ? 1 : 0) - (a.verifie ? 1 : 0);
        if (diffVerif !== 0) return diffVerif;
        const dispoA = a.disponible !== false ? 1 : 0;
        const dispoB = b.disponible !== false ? 1 : 0;
        if (dispoB !== dispoA) return dispoB - dispoA;
        if (photosB !== photosA) return photosB - photosA;
      }
      if (tri === "notes") {
        return (b.recommandations ?? 0) - (a.recommandations ?? 0);
      }
      return String(b.created_at || "").localeCompare(String(a.created_at || ""));
    });

  function synchroniserUrl(m: string, c: string, q: string, v = uniquementVerifies) {
    const params = new URLSearchParams();
    if (m && m !== "Tous") params.set("metier", m);
    if (c && c !== "Toutes") params.set("commune", c);
    if (q.trim()) params.set("q", q.trim());
    if (v) params.set("verifie", "1");
    const qs = params.toString();
    router.replace(qs ? `/artisans?${qs}` : "/artisans", { scroll: false });
  }

  function choisirMetier(m: string) {
    setFiltreMetier(m);
    synchroniserUrl(m, filtreCommune, recherche);
  }

  function choisirCommune(c: string) {
    setFiltreCommune(c);
    synchroniserUrl(filtreMetier, c, recherche);
  }

  function changerRecherche(val: string) {
    setRecherche(val);
    synchroniserUrl(filtreMetier, filtreCommune, val);
  }

  function reinitialiserFiltres() {
    setFiltreMetier("Tous");
    setFiltreCommune("Toutes");
    setRecherche("");
    setUniquementDisponibles(false);
    setUniquementVerifies(false);
    setTri("pertinence");
    router.replace("/artisans", { scroll: false });
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-[#1F2937] dark:text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
            District d&apos;Abidjan · 13 communes
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-slate-100 mt-0.5">
            Artisans à Abidjan
          </h1>
          <p className="text-gray-600 dark:text-slate-300 text-xs sm:text-sm mt-1">
            {artisansFiltres.length} artisan{artisansFiltres.length > 1 ? "s" : ""}
            {filtreMetier !== "Tous" ? ` · ${filtreMetier}` : ""}
            {filtreCommune !== "Toutes" ? ` à ${filtreCommune}` : " disponibles à Abidjan"}
          </p>
        </div>

        {!utilisateurConnecte && (
          <Link
            href="/auth/register?role=artisan"
            className="inline-flex items-center gap-1.5 bg-[#C2410C] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg transition"
          >
            <Wrench className="w-4 h-4" />
            <span>Je suis artisan — créer ma fiche</span>
          </Link>
        )}
      </div>

      {/* Chips métiers rapides */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4">
        <button
          type="button"
          onClick={() => choisirMetier("Tous")}
          className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition shrink-0 cursor-pointer ${
            filtreMetier === "Tous"
              ? "bg-[#C2410C] border-[#C2410C] text-white"
              : "bg-white dark:bg-[#111827] border-gray-200 dark:border-slate-800 text-[#1F2937] dark:text-slate-200 hover:border-[#C2410C]"
          }`}
        >
          Tous les métiers
        </button>
        {METIERS_RAPIDES_ANNUAIRE.map((m) => {
          const actif = filtreMetier === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => choisirMetier(actif ? "Tous" : m)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition shrink-0 cursor-pointer ${
                actif
                  ? "bg-[#C2410C] border-[#C2410C] text-white font-semibold"
                  : "bg-white dark:bg-[#111827] border-gray-200 dark:border-slate-800 text-[#1F2937] dark:text-slate-200 hover:border-[#C2410C]"
              }`}
            >
              {m.split(" / ")[0]}
            </button>
          );
        })}
      </div>

      {/* Barre de filtres terrain */}
      <div className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-3.5 sm:p-4 mb-6 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-5 flex items-center gap-2">
          <div className="relative flex-1 flex items-center">
            <Search className="w-4 h-4 text-[#C2410C] dark:text-orange-400 absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={recherche}
              onChange={(e) => changerRecherche(e.target.value)}
              placeholder="Nom, quartier (Zone 3, Riviera, Yopougon)..."
              className="w-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-[#C2410C]"
            />
          </div>
          <TiroirFiltresArtisansMobile
            filtreMetier={filtreMetier}
            choisirMetier={choisirMetier}
            filtreCommune={filtreCommune}
            choisirCommune={choisirCommune}
            uniquementDisponibles={uniquementDisponibles}
            setUniquementDisponibles={setUniquementDisponibles}
            uniquementVerifies={uniquementVerifies}
            onToggleVerifies={(coche) => {
              setUniquementVerifies(coche);
              synchroniserUrl(filtreMetier, filtreCommune, recherche, coche);
            }}
            tri={tri}
            setTri={setTri}
            metiers={METIERS}
            communes={COMMUNES}
            nbResultats={artisansFiltres.length}
            onReinitialiser={reinitialiserFiltres}
          />
          </div>

          <select
            aria-label="Filtrer par métier"
            value={filtreMetier}
            onChange={(e) => choisirMetier(e.target.value)}
            className="hidden sm:block sm:col-span-4 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-[#1e293b] focus:outline-none focus:border-[#C2410C]"
          >
            <option value="Tous">Tous les métiers</option>
            {METIERS.map((m: string) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrer par commune"
            value={filtreCommune}
            onChange={(e) => choisirCommune(e.target.value)}
            className="hidden sm:block sm:col-span-3 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-[#1e293b] focus:outline-none focus:border-[#C2410C]"
          >
            <option value="Toutes">Toutes les communes</option>
            {COMMUNES.map((c: string) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="hidden sm:flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100 dark:border-slate-800">
          <label
            htmlFor="filtre-dispo-bara"
            className="inline-flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-slate-300 cursor-pointer"
          >
            <input
              id="filtre-dispo-bara"
              type="checkbox"
              checked={uniquementDisponibles}
              onChange={(e) => setUniquementDisponibles(e.target.checked)}
              className="rounded border-gray-300 text-[#C2410C] focus:ring-[#C2410C]"
            />
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#047857]" />
              <span>Disponibles maintenant</span>
            </span>
          </label>

          <label
            htmlFor="filtre-verifie-bara"
            className="inline-flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-slate-300 cursor-pointer"
          >
            <input
              id="filtre-verifie-bara"
              type="checkbox"
              checked={uniquementVerifies}
              onChange={(e) => {
                const coche = e.target.checked;
                setUniquementVerifies(coche);
                synchroniserUrl(filtreMetier, filtreCommune, recherche, coche);
              }}
              className="rounded border-gray-300 text-[#047857] focus:ring-[#047857]"
            />
            <span>Vérifiés uniquement</span>
          </label>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs">
              <label htmlFor="tri-artisans-bara" className="text-gray-500 dark:text-slate-400 font-medium">
                Trier :
              </label>
              <select
                id="tri-artisans-bara"
                value={tri}
                onChange={(e) => setTri(e.target.value as "pertinence" | "recents" | "notes")}
                className="border border-gray-200 dark:border-slate-700 rounded-md px-2 py-1 text-xs font-semibold bg-white dark:bg-[#1e293b] text-[#1F2937] dark:text-slate-100 focus:outline-none focus:border-[#C2410C]"
              >
                <option value="pertinence">Pertinence (défaut)</option>
                <option value="notes">Plus recommandés</option>
                <option value="recents">Plus récents</option>
              </select>
            </div>

            {(filtreMetier !== "Tous" ||
              filtreCommune !== "Toutes" ||
              recherche !== "" ||
              uniquementDisponibles ||
              uniquementVerifies) && (
              <button
                type="button"
                onClick={reinitialiserFiltres}
                className="text-xs font-semibold text-[#C2410C] dark:text-orange-400 hover:underline cursor-pointer"
              >
                Réinitialiser
              </button>
            )}
          </div>
        </div>
      </div>

      {artisansFiltres.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-8 sm:p-10 text-center">
          <p className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100 mb-1.5">
            Aucun artisan ici. Élargissez la recherche ou postez une demande.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mb-5 max-w-md mx-auto">
            Élargissez votre recherche à toutes les communes d&apos;Abidjan ou
            déposez gratuitement votre demande pour être contacté.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={reinitialiserFiltres}
              className="border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-[#1F2937] dark:text-slate-200 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg transition cursor-pointer"
            >
              Voir tous les artisans
            </button>
            <Link
              href="/demande"
              className="bg-[#C2410C] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg transition"
            >
              Déposer une demande gratuite
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {artisansFiltres.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      )}
    </div>
  );
}