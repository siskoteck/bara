"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HelpCircle,
  X,
  Search,
  ShieldCheck,
  MessageCircle,
  Siren,
  Wrench,
  Camera,
  Share2,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
} from "lucide-react";

const ETAPES_CLIENT = [
  {
    titre: "1. Trouvez un artisan près de chez vous",
    desc: "Choisissez votre métier (Plombier, Électricien, Clim/Split, Maçon...) et votre commune d'Abidjan, ou cliquez sur une urgence en 1 clic.",
    icon: Search,
    lien: "/artisans",
    cta: "Explorer l'annuaire",
  },
  {
    titre: "2. Vérifiez ses photos de chantiers",
    desc: "Repérez le badge « Vérifié », consultez les avis clients et regardez les vraies photos de réalisations avant de décider.",
    icon: ShieldCheck,
    lien: "/artisans",
    cta: "Voir les artisans vérifiés",
  },
  {
    titre: "3. Discutez gratuitement sur WhatsApp",
    desc: "Appuyez sur le bouton WhatsApp de la fiche artisan pour négocier directement le tarif et l'heure d'intervention, sans aucun intermédiaire.",
    icon: MessageCircle,
    lien: "/tarifs",
    cta: "Consulter les tarifs indicatifs",
  },
  {
    titre: "4. Partage de sécurité & SOS Urgence",
    desc: "Envoyez la fiche de l'artisan à un proche sur WhatsApp avant sa visite, ou publiez une demande urgente via le bouton rouge SOS.",
    icon: Siren,
    lien: "/sos-urgence",
    cta: "Tester SOS Urgence",
  },
];

const ETAPES_ARTISAN = [
  {
    titre: "1. Créez votre fiche artisan gratuite",
    desc: "Inscrivez-vous en 2 minutes avec votre métier, votre commune/quartier d'Abidjan et votre numéro WhatsApp actif.",
    icon: Wrench,
    lien: "/auth/register",
    cta: "Créer mon profil artisan",
  },
  {
    titre: "2. Ajoutez vos photos de chantiers",
    desc: "Publiez des photos et vidéos nettes de vos meilleurs travaux : les artisans avec photos apparaissent en priorité sur l'accueil.",
    icon: Camera,
    lien: "/mon-profil",
    cta: "Compléter mon profil",
  },
  {
    titre: "3. Recevez des clients en direct",
    desc: "Activez votre statut « Disponible » : les clients de votre commune vous contactent directement sur WhatsApp sans commission.",
    icon: MessageCircle,
    lien: "/demandes-clients",
    cta: "Voir les chantiers disponibles",
  },
  {
    titre: "4. Parrainez 3 collègues = 1 mois offert",
    desc: "Partagez votre lien de parrainage sur WhatsApp : dès que 3 confrères sont vérifiés, vous gagnez une mise en avant VIP gratuite.",
    icon: Share2,
    lien: "/mon-profil",
    cta: "Accéder à mon espace",
  },
];
export function TutorielInAppBara() {
  const [ouvert, setOuvert] = useState(false);
  const [profil, setProfil] = useState<"client" | "artisan">("client");
  const [etape, setEtape] = useState(0);
  const [monte, setMonte] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    setMonte(true);
  }, []);

  useEffect(() => {
    function verifierOuvertureAuto() {
      try {
        if (window.location.pathname.startsWith("/auth/")) return;
        const params = new URLSearchParams(window.location.search);
        const flag = localStorage.getItem("bara-tuto-post-inscription");
        if (params.get("bienvenue") === "1" || flag) {
          setProfil(flag === "client" ? "client" : "artisan");
          setEtape(0);
          setOuvert(true);
          localStorage.removeItem("bara-tuto-post-inscription");
          if (params.has("bienvenue")) {
            params.delete("bienvenue");
            const propre = params.toString();
            window.history.replaceState({}, "", `${window.location.pathname}${propre ? `?${propre}` : ""}`);
          }
        }
      } catch {}
    }

    verifierOuvertureAuto();
    window.addEventListener("bara-ouvrir-tuto", verifierOuvertureAuto);
    return () => window.removeEventListener("bara-ouvrir-tuto", verifierOuvertureAuto);
  }, [pathname]);

  const liste = profil === "client" ? ETAPES_CLIENT : ETAPES_ARTISAN;
  const courante = liste[etape];
  const Icone = courante.icon;

  function changerProfil(nouveau: "client" | "artisan") {
    setProfil(nouveau);
    setEtape(0);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setEtape(0);
          setOuvert(true);
        }}
        aria-label="Guide d'utilisation BARA"
        title="Comment utiliser BARA Abidjan ?"
        className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-orange-50 dark:hover:bg-gray-700 text-orange-700 dark:text-orange-300 flex items-center justify-center transition cursor-pointer shrink-0"
      >
        <HelpCircle className="w-4 h-4" />
      </button>

      {monte && ouvert && createPortal(
        <div className="fixed inset-0 z-[9999] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-900 w-full max-w-md rounded-3xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setOuvert(false)}
              aria-label="Fermer le guide"
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 dark:hover:text-white p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-300 mb-1">
              Guide rapide • BARA Abidjan
            </span>
            <h2 className="text-lg font-black text-gray-900 dark:text-white">
              Comment ça marche ?
            </h2>

            <div className="mt-3 grid grid-cols-2 gap-1.5 bg-gray-100 dark:bg-gray-800 p-1 rounded-2xl">
              <button
                type="button"
                onClick={() => changerProfil("client")}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  profil === "client"
                    ? "bg-white dark:bg-gray-900 text-orange-700 dark:text-orange-300 shadow-2xs"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                Je cherche un artisan
              </button>
              <button
                type="button"
                onClick={() => changerProfil("artisan")}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  profil === "artisan"
                    ? "bg-white dark:bg-gray-900 text-orange-700 dark:text-orange-300 shadow-2xs"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                Je suis artisan
              </button>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {liste.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Étape ${idx + 1}`}
                  onClick={() => setEtape(idx)}
                  className={`h-1.5 rounded-full transition cursor-pointer ${
                    idx <= etape ? "bg-orange-700" : "bg-gray-200 dark:bg-gray-700"
                  }`}
                />
              ))}
            </div>

            <div className="mt-4 bg-orange-50/70 dark:bg-gray-800/80 border border-orange-200/80 dark:border-gray-700 rounded-2xl p-4">
              <div className="w-11 h-11 rounded-2xl bg-orange-700 text-white flex items-center justify-center mb-3 shadow-xs">
                <Icone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-gray-900 dark:text-white">
                {courante.titre}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mt-1.5 leading-relaxed">
                {courante.desc}
              </p>

              <Link
                href={courante.lien}
                onClick={() => setOuvert(false)}
                className="mt-4 inline-flex items-center gap-1.5 bg-orange-700 hover:bg-orange-800 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl transition"
              >
                <span>{courante.cta}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setEtape((e) => Math.max(0, e - 1))}
                disabled={etape === 0}
                className="inline-flex items-center gap-1 text-xs font-bold text-gray-600 dark:text-gray-300 disabled:opacity-40 px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Précédent</span>
              </button>

              <span className="text-xs font-bold text-gray-500">
                Étape {etape + 1} / {liste.length}
              </span>

              {etape < liste.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setEtape((e) => Math.min(liste.length - 1, e + 1))}
                  className="inline-flex items-center gap-1 bg-gray-900 dark:bg-orange-700 text-white text-xs font-extrabold px-4 py-2 rounded-xl cursor-pointer"
                >
                  <span>Suivant</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setOuvert(false)}
                  className="inline-flex items-center gap-1 bg-emerald-700 text-white text-xs font-extrabold px-4 py-2 rounded-xl cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>C&apos;est compris !</span>
                </button>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}