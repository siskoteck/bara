"use client";
import { normaliserNumeroCI } from "@/lib/identite";
import { formaterNomPropre } from "@/lib/utils";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, User, Wrench, QrCode, ArrowRight, ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { METIERS, COMMUNES, QUARTIERS_PAR_COMMUNE } from "@/lib/constantes";

function FormulaireInscription() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [typeCompte, setTypeCompte] = useState<"client" | "artisan">(
    searchParams.get("parrain") || searchParams.get("role") === "artisan" ? "artisan" : "client"
  );
  const [etapeArtisan, setEtapeArtisan] = useState<1 | 2>(1);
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
  const [commune, setCommune] = useState("");
  const [quartier, setQuartier] = useState("");
  const [codeParrain, setCodeParrain] = useState(
    (searchParams.get("parrain") || "").toUpperCase()
  );

  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");

  const suggestionsQuartiers = commune ? QUARTIERS_PAR_COMMUNE[commune] || [] : [];

  const forceMdp =
    password.length === 0
      ? 0
      : password.length < 8
      ? 1
      : /[A-Z0-9]/.test(password) && password.length >= 10
      ? 3
      : 2;

  function passerEtapeSuivante() {
    setErreur("");
    if (!nom.trim()) {
      setErreur("Indiquez votre nom ou le nom de votre activité.");
      return;
    }
    const digits = normaliserNumeroCI(telephone.trim());
    if (digits.length < 10) {
      setErreur("Saisissez un numéro WhatsApp valide à 10 chiffres.");
      return;
    }
    if (modeIdentifiant === "email" && !email.trim()) {
      setErreur("Saisissez votre adresse e-mail.");
      return;
    }
    if (password.length < 8) {
      setErreur("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (password !== confirmPassword) {
      setErreur("Les deux mots de passe ne correspondent pas.");
      return;
    }
    setEtapeArtisan(2);
  }

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");

    const formData = new FormData(e.currentTarget);
    if (formData.get("site_web")) {
      router.push("/");
      return;
    }

    if (password.length < 8) {
      setErreur("Le mot de passe doit contenir au moins 8 caractères.");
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

    if (typeCompte === "artisan" && !commune) {
      setErreur("Sélectionnez votre commune d'intervention à Abidjan.");
      return;
    }

    const emailAuth =
      modeIdentifiant === "email" && email.trim()
        ? email.trim().toLowerCase()
        : `${digits}@whatsapp.bara.ci`;

    setLoading(true);
    try {
      const nomFormate = formaterNomPropre(nom);
      const { error: signUpError } = await supabase.auth.signUp({
        email: emailAuth,
        password,
        options: {
          data: {
            nom: nomFormate,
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

      try {
        localStorage.setItem("bara-tuto-post-inscription", typeCompte === "artisan" ? "artisan" : "client");
        window.dispatchEvent(new Event("bara-ouvrir-tuto"));
      } catch {}
      router.push(
        typeCompte === "artisan"
          ? "/mon-profil?bienvenue=1&etape=photos"
          : "/?bienvenue=1"
      );
      router.refresh();
    } catch (err: unknown) {
      const msg =
        typeof err === "object" && err !== null && "message" in err
          ? String((err as { message: unknown }).message)
          : "Erreur inscription.";
      setErreur(
        msg.toLowerCase().includes("already registered")
          ? "Ce numéro ou e-mail possède déjà un compte."
          : msg
      );
    } finally {
      setLoading(false);
    }
  }
  const estModeArtisan = typeCompte === "artisan";

  return (
    <div className="max-w-lg mx-auto px-4 py-8 sm:py-10 text-[#1F2937] dark:text-slate-100">
      <div className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-8">
        <div className="mb-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
              Gratuit · 2 min · Abidjan
            </span>
            <Link
              href="/qr-inscription"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] dark:text-orange-400 bg-[#FFF7ED] dark:bg-orange-500/15 border border-orange-200 dark:border-orange-500/30 px-2.5 py-1 rounded-md hover:border-[#C2410C] transition"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Code QR</span>
            </Link>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-slate-100">
            {estModeArtisan
              ? "Créez votre fiche artisan gratuite"
              : "Trouvez un artisan à Abidjan"}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1">
            {estModeArtisan
              ? "Présentez votre métier et recevez des clients directement sur WhatsApp."
              : "Inscrivez-vous en 1 minute pour contacter les artisans et publier vos demandes."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#FFF7ED] dark:bg-slate-800/80 border border-orange-200/80 dark:border-slate-700 rounded-lg mb-5">
          <button
            type="button"
            onClick={() => {
              setTypeCompte("client");
              setEtapeArtisan(1);
              setErreur("");
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition cursor-pointer ${
              !estModeArtisan
                ? "bg-white dark:bg-[#111827] text-[#1F2937] dark:text-slate-100 border border-gray-200 dark:border-slate-700"
                : "text-gray-600 dark:text-slate-300 hover:text-[#1F2937]"
            }`}
          >
            <User className="w-4 h-4 text-[#C2410C] dark:text-orange-400" />
            <span>Particulier / Client</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTypeCompte("artisan");
              setEtapeArtisan(1);
              setErreur("");
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition cursor-pointer ${
              estModeArtisan
                ? "bg-[#C2410C] text-white"
                : "text-gray-600 dark:text-slate-300 hover:text-[#1F2937]"
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Je suis artisan</span>
          </button>
        </div>
        {estModeArtisan && (
          <div className="mb-5">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-600 dark:text-slate-300 mb-1.5">
              <span className={etapeArtisan === 1 ? "text-[#C2410C] dark:text-orange-400" : ""}>
                Étape 1/2 : Vos identifiants
              </span>
              <span className={etapeArtisan === 2 ? "text-[#C2410C] dark:text-orange-400" : ""}>
                Étape 2/2 : Votre activité
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-1.5 rounded-full bg-[#C2410C]" />
              <div
                className={`h-1.5 rounded-full transition ${
                  etapeArtisan === 2 ? "bg-[#C2410C]" : "bg-gray-200 dark:bg-slate-700"
                }`}
              />
            </div>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="hidden" />

          {(!estModeArtisan || etapeArtisan === 1) && (
            <>
              <div>
                <label htmlFor="inscription-nom" className="block text-xs sm:text-sm font-semibold mb-1">
                  {estModeArtisan ? "Nom complet ou nom d'atelier *" : "Nom complet *"}
                </label>
                <input
                  id="inscription-nom"
                  type="text"
                  required
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Ex: Kouadio Yao"
                  className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-[#1e293b] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="inscription-whatsapp" className="block text-xs sm:text-sm font-semibold">
                    Numéro WhatsApp *
                  </label>
                  <button
                    type="button"
                    onClick={() => setModeIdentifiant((m) => (m === "whatsapp" ? "email" : "whatsapp"))}
                    className="text-xs font-semibold text-[#C2410C] dark:text-orange-400 hover:underline cursor-pointer"
                  >
                    {modeIdentifiant === "whatsapp" ? "+ Ajouter un e-mail" : "WhatsApp uniquement"}
                  </button>
                </div>
                <input
                  id="inscription-whatsapp"
                  type="tel"
                  required
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  placeholder="Ex: 07 00 00 00 00"
                  className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-[#1e293b] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2410C]"
                />
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                  Ce numéro servira à vous contacter sur WhatsApp.
                </p>
              </div>

              {modeIdentifiant === "email" && (
                <div>
                  <label htmlFor="inscription-email" className="block text-xs sm:text-sm font-semibold mb-1">
                    Adresse e-mail *
                  </label>
                  <input
                    id="inscription-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-[#1e293b] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2410C]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="inscription-mdp" className="block text-xs sm:text-sm font-semibold mb-1">
                  Mot de passe (8 caractères min.) *
                </label>
                <div className="relative">
                  <input
                    id="inscription-mdp"
                    type={afficherMdp ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 caractères"
                    className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-[#1e293b] rounded-lg pl-3.5 pr-11 py-2.5 text-sm focus:outline-none focus:border-[#C2410C]"
                  />
                  <button
                    type="button"
                    onClick={() => setAfficherMdp((v) => !v)}
                    className="absolute inset-y-0 right-0 px-3.5 flex items-center text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    {afficherMdp ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password.length > 0 && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 grid grid-cols-3 gap-1">
                      <div className={`h-1 rounded-full ${forceMdp >= 1 ? (forceMdp === 1 ? "bg-red-500" : "bg-[#047857]") : "bg-gray-200"}`} />
                      <div className={`h-1 rounded-full ${forceMdp >= 2 ? "bg-[#047857]" : "bg-gray-200"}`} />
                      <div className={`h-1 rounded-full ${forceMdp >= 3 ? "bg-[#047857]" : "bg-gray-200"}`} />
                    </div>
                    <span className="text-[11px] font-medium text-gray-600 dark:text-slate-400">
                      {forceMdp === 1 ? "Trop court (8 min.)" : forceMdp === 2 ? "Correct" : "Robuste"}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="inscription-confirm-mdp" className="block text-xs sm:text-sm font-semibold mb-1">
                  Confirmer le mot de passe *
                </label>
                <div className="relative">
                  <input
                    id="inscription-confirm-mdp"
                    type={afficherConfirmMdp ? "text" : "password"}
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}                    placeholder="Retapez le même mot de passe"
                    className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-[#1e293b] rounded-lg pl-3.5 pr-11 py-2.5 text-sm focus:outline-none focus:border-[#C2410C]"
                  />
                  <button
                    type="button"
                    onClick={() => setAfficherConfirmMdp((v) => !v)}
                    className="absolute inset-y-0 right-0 px-3.5 flex items-center text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    {afficherConfirmMdp ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </>
          )}

          {estModeArtisan && etapeArtisan === 2 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="inscription-metier" className="block text-xs sm:text-sm font-semibold mb-1">
                  Métier principal *
                </label>
                <select
                  id="inscription-metier"
                  value={metier}
                  onChange={(e) => setMetier(e.target.value)}
                  className="w-full border border-gray-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm bg-white dark:bg-[#1e293b] focus:outline-none focus:border-[#C2410C]"
                >
                  {METIERS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              {metier === "Livreur" && (
                <div>
                  <label htmlFor="inscription-vehicule" className="block text-xs sm:text-sm font-semibold mb-1">
                    Moyen de livraison
                  </label>
                  <select
                    id="inscription-vehicule"
                    value={typeVehicule}
                    onChange={(e) => setTypeVehicule(e.target.value)}
                    className="w-full border border-gray-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm bg-white dark:bg-[#1e293b]"
                  >
                    <option value="Moto">Moto</option>
                    <option value="Véhicule">Véhicule</option>
                    <option value="Vélo">Vélo</option>
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="inscription-commune" className="block text-xs sm:text-sm font-semibold mb-1">
                    Commune à Abidjan *
                  </label>
                  <select
                    id="inscription-commune"
                    required
                    value={commune}
                    onChange={(e) => {
                      setCommune(e.target.value);
                      setQuartier("");
                    }}
                    className="w-full border border-gray-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm bg-white dark:bg-[#1e293b] focus:outline-none focus:border-[#C2410C]"
                  >
                    <option value="">Choisir votre commune...</option>
                    {COMMUNES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inscription-quartier" className="block text-xs sm:text-sm font-semibold mb-1">
                    Quartier (optionnel)
                  </label>
                  <input
                    id="inscription-quartier"
                    type="text"
                    list="quartiers-suggestions"
                    value={quartier}
                    onChange={(e) => setQuartier(e.target.value)}
                    placeholder="Ex: Zone 3, Arras, Riviera..."
                    className="w-full border border-gray-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm bg-white dark:bg-[#1e293b]"
                  />
                  {suggestionsQuartiers.length > 0 && (
                    <datalist id="quartiers-suggestions">
                      {suggestionsQuartiers.map((q) => (
                        <option key={q} value={q} />
                      ))}
                    </datalist>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="inscription-parrain" className="block text-xs sm:text-sm font-semibold mb-1">
                  Code parrain (optionnel)
                </label>
                <input
                  id="inscription-parrain"
                  type="text"
                  value={codeParrain}
                  onChange={(e) => setCodeParrain(e.target.value.toUpperCase())}
                  placeholder="Ex: BARA-1234"
                  className="w-full border border-gray-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm uppercase bg-white dark:bg-[#1e293b]"
                />
              </div>

              <p className="text-xs text-gray-700 dark:text-slate-300 bg-[#FFF7ED] dark:bg-orange-500/15 border border-orange-200 dark:border-orange-500/30 rounded-lg p-3">
                <strong>Conseil visibilité :</strong> juste après validation, ajoutez <strong>2 photos de vos chantiers</strong> pour apparaître en tête de l&apos;annuaire.
              </p>
            </div>
          )}

          {(!estModeArtisan || etapeArtisan === 2) && (
            <label htmlFor="accepte-cgu-bara" className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-slate-300 cursor-pointer">
              <input
                id="accepte-cgu-bara"
                type="checkbox"
                required
                className="mt-0.5 rounded border-gray-300 text-[#C2410C] focus:ring-[#C2410C]"
              />
              <span>
                J&apos;ai au moins 18 ans (ou l&apos;accord de mon représentant légal) et j&apos;accepte les{" "}
                <Link href="/cgu" target="_blank" className="text-[#C2410C] font-semibold hover:underline">
                  Conditions Générales d&apos;Utilisation
                </Link>{" "}
                et la{" "}
                <Link href="/confidentialite" target="_blank" className="text-[#C2410C] font-semibold hover:underline">
                  Politique de confidentialité
                </Link>
                .
              </span>
            </label>
          )}

          {erreur && (
            <div className="text-red-700 dark:text-red-300 text-xs bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 p-3 rounded-lg">
              {erreur}
            </div>
          )}

          {estModeArtisan && etapeArtisan === 1 ? (
            <button
              type="button"
              onClick={passerEtapeSuivante}
              className="w-full bg-[#C2410C] hover:bg-[#EA580C] text-white py-3 rounded-lg font-bold text-sm transition inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continuer vers mon activité</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              {estModeArtisan && (
                <button
                  type="button"
                  onClick={() => {
                    setEtapeArtisan(1);
                    setErreur("");
                  }}
                  className="inline-flex items-center justify-center gap-1 border border-gray-300 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-200 px-3.5 py-3 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Retour</span>
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-[#C2410C] hover:bg-[#EA580C] text-white py-3 rounded-lg font-bold text-sm disabled:opacity-50 transition cursor-pointer"
              >
                {loading
                  ? "Création en cours..."
                  : estModeArtisan
                  ? "Publier ma fiche artisan"
                  : "Créer mon compte"}
              </button>
            </div>
          )}
        </form>

        <p className="text-center text-xs sm:text-sm text-gray-600 dark:text-slate-400 mt-6">
          Déjà inscrit ?{" "}
          <Link href="/auth/login" className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline">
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