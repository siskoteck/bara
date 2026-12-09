import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation (CGU) — BARA Abidjan",
  description:
    "Règles d'utilisation de la plateforme BARA Abidjan conformément à la législation ivoirienne sur les transactions électroniques et la protection des données.",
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
          Dernière mise à jour : Décembre 2026 — Régies par le droit ivoirien,
          notamment la <strong>Loi n° 2013-546 du 30 juillet 2013</strong> relative
          aux transactions électroniques et la{" "}
          <strong>Loi n° 2013-451 du 19 juin 2013</strong> relative à la lutte
          contre la cybercriminalité.
        </p>
      </div>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          1. Objet et gratuité de la mise en relation
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          <strong>BARA Abidjan</strong> est un annuaire numérique permettant aux
          particuliers et entreprises du district d&apos;Abidjan de contacter
          directement des artisans indépendants (plombiers, électriciens,
          frigoristes, menuisiers, mécaniciens, etc.) par téléphone ou WhatsApp,
          sans commission ni intermédiaire financier.
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          2. Statut d&apos;hébergeur technique et responsabilité (Loi n° 2013-546)
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Conformément à la Loi n° 2013-546 relative aux transactions
          électroniques, BARA agit exclusivement en qualité de prestataire
          technique d&apos;hébergement et de mise en relation. BARA n&apos;emploie
          pas les artisans référencés et n&apos;intervient pas dans la fixation
          des prix, l&apos;établissement des devis ou le paiement des prestations.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          L&apos;exécution des travaux, le respect des délais, les garanties et
          le règlement relèvent de la seule relation contractuelle entre le
          client et l&apos;artisan choisi.
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          3. Engagements des utilisateurs et Badge « Vérifié »
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 dark:text-slate-300">
          <li>
            <strong>Sincérité des informations :</strong> chaque artisan s&apos;engage
            à renseigner une identité réelle, un numéro WhatsApp actif et des
            photos de chantiers qu&apos;il a effectivement réalisés.
          </li>
          <li>
            <strong>Badge « Vérifié » :</strong> attribué après contrôle
            d&apos;identité et de cohérence professionnelle par l&apos;équipe
            BARA. Ce badge atteste du contrôle du profil mais ne constitue pas une
            garantie financière des travaux.
          </li>
          <li>
            <strong>Prévention de la cybercriminalité (Loi n° 2013-451) :</strong>{" "}
            toute usurpation d&apos;identité, fausse annonce, tentative d&apos;escroquerie
            ou propos injurieux entraîne la suspension immédiate du compte et peut
            faire l&apos;objet d&apos;un signalement aux autorités compétentes.
          </li>
        </ul>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          4. Protection des données personnelles et cookies
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Le traitement des données personnelles et l&apos;utilisation des cookies
          sur BARA sont régis par la{" "}
          <strong>Loi n° 2013-450 du 19 juin 2013</strong> (ARTCI) et détaillés
          dans notre{" "}
          <Link
            href="/confidentialite"
            className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
          >
            Politique de confidentialité
          </Link>
          .
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          5. Droit applicable et juridiction compétente
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Les présentes CGU sont soumises au droit de la{" "}
          <strong>République de Côte d&apos;Ivoire</strong>. À défaut de
          règlement amiable, tout litige relatif à leur interprétation ou leur
          exécution relève de la compétence exclusive des juridictions
          d&apos;Abidjan.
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