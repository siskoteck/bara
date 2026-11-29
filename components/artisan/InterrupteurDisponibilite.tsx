"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ExternalLink, UserPlus } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface FicheArtisanCourte {
  id: string;
  name: string;
  metier: string;
  commune: string | null;
  disponible: boolean | null;
}

export function InterrupteurDisponibilite() {
  const [chargement, setChargement] = useState(true);
  const [miseAJour, setMiseAJour] = useState(false);
  const [fiche, setFiche] = useState<FicheArtisanCourte | null>(null);
  const [messageStatut, setMessageStatut] = useState("");

  useEffect(() => {
    let actif = true;

    async function chargerFiche() {
      const { data: sessionData } = await supabase.auth.getSession();
      const uid = sessionData.session?.user?.id;
      if (!uid) {
        if (actif) setChargement(false);
        return;
      }

      const { data } = await supabase
        .from("artisans")
        .select("id, name, metier, commune, disponible")
        .eq("user_id", uid)
        .maybeSingle();

      if (actif) {
        setFiche((data as FicheArtisanCourte | null) ?? null);
        setChargement(false);
      }
    }

    chargerFiche();
    return () => {
      actif = false;
    };
  }, []);

  async function handleBasculerDisponibilite() {
    if (!fiche || miseAJour) return;
    setMiseAJour(true);
    setMessageStatut("");

    const nouvelEtat = !(fiche.disponible !== false);

    const { error } = await supabase
      .from("artisans")
      .update({
        disponible: nouvelEtat,
        derniere_activite: new Date().toISOString(),
      })
      .eq("id", fiche.id);

    if (!error) {
      setFiche({ ...fiche, disponible: nouvelEtat });
      setMessageStatut(
        nouvelEtat
          ? "Vous êtes maintenant visible comme Disponible (inclus dans SOS Urgence)."
          : "Votre statut est passé en Occupé."
      );
    } else {
      setMessageStatut("Impossible de mettre à jour votre disponibilité.");
    }

    setMiseAJour(false);
  }

  if (chargement) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-5 animate-pulse">
        <div className="h-5 w-48 bg-gray-200 rounded mb-2" />
        <div className="h-10 w-full bg-gray-100 rounded-xl" />
      </div>
    );
  }

  if (!fiche) {
    return (
      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-extrabold text-gray-900 text-base">
            Votre fiche artisan n&apos;est pas encore publiée
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Créez votre profil professionnel pour apparaître dans l&apos;annuaire et sur SOS Urgence à Abidjan.
          </p>
        </div>
        <Link
          href="/mon-profil"
          className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl shrink-0 transition"
        >
          <UserPlus className="w-4 h-4" />
          <span>Créer ma fiche artisan</span>
        </Link>
      </div>
    );
  }

  const estDisponible = fiche.disponible !== false;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full ${
                estDisponible
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  estDisponible ? "bg-emerald-600" : "bg-gray-500"
                }`}
              />
              <span>{estDisponible ? "Disponible maintenant" : "Actuellement occupé"}</span>
            </span>
          </div>
          <h2 className="text-lg font-black text-gray-900">
            {fiche.name} — {fiche.metier}
          </h2>
          <p className="text-xs text-gray-500">
            Commune : {fiche.commune || "Abidjan"} • Touchez le bouton pour changer votre disponibilité en temps réel.
          </p>
        </div>

        <button
          type="button"
          disabled={miseAJour}
          onClick={handleBasculerDisponibilite}
          className={`inline-flex items-center justify-center gap-2 font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl transition shadow-xs shrink-0 disabled:opacity-50 ${
            estDisponible
              ? "bg-gray-900 hover:bg-gray-800 text-white"
              : "bg-emerald-600 hover:bg-emerald-700 text-white"
          }`}
        >
          {estDisponible ? (
            <>
              <Clock className="w-4 h-4" />
              <span>{miseAJour ? "Mise à jour..." : "Passer en Occupé"}</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>{miseAJour ? "Mise à jour..." : "Passer en Disponible"}</span>
            </>
          )}
        </button>
      </div>

      {messageStatut && (
        <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl">
          {messageStatut}
        </p>
      )}

      <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <Link
          href={`/artisans/${fiche.id}`}
          className="inline-flex items-center gap-1 font-bold text-orange-700 hover:underline"
        >
          <span>Voir ma fiche publique partageable</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/mon-profil"
          className="font-semibold text-gray-600 hover:text-gray-900"
        >
          Modifier mes informations →
        </Link>
      </div>
    </div>
  );
}