"use client";

import { Drawer } from "vaul";
import { SlidersHorizontal, X } from "lucide-react";

interface Props {
  filtreMetier: string;
  choisirMetier: (m: string) => void;
  filtreCommune: string;
  choisirCommune: (c: string) => void;
  uniquementDisponibles: boolean;
  setUniquementDisponibles: (v: boolean) => void;
  uniquementVerifies: boolean;
  onToggleVerifies: (v: boolean) => void;
  tri: "pertinence" | "recents" | "notes";
  setTri: (t: "pertinence" | "recents" | "notes") => void;
  metiers: readonly string[];
  communes: readonly string[];
  nbResultats: number;
  onReinitialiser: () => void;
}

export function TiroirFiltresArtisansMobile({
  filtreMetier,
  choisirMetier,
  filtreCommune,
  choisirCommune,
  uniquementDisponibles,
  setUniquementDisponibles,
  uniquementVerifies,
  onToggleVerifies,
  tri,
  setTri,
  metiers,
  communes,
  nbResultats,
  onReinitialiser,
}: Props) {
  const nbActifs =
    (filtreMetier !== "Tous" ? 1 : 0) +
    (filtreCommune !== "Toutes" ? 1 : 0) +
    (uniquementDisponibles ? 1 : 0) +
    (uniquementVerifies ? 1 : 0) +
    (tri !== "pertinence" ? 1 : 0);

  return (
    <Drawer.Root>
      <Drawer.Trigger asChild>
        <button
          type="button"
          className="sm:hidden inline-flex items-center justify-center gap-1.5 border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] text-[#1F2937] dark:text-slate-100 hover:border-[#C2410C] font-semibold text-xs px-3.5 py-2.5 rounded-lg shrink-0 transition cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#C2410C]" />
          <span>Filtres</span>
          {nbActifs > 0 && (
            <span className="bg-[#C2410C] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {nbActifs}
            </span>
          )}
        </button>
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Drawer.Content className="bg-white dark:bg-[#111827] text-[#1F2937] dark:text-slate-100 flex flex-col rounded-t-2xl max-h-[88vh] fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 dark:border-slate-800">
          <div className="mx-auto w-12 h-1.5 shrink-0 rounded-full bg-gray-300 dark:bg-slate-700 my-3" />

          <div className="px-4 pb-3 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
            <Drawer.Title className="font-bold text-base">
              Filtrer les artisans
            </Drawer.Title>
            <Drawer.Close asChild>
              <button
                type="button"
                aria-label="Fermer les filtres"
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </Drawer.Close>
          </div>

          <div className="p-4 overflow-y-auto space-y-4 text-sm">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 dark:text-slate-400 mb-1.5">
                Métier recherché
              </label>
              <select
                value={filtreMetier}
                onChange={(e) => choisirMetier(e.target.value)}
                style={{ fontSize: "16px" }}
                className="w-full border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2.5 bg-white dark:bg-[#1e293b]"
              >
                <option value="Tous">Tous les métiers</option>
                {metiers.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 dark:text-slate-400 mb-1.5">
                Commune d&apos;Abidjan
              </label>
              <select
                value={filtreCommune}
                onChange={(e) => choisirCommune(e.target.value)}
                style={{ fontSize: "16px" }}
                className="w-full border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2.5 bg-white dark:bg-[#1e293b]"
              >
                <option value="Toutes">Toutes les communes</option>
                {communes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 dark:text-slate-400 mb-1.5">
                Trier par
              </label>
              <select
                value={tri}
                onChange={(e) => setTri(e.target.value as "pertinence" | "recents" | "notes")}
                style={{ fontSize: "16px" }}
                className="w-full border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2.5 bg-white dark:bg-[#1e293b]"
              >
                <option value="pertinence">Pertinence (défaut)</option>
                <option value="notes">Plus recommandés</option>
                <option value="recents">Plus récents</option>
              </select>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-gray-100 dark:border-slate-800">
              <label className="flex items-center gap-2.5 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={uniquementDisponibles}
                  onChange={(e) => setUniquementDisponibles(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#C2410C]"
                />
                <span>Disponibles maintenant</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={uniquementVerifies}
                  onChange={(e) => onToggleVerifies(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#047857]"
                />
                <span>Profils vérifiés uniquement</span>
              </label>
            </div>
          </div>

          <div className="p-4 border-t border-gray-100 dark:border-slate-800 flex items-center gap-2.5 bg-[#F7F7F5] dark:bg-[#0B1220]">
            {nbActifs > 0 && (
              <button
                type="button"
                onClick={onReinitialiser}
                className="px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-slate-700 text-xs font-bold text-gray-700 dark:text-slate-200"
              >
                Effacer
              </button>
            )}
            <Drawer.Close asChild>
              <button
                type="button"
                className="flex-1 bg-[#C2410C] hover:bg-[#EA580C] text-white font-bold text-sm py-2.5 rounded-lg"
              >
                Afficher {nbResultats} artisan{nbResultats > 1 ? "s" : ""}
              </button>
            </Drawer.Close>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}