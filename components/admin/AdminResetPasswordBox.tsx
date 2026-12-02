"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import { supabase } from "@/lib/supabase";

export function AdminResetPasswordBox({ accent = "orange" }: { accent?: "orange" | "emerald" }) {
  const [identifiant, setIdentifiant] = useState("");
  const [nouveauMotDePasse, setNouveauMotDePasse] = useState("");
  const [chargement, setChargement] = useState(false);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setErreur("");
    setChargement(true);

    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) {
      setErreur("Session administrateur expirée.");
      setChargement(false);
      return;
    }

    const res = await fetch("/api/admin/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ identifiant, nouveauMotDePasse }),
    });

    const json = await res.json().catch(() => ({}));
    setChargement(false);

    if (!res.ok) {
      setErreur(json.error || "Erreur lors de la réinitialisation.");
      return;
    }

    setMessage(`Mot de passe mis à jour pour ${json.email}. Communiquez-le à l'utilisateur sur WhatsApp.`);
    setIdentifiant("");
    setNouveauMotDePasse("");
  }

  const btnClass =
    accent === "emerald"
      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
      : "bg-orange-600 hover:bg-orange-700 text-white";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-2xs space-y-3 mb-6">
      <div className="flex items-center gap-2">
        <KeyRound className="w-4 h-4 text-gray-700" />
        <h2 className="text-sm font-black text-gray-900">
          Support : Réinitialiser le mot de passe d&apos;un utilisateur (WhatsApp ou E-mail)
        </h2>
      </div>
      <form onSubmit={handleReset} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <input
          type="text"
          required
          value={identifiant}
          onChange={(e) => setIdentifiant(e.target.value)}
          placeholder="Numéro WhatsApp (07...) ou e-mail"
          className="border border-gray-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm"
        />
        <input
          type="text"
          required
          minLength={6}
          value={nouveauMotDePasse}
          onChange={(e) => setNouveauMotDePasse(e.target.value)}
          placeholder="Nouveau mot de passe (6 car. min)"
          className="border border-gray-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm"
        />
        <button
          type="submit"
          disabled={chargement}
          className={`${btnClass} font-extrabold text-xs sm:text-sm py-2 px-4 rounded-xl transition disabled:opacity-50`}
        >
          {chargement ? "Mise à jour..." : "Définir le mot de passe"}
        </button>
      </form>
      {erreur && <p className="text-xs text-red-600 font-medium">{erreur}</p>}
      {message && <p className="text-xs text-emerald-700 font-bold">✅ {message}</p>}
    </div>
  );
}