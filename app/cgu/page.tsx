import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation (CGU) — BARA Abidjan",
  description:
    "Conditions Générales d'Utilisation de BARA Abidjan : âge minimum, règles pour artisans et particuliers, portée du badge Vérifié, signalement d'abus et cadre légal ivoirien.",
};

export default function CGUPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-[#1F2937] dark:text-slate-100">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
          Cadre légal · République de Côte d&apos;Ivoire
        </p>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-slate-100 mt-1">
          Conditions Générales d&apos;Utilisation (CGU)
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1.5">
          Dernière mise à jour : <strong>9 décembre 2026</strong> — Édité par{" "}
          <strong>Siskoteck</strong> (voir les{" "}
          <Link
            href="/mentions-legales"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            Mentions légales
          </Link>
          ). Régies par le droit ivoirien, notamment la{" "}
          <strong>Loi n° 2013-546 du 30 juillet 2013</strong> relative aux
          transactions électroniques.
        </p>
      </div>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          1. Accès au service, âge minimum et rôle de la plateforme
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          L&apos;inscription et la publication de demandes sur{" "}
          <strong>BARA Abidjan</strong> sont réservées aux personnes âgées
          d&apos;au moins <strong>18 ans</strong> (ou aux mineurs disposant de
          l&apos;accord exprès de leur représentant légal).
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          BARA agit en qualité de plateforme numérique de mise en relation et
          d&apos;annuaire professionnel permettant aux particuliers et entreprises
          du district d&apos;Abidjan de contacter directement des artisans
          indépendants, sans commission ni intermédiaire financier. BARA assure la
          modération des fiches publiées et l&apos;attribution du badge « Vérifié »,
          sans être partie aux contrats de prestation conclus entre clients et
          artisans.
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          2. Portée exacte et limites du Badge « Vérifié »
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Le badge <strong>« Vérifié »</strong> atteste uniquement du{" "}
          <strong>
            contrôle de la pièce d&apos;identité et du numéro WhatsApp
          </strong>{" "}
          fournis par le professionnel lors de son inscription ; il ne garantit
          ni la compétence technique, ni la qualité du travail effectué, ni
          l&apos;assurance professionnelle, ni la solvabilité financière de
          l&apos;artisan.
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          3. Engagements des artisans, des particuliers et sanctions
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 dark:text-slate-300">
          <li>
            <strong>Engagements des artisans :</strong> fournir une identité
            exacte, un numéro WhatsApp actif et des photos correspondant
            exclusivement à leurs propres réalisations.
          </li>
          <li>
            <strong>Engagements des particuliers :</strong> publier uniquement
            des demandes sincères correspondant à un besoin réel de prestation.
            Lorsqu&apos;un particulier dépose une demande, il accepte que{" "}
            <strong>
              son numéro de téléphone soit communiqué aux artisans inscrits
            </strong>{" "}
            afin d&apos;être recontacté pour un devis ou une intervention.
          </li>
          <li>
            <strong>Interdiction de la publicité et du harcèlement :</strong> il
            est strictement interdit à tout particulier ou tiers d&apos;utiliser
            les numéros des artisans collectés sur BARA pour de la publicité non
            sollicitée, du démarchage commercial ou du harcèlement.
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300 pt-1">
          <strong>Sanctions :</strong> tout manquement aux présentes CGU
          (usurpation d&apos;identité, fausse annonce, escroquerie, démarchage
          abusif) peut entraîner la{" "}
          <strong>suspension ou la suppression immédiate du compte</strong>, sans
          préjudice de poursuites.
        </p>
      </section>
      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          4. Propriété des photos, signalement et retrait de contenu
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Les artisans conservent l&apos;entière propriété intellectuelle de leurs
          photos de réalisations. En les publiant sur leur fiche, ils autorisent
          gratuitement BARA à les héberger et à les afficher sur la plateforme
          pour présenter leur activité aux clients.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          <strong>Siskoteck</strong> peut retirer sans préavis tout profil,
          demande ou photo ne respectant pas les présentes CGU. Tout abus ou
          contenu illicite peut être signalé par e-mail à{" "}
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
          5. Limitation de responsabilité et modification des CGU
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Les devis, tarifs, délais d&apos;exécution et garanties sont convenus
          directement entre le client et l&apos;artisan. BARA ne saurait être
          tenue responsable des actes, retards, malfaçons ou litiges survenant
          lors des prestations réalisées par les artisans, ni de l&apos;exactitude
          des contenus publiés par les utilisateurs.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          <strong>Modification des CGU :</strong> Siskoteck se réserve le droit
          de mettre à jour les présentes CGU à tout moment pour tenir compte des
          évolutions du service ou de la législation. La date de dernière mise à
          jour affichée en haut de cette page fait foi.
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          6. Données personnelles et droit applicable
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Le traitement des données personnelles et des cookies est régi par la{" "}
          <strong>Loi n° 2013-450 du 19 juin 2013</strong> (ARTCI) et détaillé
          dans notre{" "}
          <Link
            href="/confidentialite"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            Politique de confidentialité
          </Link>
          . Les présentes CGU sont soumises au droit de la{" "}
          <strong>République de Côte d&apos;Ivoire</strong>, sous la compétence
          des juridictions d&apos;Abidjan.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-semibold pt-2">
        <Link
          href="/confidentialite"
          className="text-[#C2410C] dark:text-orange-400 hover:underline"
        >
          ← Politique de confidentialité &amp; Cookies
        </Link>
        <Link
          href="/mentions-legales"
          className="text-[#C2410C] dark:text-orange-400 hover:underline"
        >
          Mentions légales →
        </Link>
      </div>
    </div>
  );
}