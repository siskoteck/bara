"use client";

import { useEffect, useState } from "react";
import { Send, X, CheckCircle2, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { COMMUNES } from "@/lib/constantes";
import { genererLienWhatsApp } from "@/lib/whatsapp";

export function EnvoyerDemandeArtisan({
  artisanId,
  artisanUserId,
  artisanName,
  artisanMetier,
  artisanCommune,
  telephoneArtisan,
}: {
  artisanId: string;
  artisanUserId?: string | null;
  artisanName: string;
  artisanMetier: string;
  artisanCommune: string;
  telephoneArtisan?: string | null;
}) {
  const [ouvert, setOuvert] = useState(false);
  const [clientUserId, setClientUserId] = useState<string | null>(null);
  const [clientNom, setClientNom] = useState("");
  const [clientTel, setClientTel] = useState("");
  const [commune, setCommune] = useState(artisanCommune || "Cocody");
  const [urgence, setUrgence] = useState<"normale" | "urgente">("normale");
  const [description, setDescription] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const [envoye, setEnvoye] = useState(false);
  const [honeypotSite, setHoneypotSite] = useState("");
  const [ouvertDepuis, setOuvertDepuis] = useState<number>(0);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      if (u) {
        setClientUserId(u.id);
        if (typeof u.user_metadata?.nom === "string" && u.user_metadata.nom) {
          setClientNom(u.user_metadata.nom);
        }
        if (typeof u.user_metadata?.telephone === "string" && u.user_metadata.telephone) {
          setClientTel(u.user_metadata.telephone);
        }
      }
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErreur("");
    if (honeypotSite || (ouvertDepuis && Date.now() - ouvertDepuis < 1500)) {
      setEnvoye(true);
      return;
    }

    const chiffres = clientTel.replace(/\D/g, "");
    if (chiffres.length < 8) {
      setErreur("Saisissez un numéro de téléphone valide à 10 chiffres.");
      return;
    }

    setEnvoi(true);
    const { error } = await supabase.from("demandes_directes").insert([
      {
        artisan_id: artisanId,
        artisan_user_id: artisanUserId || null,
        client_user_id: clientUserId,
        client_nom: clientNom.trim(),
        client_telephone: clientTel.trim(),
        commune,
        urgence,
        description: description.trim(),
      },
    ]);

    setEnvoi(false);

    if (error) {
      setErreur("Impossible d'envoyer la demande : " + error.message);
      return;
    }

    setEnvoye(true);
  }

  const texteWa = `Bonjour ${artisanName}, je vous ai envoyé une demande sur BARA Abidjan (${artisanMetier} à ${commune}) : "${description.trim()}". Mon numéro : ${clientTel.trim()}`;
  const lienWa = telephoneArtisan
    ? `${genererLienWhatsApp(telephoneArtisan, artisanName)}?text=${encodeURIComponent(texteWa)}`
    : "";
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setEnvoye(false);
          setErreur("");
          setOuvertDepuis(Date.now());
          setOuvert(true);
        }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-50/80 hover:bg-orange-600 text-orange-800 hover:text-white border border-orange-200 hover:border-orange-600 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition"
      >
        <Send className="w-4 h-4" />
        <span>Demander un devis / intervention</span>
      </button>

      {ouvert && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-gray-200 max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-orange-700 bg-orange-50 px-2.5 py-1 rounded-full">
                  Demande directe • Gratuit
                </span>
                <h3 className="text-lg font-black text-gray-900 mt-1.5">
                  Demande pour {artisanName}
                </h3>
                <p className="text-xs text-gray-500">
                  {artisanMetier} • {artisanCommune}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOuvert(false)}
                className="p-1.5 rounded-full text-gray-600 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {envoye ? (
              <div className="space-y-4 py-2 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <div className="space-y-1">
                  <p className="text-base font-black text-gray-900">
                    Demande transmise à {artisanName} !
                  </p>
                  <p className="text-xs text-gray-600">
                    L&apos;artisan a reçu votre demande dans son espace BARA et vous recontactera rapidement.
                  </p>
                </div>

                {lienWa && (
                  <a
                    href={lienWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs py-3 px-4 rounded-xl transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Alerter aussi {artisanName} sur WhatsApp</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setOuvert(false)}
                  className="w-full text-xs font-bold text-gray-500 hover:text-gray-800 py-2"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input type="text" name="site_web_pro" tabIndex={-1} autoComplete="off" value={honeypotSite} onChange={(e) => setHoneypotSite(e.target.value)} className="hidden" />
                <div>
                  <label htmlFor="field-envoyerdemandeartisan-1" className="block text-xs font-bold text-gray-700 mb-1">
                    Votre nom *
                  </label>
                  <input id="field-envoyerdemandeartisan-1"
                    type="text"
                    required
                    value={clientNom}
                    onChange={(e) => setClientNom(e.target.value)}
                    placeholder="Ex: Kouamé Aya"
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="field-envoyerdemandeartisan-2" className="block text-xs font-bold text-gray-700 mb-1">
                      Votre téléphone / WhatsApp *
                    </label>
                    <input id="field-envoyerdemandeartisan-2"
                      type="tel"
                      required
                      value={clientTel}
                      onChange={(e) => setClientTel(e.target.value)}
                      placeholder="07 00 00 00 00"
                      className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="field-envoyerdemandeartisan-3" className="block text-xs font-bold text-gray-700 mb-1">
                      Votre commune *
                    </label>
                    <select id="field-envoyerdemandeartisan-3"
                      value={commune}
                      onChange={(e) => setCommune(e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white"
                    >
                      {COMMUNES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Délai souhaité
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setUrgence("normale")}
                      className={`py-2 rounded-xl text-xs font-bold border transition ${
                        urgence === "normale"
                          ? "bg-orange-50 border-orange-600 text-orange-800"
                          : "border-gray-200 text-gray-600"
                      }`}
                    >
                      📅 Devis / Normal
                    </button>
                    <button
                      type="button"
                      onClick={() => setUrgence("urgente")}
                      className={`py-2 rounded-xl text-xs font-bold border transition ${
                        urgence === "urgente"
                          ? "bg-red-50 border-red-600 text-red-700"
                          : "border-gray-200 text-gray-600"
                      }`}
                    >
                      🚨 Urgent aujourd&apos;hui
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="field-envoyerdemandeartisan-4" className="block text-xs font-bold text-gray-700 mb-1">
                    Décrivez votre besoin *
                  </label>
                  <textarea id="field-envoyerdemandeartisan-4"
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={`Ex: Bonjour, j'ai besoin d'un ${artisanMetier.toLowerCase()} à ${commune} pour...`}
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                {erreur && (
                  <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-xl">
                    {erreur}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={envoi}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm py-3 rounded-xl transition disabled:opacity-50"
                >
                  {envoi ? "Envoi en cours..." : "Envoyer ma demande maintenant"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
