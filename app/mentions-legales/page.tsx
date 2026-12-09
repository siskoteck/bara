import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales — BARA Abidjan",
  description:
    "Mentions légales officielles de la plateforme BARA Abidjan conformément à la Loi n° 2013-546 du 30 juillet 2013 relative aux transactions électroniques en Côte d'Ivoire.",
};

export default function MentionsLegalesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-[#1F2937] dark:text-slate-100">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
          Informations légales · République de Côte d&apos;Ivoire
        </p>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-slate-100 mt-1">
          Mentions légales
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1.5">
          Dernière mise à jour : <strong>9 décembre 2026</strong> — Publiées
          conformément à la <strong>Loi n° 2013-546 du 30 juillet 2013</strong>{" "}
          relative aux transactions électroniques en Côte d&apos;Ivoire.
        </p>
      </div>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          1. Éditeur de la plateforme
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          La plateforme <strong>BARA Abidjan</strong> (accessible à l&apos;adresse{" "}
          <strong>bara-six-beta.vercel.app</strong>) est un service numérique de
          mise en relation directe entre particuliers, entreprises et artisans
          indépendants exerçant dans le District Autonome d&apos;Abidjan
          (République de Côte d&apos;Ivoire).
        </p>
        <ul className="text-sm space-y-1.5 text-gray-700 dark:text-slate-300">
          <li>
            <strong>Éditeur / Directeur de publication :</strong> Éditeur de BARA Abidjan (Treichville, Abidjan, Côte d&apos;Ivoire)
          </li>
          <li>
            <strong>Contact e-mail officiel :</strong>{" "}
            <a
              href="mailto:cv2tcv2t@gmail.com"
              className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
            >
              cv2tcv2t@gmail.com
            </a>
          </li>
          <li>
            <strong>Assistance WhatsApp :</strong>{" "}
            <a
              href="https://wa.me/22507249678"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#047857] dark:text-emerald-400 font-semibold hover:underline"
            >
              Écrire à l&apos;équipe BARA sur WhatsApp
            </a>
          </li>
        </ul>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          2. Hébergement technique
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          L&apos;application web est hébergée par <strong>Vercel Inc.</strong> (440
          N Barranca Ave #4133, Covina, CA 91723, États-Unis). Les bases de
          données, l&apos;authentification et les médias sont hébergés sur
          l&apos;infrastructure cloud sécurisée de <strong>Supabase Inc.</strong>
        </p>
      </section>

      <section className="bg-white dark:bg-[#111827] rounded-xl border border-gray-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <h2 className="text-base sm:text-lg font-bold text-[#1F2937] dark:text-slate-100">
          3. Statut de la plateforme et Badge « Vérifié »
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          BARA agit en qualité de plateforme numérique de mise en relation et
          d&apos;annuaire professionnel, assurant une modération des profils et
          l&apos;attribution du badge « Vérifié », sans être partie aux contrats
          de prestation conclus entre clients et artisans.
        </p>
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
          4. Protection des données personnelles &amp; Droit applicable
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-300">
          Conformément à la <strong>Loi n° 2013-450 du 19 juin 2013</strong>{" "}
          relative à la protection des données à caractère personnel (ARTCI),
          vous disposez d&apos;un droit d&apos;accès, de rectification et de
          suppression de vos données. Les présentes mentions légales sont régies
          par le droit ivoirien, sous la compétence des juridictions d&apos;Abidjan.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-semibold pt-2">
        <Link
          href="/confidentialite"
          className="text-[#C2410C] dark:text-orange-400 hover:underline"
        >
          Politique de confidentialité &amp; Cookies →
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