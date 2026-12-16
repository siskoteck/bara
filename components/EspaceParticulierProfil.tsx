"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { User, Phone, MapPin, Wrench, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { COMMUNES } from "@/lib/constantes";
import { HistoriqueDemandesDirectesClient } from "@/components/demandes/HistoriqueDemandesDirectesClient";
import { GestionAlertesPush } from "@/components/GestionAlertesPush";
import { ChangerMotDePasse } from "@/components/ChangerMotDePasse";
import { SupprimerCompteButton } from "@/components/SupprimerCompteButton";

interface EspaceParticulierProfilProps {
  userId: string;
  onDevenirArtisan: () => void;
  savingArtisan: boolean;
  errorArtisan: string;
}

export function EspaceParticulierProfil({
  userId,
  onDevenirArtisan,
  savingArtisan,
  errorArtisan,
}: EspaceParticulierProfilProps) {
  const [email, setEmail] = useState("");
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [commune, setCommune] = useState("Cocody");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const user = data.user;
      if (!user) return;
      setEmail(user.email || "");
      const meta = (user.user_metadata || {}) as Record<string, unknown>;
      setNom(typeof meta.nom === "string" ? meta.nom : "");
      setTelephone(typeof meta.telephone === "string" ? meta.telephone : "");
      setCommune(typeof meta.commune === "string" ? meta.commune : "Cocody");
    });
  }, []);

  async function enregistrerInfosClient(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.auth.updateUser({
      data: {
        nom: nom.trim(),
        telephone: telephone.trim(),
        commune,
      },
    });
    setSaving(false);

    if (error) {
      toast.error("Erreur lors de la mise à jour : " + error.message);
    } else {
      toast.success("Vos informations personnelles ont été enregistrées !");
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-6">
      {/* Carte identité Particulier */}
      <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
            <User className="w-6 h-6 text-[#C2410C]" />
            <span>Mon profil client</span>
          </h1>
          <span className="inline-flex items-center gap-1.5 bg-orange-50 dark:bg-orange-500/15 text-[#C2410C] dark:text-orange-400 border border-orange-200 dark:border-orange-500/30 text-xs font-bold px-3 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Compte Particulier
          </span>
        </div>
        <p className="text-sm text-gray-600 dark:text-slate-300 mb-6">
          Gérez vos coordonnées pour contacter rapidement les artisans à Abidjan et suivre vos demandes.
        </p>

        <form onSubmit={enregistrerInfosClient} className="space-y-4">
          {email && (
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                Adresse e-mail
              </label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full border border-gray-200 bg-gray-50 text-gray-500 rounded-lg px-4 py-2.5 text-sm"
              />
            </div>
          )}

          <div>
            <label htmlFor="client-nom" className="block text-sm font-medium mb-1">
              Nom complet
            </label>
            <input
              id="client-nom"
              type="text"
              required
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Ex: Kouassi Jean"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="client-tel" className="flex items-center gap-1.5 text-sm font-medium mb-1">
                <Phone className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Téléphone / WhatsApp</span>
              </label>
              <input
                id="client-tel"
                type="tel"
                required
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                placeholder="07 00 00 00 00"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="client-commune" className="flex items-center gap-1.5 text-sm font-medium mb-1">
                <MapPin className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Commune habituelle</span>
              </label>
              <select
                id="client-commune"
                value={commune}
                onChange={(e) => setCommune(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-white"
              >
                {COMMUNES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#C2410C] hover:bg-[#EA580C] text-white px-6 py-2.5 rounded-xl text-sm font-bold transition disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Enregistrement…" : "Enregistrer mes infos"}
            </button>

            <Link
              href="/mes-demandes"
              className="text-xs sm:text-sm font-bold text-[#C2410C] hover:underline"
            >
              Voir toutes mes demandes →
            </Link>
          </div>
        </form>
      </div>

      {/* Historique des demandes directes envoyées */}
      <HistoriqueDemandesDirectesClient />

      {/* Activation notifications Push */}
      <GestionAlertesPush userId={userId} site="bara" />

      {/* Encadré discret si le particulier est aussi un professionnel */}
      <div className="rounded-2xl border border-orange-200 bg-[#FFF7ED]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-white text-[#C2410C] shrink-0 border border-orange-200">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900">
              Vous êtes artisan ou prestataire à Abidjan ?
            </h2>
            <p className="text-xs text-gray-600 mt-0.5">
              Activez gratuitement votre fiche professionnelle pour recevoir des demandes de clients près de chez vous.
            </p>
            {errorArtisan && (
              <p className="text-xs text-red-600 mt-1">{errorArtisan}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onDevenirArtisan}
          disabled={savingArtisan}
          className="shrink-0 bg-white hover:bg-orange-50 text-[#C2410C] border border-orange-300 font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer disabled:opacity-50"
        >
          {savingArtisan ? "Création..." : "Créer ma fiche artisan"}
        </button>
      </div>

      {/* Sécurité du compte */}
      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <ChangerMotDePasse />
        <SupprimerCompteButton />
      </div>
    </div>
  );
}
