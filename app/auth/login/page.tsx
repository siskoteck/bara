"use client";
import { normaliserNumeroCI, resoudreEmailIdentifiantBara } from "@/lib/identite";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabase";

function resoudreIdentifiantBara(saisie: string): string {
  const val = saisie.trim();
  if (val.includes("@")) return val.toLowerCase();
  const chiffres = val.replace(/\D/g, "");
  const norm = chiffres.startsWith("225") && chiffres.length >= 13 ? chiffres : chiffres.length === 10 ? "225" + chiffres : chiffres;
  return `${norm}@whatsapp.bara.ci`;
}

export default function LoginPage() {
  const router = useRouter();
  const [identifiant, setIdentifiant] = useState("");
  const [password, setPassword] = useState("");
  const [afficherMdp, setAfficherMdp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const [infoReset, setInfoReset] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErreur("");
    setInfoReset("");

    const emailFinal = resoudreIdentifiantBara(identifiant);
    const { error } = await supabase.auth.signInWithPassword({
      email: emailFinal,
      password,
    });

    if (error) {
      setErreur("Numéro WhatsApp, e-mail ou mot de passe incorrect.");
      setLoading(false);
      return;
    }

    router.push("/mon-profil");
    router.refresh();
  }

  async function handleMotDePasseOublie() {
    setErreur("");
    setInfoReset("");

    if (!identifiant.trim() || !identifiant.includes("@")) {
      setErreur("Saisissez votre adresse e-mail ci-dessus (ou contactez le support WhatsApp BARA si vous êtes inscrit uniquement par téléphone).");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(identifiant.trim(), {
      redirectTo: `${window.location.origin}/auth/reinitialiser`,
    });

    if (error) {
      setErreur(error.message);
    } else {
      setInfoReset("Un lien de réinitialisation vient d'être envoyé à votre adresse e-mail.");
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Connexion BARA</h1>
          <p className="text-sm text-gray-600 mt-1">
            Connectez-vous avec votre numéro WhatsApp ou votre adresse e-mail.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="field-page-1" className="block text-sm font-medium mb-1">
              Numéro WhatsApp ou Adresse e-mail
            </label>
            <input id="field-page-1"
              type="text"
              required
              value={identifiant}
              onChange={(e) => setIdentifiant(e.target.value)}
              placeholder="Ex: 07 00 00 00 00 ou vous@exemple.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
            />
          </div>

          <div>
            <label htmlFor="field-page-2" className="block text-sm font-medium mb-1">Mot de passe</label>
            <div className="relative">
              <input id="field-page-2"
                type={afficherMdp ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Votre mot de passe"
                className="w-full border border-gray-300 rounded-lg pl-4 pr-11 py-2.5"
              />
              <button
                type="button"
                onClick={() => setAfficherMdp((v) => !v)}
                className="absolute inset-y-0 right-0 px-3.5 flex items-center text-gray-500 hover:text-gray-800"
              >
                {afficherMdp ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex justify-end mt-1.5">
              <button
                type="button"
                onClick={handleMotDePasseOublie}
                className="text-xs font-semibold text-orange-700 hover:underline"
              >
                Mot de passe oublié ?
              </button>
            </div>
          </div>

          {erreur && <div className="text-red-600 text-xs bg-red-50 p-3 rounded-lg">{erreur}</div>}
          {infoReset && <div className="text-green-700 text-xs bg-green-50 p-3 rounded-lg font-medium">✅ {infoReset}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50 transition"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Pas encore de compte ?{" "}
          <Link href="/auth/register" className="text-orange-700 font-semibold hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}