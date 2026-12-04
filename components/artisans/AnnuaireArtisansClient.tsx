"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { METIERS, COMMUNES } from "@/lib/constantes";
import { ArtisanCard } from "@/components/artisans/ArtisanCard";
import type { Artisan } from "@/lib/types";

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

  const [artisans] = useState<Artisan[]>(artisansInitiaux);
  const [utilisateurConnecte, setUtilisateurConnecte] = useState(false);
  const [filtreMetier, setFiltreMetier] = useState(metierUrl);
  const [filtreCommune, setFiltreCommune] = useState(communeUrl);
  const [recherche, setRecherche] = useState(queryUrl);
  const [uniquementDisponibles, setUniquementDisponibles] = useState(false);

  useEffect(() => {
    setFiltreMetier(searchParams.get("metier") || "Tous");
    setFiltreCommune(searchParams.get("commune") || "Toutes");
    setRecherche(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUtilisateurConnecte(Boolean(data.session?.user));
    });
  }, []);

  const artisansFiltres = artisans.filter((a) => {
    const matchMetier =
      filtreMetier === "Tous" ||
      normaliserTexte(a.metier || "").includes(normaliserTexte(filtreMetier));

    const matchCommune =
      filtreCommune === "Toutes" ||
      normaliserTexte(a.commune || "") === normaliserTexte(filtreCommune) ||
      normaliserTexte(a.quartier || "").includes(normaliserTexte(filtreCommune));

    const matchDispo = !uniquementDisponibles || a.disponible !== false;

    const terme = normaliserTexte(recherche);
    const matchRecherche =
      !terme ||
      normaliserTexte(a.name || "").includes(terme) ||
      normaliserTexte(a.metier || "").includes(terme) ||
      normaliserTexte(a.commune || "").includes(terme) ||
      normaliserTexte(a.quartier || "").includes(terme) ||
      normaliserTexte(a.description || "").includes(terme);

    return matchMetier && matchCommune && matchDispo && matchRecherche;
  });

  function synchroniserUrl(m: string, c: string, q: string) {
    const params = new URLSearchParams();
    if (m && m !== "Tous") params.set("metier", m);
    if (c && c !== "Toutes") params.set("commune", c);
    if (q.trim()) params.set("q", q.trim());
    const qs = params.toString();
    router.replace(qs ? `/artisans?${qs}` : "/artisans", { scroll: false });
  }

  function annulerFiltreMetier() {
    setFiltreMetier("Tous");
    synchroniserUrl("Tous", filtreCommune, recherche);
  }

  function annulerFiltreCommune() {
    setFiltreCommune("Toutes");
    synchroniserUrl(filtreMetier, "Toutes", recherche);
  }

  function annulerRecherche() {
    setRecherche("");
    synchroniserUrl(filtreMetier, filtreCommune, "");
  }

  function reinitialiserFiltres() {
    setFiltreMetier("Tous");
    setFiltreCommune("Toutes");
    setRecherche("");
    setUniquementDisponibles(false);
    router.replace("/artisans", { scroll: false });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Annuaire des artisans à Abidjan
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            {artisansFiltres.length} artisan(s) trouvé(s)
            {filtreCommune !== "Toutes" ? ` à ${filtreCommune}` : " près de chez vous"}.
          </p>
        </div>

        {!utilisateurConnecte && (
          <Link
            href="/auth/register"
            className="bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition shadow-xs"
          >
            + Inscrire mon activité
          </Link>
        )}
      </div>

      {/* Barre de filtres */}
      <div className="bg-white rounded-3xl border border-gray-200 p-4 sm:p-5 shadow-xs mb-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="search"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="🔍 Nom, quartier (Zone 3, Riviera, Yopougon)..."
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
          />

          <select
            aria-label="Filtrer par métier"
            value={filtreMetier}
            onChange={(e) => setFiltreMetier(e.target.value)}
            className="border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-orange-500"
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
            onChange={(e) => setFiltreCommune(e.target.value)}
            className="border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-orange-500"
          >
            <option value="Toutes">Toutes les communes d&apos;Abidjan</option>
            {COMMUNES.map((c: string) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <label htmlFor="field-annuaireartisansclient-1" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700 cursor-pointer">
            <input id="field-annuaireartisansclient-1"
              type="checkbox"
              checked={uniquementDisponibles}
              onChange={(e) => setUniquementDisponibles(e.target.checked)}
              className="rounded border-gray-300 text-orange-700 focus:ring-orange-500"
            />
            <span>🟢 Afficher uniquement les artisans disponibles maintenant</span>
          </label>

          {(filtreMetier !== "Tous" ||
            filtreCommune !== "Toutes" ||
            recherche !== "" ||
            uniquementDisponibles) && (
            <button
              type="button"
              onClick={reinitialiserFiltres}
              className="text-xs font-bold text-orange-700 hover:underline"
            >
              ✕ Tout effacer
            </button>
          )}
        </div>

        {(filtreMetier !== "Tous" ||
          filtreCommune !== "Toutes" ||
          recherche.trim() !== "" ||
          uniquementDisponibles) && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
            <span className="text-xs font-bold text-gray-500">Filtres actifs :</span>

            {filtreMetier !== "Tous" && (
              <button
                type="button"
                onClick={annulerFiltreMetier}
                className="inline-flex items-center gap-1.5 bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 text-xs font-bold px-3 py-1 rounded-full transition"
              >
                <span>Métier : {filtreMetier}</span>
                <span aria-hidden="true" className="text-orange-700 font-black">×</span>
              </button>
            )}

            {filtreCommune !== "Toutes" && (
              <button
                type="button"
                onClick={annulerFiltreCommune}
                className="inline-flex items-center gap-1.5 bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 text-xs font-bold px-3 py-1 rounded-full transition"
              >
                <span>Commune : {filtreCommune}</span>
                <span aria-hidden="true" className="text-orange-700 font-black">×</span>
              </button>
            )}

            {recherche.trim() !== "" && (
              <button
                type="button"
                onClick={annulerRecherche}
                className="inline-flex items-center gap-1.5 bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 text-xs font-bold px-3 py-1 rounded-full transition"
              >
                <span>Recherche : « {recherche.trim()} »</span>
                <span aria-hidden="true" className="text-orange-700 font-black">×</span>
              </button>
            )}

            {uniquementDisponibles && (
              <button
                type="button"
                onClick={() => setUniquementDisponibles(false)}
                className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full transition"
              >
                <span>🟢 Disponibles uniquement</span>
                <span aria-hidden="true" className="text-emerald-700 font-black">×</span>
              </button>
            )}
          </div>
        )}
      </div>

      {artisansFiltres.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-200 p-10 text-center">
          <p className="text-lg font-extrabold text-gray-900 mb-2">
            Aucun artisan ne correspond à ces critères
          </p>
          <p className="text-sm text-gray-600 mb-6">
            Essayez d&apos;élargir votre recherche à toute la ville d&apos;Abidjan ou
            publiez gratuitement votre demande de travail.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reinitialiserFiltres}
              className="border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition"
            >
              Voir tous les artisans
            </button>
            <Link
              href="/demande"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition"
            >
              📋 Poster une demande gratuite
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artisansFiltres.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      )}
    </div>
  );
}