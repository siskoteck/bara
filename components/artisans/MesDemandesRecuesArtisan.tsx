"use client";

import { useEffect, useState } from "react";
import { PhoneCall, MessageCircle, Inbox } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { genererLienWhatsApp } from "@/lib/whatsapp";

interface DemandeDirecte {
  id: string;
  created_at: string;
  client_nom: string;
  client_telephone: string;
  commune: string;
  urgence: string;
  description: string;
  statut: string;
}

export function MesDemandesRecuesArtisan({ userId }: { userId: string }) {
  const [demandes, setDemandes] = useState<DemandeDirecte[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    let actif = true;

    async function chargerDemandesRecues() {
      const { data: ficheArtisan } = await supabase
        .from("artisans")
        .select("id")
        .eq("user_id", userId)
        .maybeSingle();

      let requete = supabase
        .from("demandes_directes")
        .select("id, created_at, client_nom, client_telephone, commune, urgence, description, statut")
        .order("created_at", { ascending: false })
        .limit(30);

      if (ficheArtisan?.id) {
        requete = requete.or(`artisan_user_id.eq.${userId},artisan_id.eq.${ficheArtisan.id}`);
      } else {
        requete = requete.eq("artisan_user_id", userId);
      }

      const { data } = await requete;
      if (!actif) return;
      setDemandes((data as DemandeDirecte[]) || []);
      setChargement(false);
    }

    chargerDemandesRecues();

    return () => {
      actif = false;
    };
  }, [userId]);

  async function changerStatut(id: string, nouveauStatut: string) {
    const { error } = await supabase
      .from("demandes_directes")
      .update({ statut: nouveauStatut })
      .eq("id", id);
    if (!error) {
      setDemandes((prev) => prev.map((d) => (d.id === id ? { ...d, statut: nouveauStatut } : d)));
    }
  }

  const nbNouvelles = demandes.filter((d) => d.statut === "nouvelle").length;

  return (
    <section className="mt-4 p-5 rounded-2xl border border-orange-200 bg-orange-50/40 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
          <Inbox className="w-5 h-5 text-orange-700" />
          <span>Demandes clients reçues ({demandes.length})</span>
        </h2>
        {nbNouvelles > 0 && (
          <span className="bg-orange-600 text-white text-xs font-extrabold px-3 py-1 rounded-full">
            {nbNouvelles} nouvelle(s)
          </span>
        )}
      </div>

      {chargement ? (
        <p className="text-xs text-gray-500">Chargement de vos demandes...</p>
      ) : demandes.length === 0 ? (
        <p className="text-xs text-gray-600">
          Aucune demande directe reçue pour le moment. Partagez votre fiche BARA pour recevoir vos premiers devis !
        </p>
      ) : (
        <div className="space-y-3">
          {demandes.map((d) => {
            const lienWa = `${genererLienWhatsApp(d.client_telephone, d.client_nom)}?text=${encodeURIComponent(
              `Bonjour ${d.client_nom}, je vous réponds suite à votre demande sur BARA Abidjan (${d.commune}).`
            )}`;
            return (
              <div key={d.id} className="bg-white rounded-xl border border-gray-200 p-4 space-y-2.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-black text-gray-900">
                      {d.client_nom} <span className="text-xs font-semibold text-gray-500">• {d.commune}</span>
                    </p>
                    <p className="text-xs text-gray-600">
                      {new Date(d.created_at).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {d.urgence === "urgente" && (
                      <span className="bg-red-100 text-red-700 text-xs font-extrabold px-2 py-0.5 rounded-full">
                        🚨 URGENT
                      </span>
                    )}
                    <select
                      value={d.statut}
                      onChange={(e) => changerStatut(d.id, e.target.value)}
                      className="text-xs font-bold border border-gray-200 rounded-lg px-2 py-1 bg-gray-50"
                    >
                      <option value="nouvelle">Nouvelle</option>
                      <option value="en_cours">En cours</option>
                      <option value="terminee">Terminée</option>
                    </select>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 bg-gray-50 p-2.5 rounded-lg">
                  {d.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={`tel:${d.client_telephone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-xs px-3 py-2 rounded-lg transition"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-orange-700" />
                    <span>Appeler ({d.client_telephone})</span>
                  </a>
                  <a
                    href={lienWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-3 py-2 rounded-lg transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Répondre sur WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
