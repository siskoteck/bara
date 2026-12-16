"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Send, Clock, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface DemandeEnvoyee {
  id: string;
  created_at: string;
  artisan_id: string;
  commune: string;
  urgence: string;
  description: string;
  statut: string;
  artisans?: { name: string | null; metier: string | null } | null;
}

export function HistoriqueDemandesDirectesClient() {
  const [demandes, setDemandes] = useState<DemandeEnvoyee[]>([]);
  const [chargement, setChargement] = useState(true);
  const [connecte, setConnecte] = useState(false);

  useEffect(() => {
    let actif = true;

    async function charger() {
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;
      if (!user) {
        if (actif) {
          setConnecte(false);
          setChargement(false);
        }
        return;
      }

      setConnecte(true);

      const telMeta =
        typeof user.user_metadata?.telephone === "string"
          ? user.user_metadata.telephone.trim()
          : "";

      let requete = supabase
        .from("demandes_directes")
        .select("id, created_at, artisan_id, commune, urgence, description, statut, artisans(name, metier)")
        .order("created_at", { ascending: false })
        .limit(30);

      if (telMeta) {
        requete = requete.or(`client_user_id.eq.${user.id},client_telephone.eq.${telMeta}`);
      } else {
        requete = requete.eq("client_user_id", user.id);
      }

      const { data } = await requete;

      if (!actif) return;
      setDemandes((data as unknown as DemandeEnvoyee[]) || []);
      setChargement(false);
    }

    charger();
    return () => {
      actif = false;
    };
  }, []);

  if (chargement) {
    return (
      <div className="p-5 rounded-2xl border border-gray-200 bg-white text-xs text-gray-500">
        Chargement de vos demandes directes envoyées…
      </div>
    );
  }

  if (!connecte) return null;

  return (
    <section className="p-5 rounded-2xl border border-orange-200 bg-[#FFF7ED]/50 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base sm:text-lg font-black text-gray-900 flex items-center gap-2">
          <Send className="w-4 h-4 text-[#C2410C]" />
          <span>Mes demandes directes envoyées aux artisans ({demandes.length})</span>
        </h2>
      </div>

      {demandes.length === 0 ? (
        <p className="text-xs sm:text-sm text-gray-600">
          Vous n&apos;avez pas encore envoyé de demande directe depuis une fiche artisan.
        </p>
      ) : (
        <div className="space-y-3">
          {demandes.map((d) => (
            <div key={d.id} className="bg-white rounded-xl border border-gray-200 p-4 space-y-2 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Link
                    href={`/artisans/${d.artisan_id}`}
                    className="text-sm font-bold text-[#C2410C] hover:underline"
                  >
                    {d.artisans?.name || "Artisan BARA"}{" "}
                    {d.artisans?.metier ? `(${d.artisans.metier})` : ""}
                  </Link>
                  <p className="text-xs text-gray-500">
                    {d.commune} •{" "}
                    {new Date(d.created_at).toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                    d.statut === "terminee"
                      ? "bg-emerald-100 text-emerald-800"
                      : d.statut === "en_cours"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {d.statut === "terminee" ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Terminée
                    </>
                  ) : d.statut === "en_cours" ? (
                    <>
                      <Clock className="w-3.5 h-3.5" /> En cours
                    </>
                  ) : (
                    "Envoyée (en attente)"
                  )}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-700 bg-gray-50 p-2.5 rounded-lg">
                {d.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
