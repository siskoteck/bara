"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

export function SupprimerCompteButton() {
  const router = useRouter();
  const [suppressionEnCours, setSuppressionEnCours] = useState(false);

  async function handleSupprimerCompte() {
    const confirmation1 = confirm(
      "Voulez-vous vraiment supprimer votre compte BARA ? Votre profil et vos demandes seront définitivement effacés."
    );
    if (!confirmation1) return;

    const confirmation2 = confirm(
      "Cette action est irréversible. Confirmez-vous la suppression définitive de votre compte ?"
    );
    if (!confirmation2) return;
// --- FIN PARTIE 1 / 3 — PARTIE 1 OK ---
    try {
      setSuppressionEnCours(true);

      const { error } = await supabase.rpc("supprimer_mon_compte");
      if (error) throw error;

      await supabase.auth.signOut();
      toast.success("Votre compte et toutes vos données ont bien été supprimés.");
      router.replace("/");
      router.refresh();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      console.error("Erreur suppression compte:", err);
      toast.error("Impossible de supprimer le compte : " + message);
      setSuppressionEnCours(false);
    }
  }
// --- FIN PARTIE 2 / 3 — PARTIE 2 OK ---
  return (
    <div className="mt-10 pt-6 border-t border-red-100">
      <div className="bg-red-50/70 border border-red-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-red-900">
            Supprimer mon compte
          </h3>
          <p className="text-xs text-red-700 mt-1">
            Efface définitivement votre profil, vos annonces et vos données personnelles de BARA.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSupprimerCompte}
          disabled={suppressionEnCours}
          className="px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-50 transition shrink-0"
        >
          {suppressionEnCours ? "Suppression..." : "Supprimer mon compte"}
        </button>
      </div>
    </div>
  );
}
// --- FIN PARTIE 3 / 3 — PARTIE 3 OK ---
