"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactBaraPage() {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [sujet, setSujet] = useState("Question générale");
  const [message, setMessage] = useState("");
  const [piegeBot, setPiegeBot] = useState("");
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState("");

  async function handleEnvoyer(e: React.FormEvent) {
    e.preventDefault();
    if (piegeBot) {
      setEnvoye(true);
      return;
    }

    setEnvoiEnCours(true);
    setErreur("");

    const nomPropre = nom.trim();
    const contactCombine = [telephone.trim(), email.trim()]
      .filter(Boolean)
      .join(" | ");
    const messageComplet = `[${sujet}] ${message.trim()}`;

    const { error } = await supabase.from("messages_contact").insert([
      {
        nom: nomPropre,
        contact: contactCombine || "Non précisé",
        message: messageComplet,
      },
    ]);

    if (error) {
      setErreur("Erreur lors de l'envoi : " + error.message);
      setEnvoiEnCours(false);
      return;
    }

    try {
      await fetch("/api/notifier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sujet: `Nouveau message Contact BARA (${sujet}) de ${nomPropre}`,
          contenu: `Nom : ${nomPropre}\nTéléphone : ${telephone.trim() || "-"}\nE-mail : ${email.trim() || "-"}\nSujet : ${sujet}\n\nMessage :\n${message.trim()}`,
          replyTo: email.trim() || telephone.trim(),
        }),
      });
    } catch {
      // Enregistrement principal réussi
    }

    setEnvoye(true);
    setNom("");
    setTelephone("");
    setEmail("");
    setMessage("");
    setEnvoiEnCours(false);
  }
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-5">
          <div>
            <span className="bg-orange-100 text-orange-800 text-xs font-extrabold px-3 py-1 rounded-full">
              ASSISTANCE BARA
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-3">
              Contactez l&apos;équipe BARA
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              Une question sur un artisan, un signalement ou une demande de
              partenariat à Abidjan ? Écrivez-nous.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-5 space-y-3 text-sm text-gray-700 shadow-sm">
            <p>
              📍 <strong>Localisation :</strong> Abidjan, Côte d&apos;Ivoire
            </p>
            <p>
              🕒 <strong>Horaires :</strong> Lundi au Samedi, 08h00 – 19h00
            </p>
            <p>
              🛡️ <strong>Vérification &amp; Sécurité :</strong> Indiquez le nom ou
              le lien de la fiche artisan pour une assistance rapide.
            </p>
            <p className="pt-1">
              💬{" "}
              <a
                href={`https://` + `wa.me/22507249678`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 font-bold hover:underline"
              >
                Discuter sur WhatsApp →
              </a>
            </p>
          </div>
        </div>

        <div className="md:col-span-7 bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          {envoye ? (
            <div className="text-center py-8 space-y-3">
              <span className="text-4xl">✅</span>
              <h2 className="text-xl font-black text-gray-900">
                Message envoyé avec succès !
              </h2>
              <p className="text-sm text-gray-600">
                Merci de nous avoir contactés. L&apos;équipe BARA vous
                répondra dans les plus brefs délais.
              </p>
              <button
                type="button"
                onClick={() => setEnvoye(false)}
                className="mt-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleEnvoyer} className="space-y-4">
              <input
                type="text"
                name="site_web"
                tabIndex={-1}
                autoComplete="off"
                value={piegeBot}
                onChange={(e) => setPiegeBot(e.target.value)}
                className="hidden"
              />

              <div>
                <label htmlFor="field-page-1" className="block text-xs font-bold text-gray-700 mb-1">
                  Votre nom *
                </label>
                <input id="field-page-1"
                  type="text"
                  required
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Ex: Kouassi Jean"
                  className="w-full border border-gray-300 focus:border-orange-600 focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="field-page-2" className="block text-xs font-bold text-gray-700 mb-1">
                    Téléphone / WhatsApp *
                  </label>
                  <input id="field-page-2"
                    type="tel"
                    required
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="07 00 00 00 00"
                    className="w-full border border-gray-300 focus:border-orange-600 focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="field-page-3" className="block text-xs font-bold text-gray-700 mb-1">
                    E-mail (optionnel)
                  </label>
                  <input id="field-page-3"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="w-full border border-gray-300 focus:border-orange-600 focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="field-page-4" className="block text-xs font-bold text-gray-700 mb-1">
                  Sujet
                </label>
                <select id="field-page-4"
                  value={sujet}
                  onChange={(e) => setSujet(e.target.value)}
                  className="w-full border border-gray-300 focus:border-orange-600 focus:outline-none rounded-xl px-4 py-2.5 text-sm bg-white"
                >
                  <option value="Question générale">Question générale</option>
                  <option value="Vérifier mon profil artisan">Vérifier mon profil artisan</option>
                  <option value="Aide sur mon compte">Aide sur mon compte</option>
                  <option value="Signaler un profil">Signaler un profil</option>
                  <option value="Partenariat & Entreprise">Partenariat &amp; Entreprise</option>
                </select>
              </div>

              <div>
                <label htmlFor="field-page-5" className="block text-xs font-bold text-gray-700 mb-1">
                  Votre message *
                </label>
                <textarea id="field-page-5"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Expliquez-nous votre demande..."
                  className="w-full border border-gray-300 focus:border-orange-600 focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                />
              </div>

              {erreur && (
                <div className="text-red-600 text-xs bg-red-50 border border-red-200 p-3 rounded-xl">
                  {erreur}
                </div>
              )}

              <button
                type="submit"
                disabled={envoiEnCours}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl text-sm transition disabled:opacity-50 shadow-sm"
              >
                {envoiEnCours ? "Envoi en cours..." : "📩 Envoyer mon message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}