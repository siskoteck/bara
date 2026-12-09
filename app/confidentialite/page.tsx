import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité et Cookies — BARA Abidjan",
  description:
    "Protection des données personnelles, transfert hors Côte d'Ivoire et gestion des cookies sur BARA Abidjan conformément à la Loi n° 2013-450 du 19 juin 2013 (ARTCI).",
};

export default function ConfidentialitePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-[#1F2937] dark:text-slate-100">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
          Protection des données &amp; Cookies · Côte d&apos;Ivoire
        </p>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-slate-100 mt-1">
          Politique de confidentialité
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1.5">
          Dernière mise à jour : <strong>9 décembre 2026</strong> — Édité par{" "}
          <strong>Éditeur de BARA Abidjan</strong> (voir les{" "}
          <Link
            href="/mentions-legales"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            Mentions légales
          </Link>
          ). Établie conformément à la{" "}
          <strong>Loi n° 2013-450 du 19 juin 2013</strong> relative à la protection
          des données à caractère personnel en République de Côte d&apos;Ivoire
          (sous le contrôle de l&apos;<strong>ARTCI</strong>).
        </p>
      </div>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          1. Responsable du traitement
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Le responsable du traitement des données collectées sur la plateforme{" "}
          <strong>BARA Abidjan</strong> est l&apos;
          <strong>Éditeur de BARA Abidjan</strong> (Treichville, Abidjan,
          République de Côte d&apos;Ivoire). Pour toute demande relative à vos
          données personnelles, vous pouvez nous écrire à :{" "}
          <a
            href="mailto:cv2tcv2t@gmail.com"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            cv2tcv2t@gmail.com
          </a>
          .
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          2. Données collectées et finalités (Art. 14 &amp; 28 de la Loi n° 2013-450)
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          BARA collecte uniquement les données strictement nécessaires à la mise
          en relation entre particuliers et artisans du district d&apos;Abidjan :
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 dark:text-slate-300">
          <li>
            <strong>Artisans inscrits :</strong> nom ou raison sociale, spécialité
            professionnelle, commune et quartier d&apos;intervention, numéro de
            téléphone / WhatsApp, photo de profil, photos de réalisations et,
            en cas de demande de badge « Vérifié », copie de la pièce d&apos;identité.
          </li>
          <li>
            <strong>Particuliers / Clients :</strong> nom, adresse e-mail ou
            numéro de téléphone, commune et description des demandes de travaux ou
            de dépannage publiées.
          </li>
          <li>
            <strong>Base légale :</strong> votre consentement libre, spécifique et
            éclairé lors de la création de votre compte ou du dépôt d&apos;une
            demande, ainsi que l&apos;exécution du service de mise en relation.
          </li>
        </ul>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          3. Communication des numéros, conservation et transfert hors Côte d&apos;Ivoire
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Les numéros WhatsApp des artisans sont accessibles uniquement aux
          utilisateurs connectés. Lorsqu&apos;un particulier publie une demande de
          chantier ou de dépannage,{" "}
          <strong>
            son numéro de téléphone est communiqué aux artisans inscrits sur BARA
          </strong>{" "}
          afin qu&apos;ils puissent le contacter pour établir un devis ou intervenir.
          Vos données ne sont <strong>jamais vendues, louées ni cédées</strong> à
          des tiers commerciaux.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          <strong>Durée de conservation :</strong> les données de profil et
          demandes sont conservées tant que votre compte reste actif et
          supprimées dès la clôture du compte. Les{" "}
          <strong>pièces d&apos;identité</strong> transmises pour l&apos;attribution
          du badge « Vérifié » sont conservées uniquement pendant le temps du
          contrôle, puis supprimées immédiatement après validation ou refus (et au
          plus tard sous 30 jours). Les journaux techniques sont conservés pendant
          une durée maximale de 12 mois à des fins de sécurité technique.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          <strong>Transfert des données hors de Côte d&apos;Ivoire (Art. 26) :</strong>{" "}
          l&apos;hébergement technique de l&apos;application et de la base de
          données est assuré par <strong>Vercel Inc.</strong> et{" "}
          <strong>Supabase Inc.</strong> sur des serveurs situés hors de Côte
          d&apos;Ivoire (États-Unis / Union Européenne), sous réserve des
          formalités et vérifications requises auprès de l&apos;<strong>ARTCI</strong>.
        </p>
      </section>

      <section
        id="cookies"
        className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5"
      >
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          4. Politique relative aux cookies et traceurs
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Conformément à la Loi n° 2013-450 et aux recommandations de
          l&apos;ARTCI, BARA distingue deux catégories de traceurs :
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 dark:text-slate-300">
          <li>
            <strong>Traceurs strictement nécessaires :</strong> maintien de votre
            session authentifiée (Supabase Auth), sécurité anti-fraude,
            mémorisation de votre préférence d&apos;affichage (thème clair/sombre)
            et sauvegarde de votre choix cookies.
          </li>
          <li>
            <strong>Mesure d&apos;audience technique :</strong> statistiques de
            fréquentation destinées à améliorer la rapidité du site sur les réseaux
            mobiles ivoiriens. Vous pouvez accepter ou refuser ces traceurs via le
            bandeau de gestion des cookies.
          </li>
        </ul>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          5. Vos droits et recours auprès de l&apos;ARTCI (Art. 28 à 31)
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Vous disposez d&apos;un droit d&apos;accès, de rectification,
          d&apos;opposition et de suppression de vos données personnelles depuis
          votre espace{" "}
          <Link
            href="/mon-profil"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            Mon profil
          </Link>{" "}
          ou en écrivant à{" "}
          <a
            href="mailto:cv2tcv2t@gmail.com"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            cv2tcv2t@gmail.com
          </a>
          . En cas de réclamation non résolue, vous pouvez saisir l&apos;
          <strong>
            Autorité de Régulation des Télécommunications/TIC de Côte d&apos;Ivoire (ARTCI)
          </strong>{" "}
          à Abidjan.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-semibold pt-2">
        <Link
          href="/mentions-legales"
          className="text-[#C2410C] dark:text-orange-400 hover:underline"
        >
          ← Mentions légales
        </Link>
        <Link
          href="/cgu"
          className="text-[#C2410C] dark:text-orange-400 hover:underline"
        >
          Conditions d&apos;utilisation (CGU) →
        </Link>
      </div>
    </div>
  );
}