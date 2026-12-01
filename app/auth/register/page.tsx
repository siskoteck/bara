"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { METIERS, COMMUNES, QUARTIERS_PAR_COMMUNE, MOYENS_LIVRAISON } from "@/lib/constantes";

function normaliserNumeroCI(saisie: string): string {
  const chiffres = saisie.replace(/\D/g, "");
  if (chiffres.startsWith("225") && chiffres.length >= 13) return chiffres;
  if (chiffres.length === 10) return "225" + chiffres;
  return chiffres;
}

function FormulaireInscription() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [typeCompte, setTypeCompte] = useState<"client" | "artisan">(
    searchParams.get("parrain") || searchParams.get("role") === "artisan" ? "artisan" : "client"
  );
  const [modeIdentifiant, setModeIdentifiant] = useState<"whatsapp" | "email">("whatsapp");
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [afficherMdp, setAfficherMdp] = useState(false);
  const [afficherConfirmMdp, setAfficherConfirmMdp] = useState(false);

  const [metier, setMetier] = useState<string>(METIERS[0] || "Plombier");
  const [typeVehicule, setTypeVehicule] = useState<string>("Moto");
  const [commune, setCommune] = useState("Cocody");
  const [quartier, setQuartier] = useState("");
  const [codeParrain, setCodeParrain] = useState(
    (searchParams.get("parrain") || "").toUpperCase()
  );

  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");

  const suggestionsQuartiers = commune ? QUARTIERS_PAR_COMMUNE[commune] || [] : [];

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");

    const formData = new FormData(e.currentTarget);
    if (formData.get("site_web")) {
      router.push("/");
      return;
    }

    if (password !== confirmPassword) {
      setErreur("Les deux mots de passe ne correspondent pas.");
      return;
    }

    const telNettoye = telephone.trim();
    const digits = normaliserNumeroCI(telNettoye);
    if (digits.length < 10) {
      setErreur("Saisissez un numéro WhatsApp valide à 10 chiffres.");
      return;
    }

    const emailAuth =
      modeIdentifiant === "email" && email.trim()
        ? email.trim().toLowerCase()
        : `${digits}@whatsapp.bara.ci`;

    setLoading(true);
    try {
      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email: emailAuth,
        password,
        options: {
          data: {
            nom: nom.trim(),
            telephone: telNettoye,
            type_compte: typeCompte,
            metier: typeCompte === "artisan" ? metier : null,
            type_vehicule: typeCompte === "artisan" && metier === "Livreur" ? typeVehicule : null,
            commune: typeCompte === "artisan" ? commune : null,
            quartier: typeCompte === "artisan" ? quartier.trim() || null : null,
            parrain_code: typeCompte === "artisan" ? codeParrain.trim().toUpperCase() || null : null,
          },
        },
      });
      if (signUpError) throw signUpError;

      if (authData.user && typeCompte === "artisan") {
        await supabase.from("artisans").upsert(
          [{
            user_id: authData.user.id,
            name: nom.trim(),
            metier,
            type_vehicule: metier === "Livreur" ? typeVehicule : null,
            commune,
            quartier: quartier.trim() || null,
            telephone: telNettoye,
            disponible: true,
            parrain_code: codeParrain.trim().toUpperCase() || null,
          }],
          { onConflict: "user_id" }
        );
      }

      router.push(typeCompte === "artisan" ? "/mon-profil" : "/");
      router.refresh();
    } catch (err: unknown) {
      const msg = typeof err === "object" && err !== null && "message" in err ? String((err as { message: unknown }).message) : "Erreur inscription.";
      setErreur(msg.toLowerCase().includes("already registered") ? "Ce numéro ou e-mail possède déjà un compte." : msg);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Créer un compte BARA</h1>
          <div className="mt-2">
            <Link
              href="/qr-inscription"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1 rounded-full transition"
            >
              <span>📱 Afficher le QR Code d&apos;inscription rapide</span>
            </Link>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Inscrivez-vous avec votre numéro WhatsApp ou votre adresse e-mail.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => setTypeCompte("client")}
            className={`py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
              typeCompte === "client" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            👤 Je cherche un artisan
          </button>
          <button
            type="button"
            onClick={() => setTypeCompte("artisan")}
            className={`py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
              typeCompte === "artisan" ? "bg-orange-600 text-white shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            🛠️ Je suis artisan
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="hidden" />

          <div>
            <label className="block text-sm font-medium mb-1">Nom complet *</label>
            <input
              type="text"
              required
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Ex: Kouadio Yao"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium">Numéro WhatsApp *</label>
              <button
                type="button"
                onClick={() => setModeIdentifiant((m) => (m === "whatsapp" ? "email" : "whatsapp"))}
                className="text-xs font-semibold text-orange-600 hover:underline"
              >
                {modeIdentifiant === "whatsapp" ? "+ Ajouter aussi un e-mail" : "WhatsApp uniquement"}
              </button>
            </div>
            <input
              type="tel"
              required
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              placeholder="Ex: 07 00 00 00 00"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
            />
            <p className="text-[11px] text-emerald-700 font-semibold mt-1">
              Ce numéro remplira automatiquement votre contact WhatsApp sur votre profil.
            </p>
          </div>

          {modeIdentifiant === "email" && (
            <div>
              <label className="block text-sm font-medium mb-1">Adresse e-mail *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Mot de passe (6 caractères min.) *</label>
            <div className="relative">
              <input
                type={afficherMdp ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choisissez un mot de passe"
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
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Confirmer le mot de passe *</label>
            <div className="relative">
              <input
                type={afficherConfirmMdp ? "text" : "password"}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Retapez le même mot de passe"
                className="w-full border border-gray-300 rounded-lg pl-4 pr-11 py-2.5"
              />
              <button
                type="button"
                onClick={() => setAfficherConfirmMdp((v) => !v)}
                className="absolute inset-y-0 right-0 px-3.5 flex items-center text-gray-500 hover:text-gray-800"
              >
                {afficherConfirmMdp ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {typeCompte === "artisan" && (
            <div className="space-y-4 pt-3 border-t border-gray-100">
              <div>
                <label className="block text-sm font-medium mb-1">Métier principal *</label>
                <select
                  value={metier}
                  onChange={(e) => setMetier(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white"
                >
                  {METIERS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Commune *</label>
                  <select
                    value={commune}
                    onChange={(e) => { setCommune(e.target.value); setQuartier(""); }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white"
                  >
                    {COMMUNES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Sous-quartier</label>
                  <input
                    type="text"
                    list="liste-quartiers-register"
                    value={quartier}
                    onChange={(e) => setQuartier(e.target.value)}
                    placeholder="Ex: Angré, Zone 4..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
                  />
                  <datalist id="liste-quartiers-register">
                    {suggestionsQuartiers.map((q) => (
                      <option key={q} value={q} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Code parrain (optionnel)</label>
                <input
                  type="text"
                  value={codeParrain}
                  onChange={(e) => setCodeParrain(e.target.value.toUpperCase())}
                  placeholder="Ex: BARA-1234"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 uppercase"
                />
              </div>
            </div>
          )}

          {erreur && <div className="text-red-600 text-xs bg-red-50 p-3 rounded-lg">{erreur}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50 transition"
          >
            {loading ? "Création du compte..." : "Créer mon compte BARA"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Déjà inscrit ?{" "}
          <Link href="/auth/login" className="text-orange-600 font-semibold hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="max-w-lg mx-auto px-4 py-12 text-center text-gray-500">Chargement...</div>}>
      <FormulaireInscription />
    </Suspense>
  );
}
