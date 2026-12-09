import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation (CGU) — BARA Abidjan",
  description:
    "Conditions Générales d'Utilisation de BARA Abidjan : règles pour artisans et particuliers, portée du badge Vérifié, signalement d'abus et cadre légal ivoirien.",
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
          <strong>BARA Abidjan</strong> (voir les{" "}
          <Link
            href="/mentions-legales"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            Mentions légales
          </Link>
          ). Régies par le droit ivoirien, notamment la{" "}
          <strong>Loi n° 2013-546 du 30 juillet 2013</strong> relative aux
          transactions électroniques et la{" "}
          <strong>Loi n° 2013-451 du 19 juin 2013</strong> relative à la lutte
          contre la cybercriminalité.
        </p>
      </div>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          1. Rôle de la plateforme et relation contractuelle
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          <strong>BARA Abidjan</strong> agit en qualité de plateforme numérique
          de mise en relation et d&apos;annuaire professionnel permettant aux
          particuliers et entreprises du district d&apos;Abidjan de contacter
          directement des artisans indépendants, sans commission ni intermédiaire
          financier. BARA assure la modération des fiches publiées et
          l&apos;attribution du badge « Vérifié », mais n&apos;emploie pas les
          artisans référencés et n&apos;est pas partie aux contrats conclus entre
          clients et professionnels.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Les devis, tarifs, délais d&apos;exécution, garanties et paiements sont
          convenus directement et sous la seule responsabilité du client et de
          l&apos;artisan choisi.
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
          fournis par le professionnel lors de son inscription.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          <strong>Limites de garantie :</strong> ce badge ne garantit ni la
          compétence technique, ni la qualité du travail effectué, ni
          l&apos;existence d&apos;une assurance professionnelle, ni la solvabilité
          financière de l&apos;artisan. Il appartient au client de vérifier les
          références et de formaliser un devis avant le démarrage des travaux.
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          3. Engagements des artisans et des particuliers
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
            <strong>Interdiction du démarchage et du harcèlement (Loi n° 2013-451) :</strong>{" "}
            il est strictement interdit à tout particulier ou tiers d&apos;utiliser
            les numéros des artisans collectés sur BARA pour de la publicité non
            sollicitée, du démarchage commercial ou du harcèlement.
          </li>
        </ul>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          4. Propriété des photos, retrait de contenu et signalement d&apos;abus
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Les artisans conservent l&apos;entière propriété intellectuelle de leurs
          photos de réalisations. En les publiant sur leur fiche, ils autorisent
          gratuitement BARA à les héberger et à les afficher sur la plateforme
          pour présenter leur activité aux clients.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          L&apos;administration de BARA peut retirer sans préavis tout profil,
          demande, avis ou photo contraire aux présentes CGU. Tout abus ou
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
          5. Données personnelles et droit applicable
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