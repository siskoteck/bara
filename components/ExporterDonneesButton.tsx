"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

export function ExporterDonneesButton() {
  const [exportEnCours, setExportEnCours] = useState(false);

  async function handleExporterDonnees() {
    try {
      setExportEnCours(true);
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;

      if (!user) {
        toast.error("Vous devez être connecté pour exporter vos données.");
        return;
      }

      const [resArtisan, resDemandesDirectes, resDemandesPubliques, resNotifs] =
        await Promise.all([
          supabase.from("artisans").select("*").eq("user_id", user.id).maybeSingle(),
          supabase
            .from("demandes_directes")
            .select("*")
            .or(`client_user_id.eq.${user.id},artisan_user_id.eq.${user.id}`),
          supabase.from("demandes").select("*").eq("user_id", user.id),
          supabase
            .from("notifications")
            .select("id, site, type, title, body, link, read_at, created_at")
            .eq("user_id", user.id)
            .eq("site", "bara"),
        ]);
// --- FIN PARTIE 1 / 3 — PARTIE 1 OK ---
      const archiveArtci = {
        plateforme: "BARA Abidjan",
        conformite: "Loi n° 2013-450 relative à la protection des données personnelles (ARTCI - Côte d'Ivoire)",
        date_export: new Date().toISOString(),
        compte: {
          id: user.id,
          email: user.email,
          cree_le: user.created_at,
          metadonnees: user.user_metadata,
        },
        fiche_artisan: resArtisan.data || null,
        demandes_directes: resDemandesDirectes.data || [],
        demandes_publiques: resDemandesPubliques.data || [],
        notifications: resNotifs.data || [],
      };

      const blob = new Blob([JSON.stringify(archiveArtci, null, 2)], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const lien = document.createElement("a");
      lien.href = url;
      lien.download = `mes-donnees-bara-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(lien);
      lien.click();
      document.body.removeChild(lien);
      URL.revokeObjectURL(url);

      toast.success("Vos données personnelles BARA ont été téléchargées.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error("Impossible d'exporter vos données : " + message);
    } finally {
      setExportEnCours(false);
    }
  }
// --- FIN PARTIE 2 / 3 — PARTIE 2 OK ---
  return (
    <div className="mt-6 pt-5 border-t border-gray-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h3 className="text-sm font-bold text-gray-900 dark:text-slate-100">
          Exporter mes données personnelles
        </h3>
        <p className="text-xs text-gray-600 dark:text-slate-300 mt-0.5">
          Téléchargez une copie complète de vos informations BARA au format JSON (Droit d&apos;accès ARTCI).
        </p>
      </div>

      <button
        type="button"
        onClick={handleExporterDonnees}
        disabled={exportEnCours}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-800 dark:text-slate-100 text-xs font-semibold disabled:opacity-50 transition shrink-0 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400" />
        <span>{exportEnCours ? "Exportation..." : "Télécharger mes données"}</span>
      </button>
    </div>
  );
}
// --- FIN PARTIE 3 / 3 — PARTIE 3 OK ---
