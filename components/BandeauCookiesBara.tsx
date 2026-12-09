"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CLE_CONSENTEMENT = "bara-cookies-consent-ci";

export function BandeauCookiesBara() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const choix = localStorage.getItem(CLE_CONSENTEMENT);
      if (!choix) {
        setVisible(true);
      }
    } catch {}
  }, []);

  function enregistrerChoix(valeur: "accepte" | "refuse") {
    try {
      localStorage.setItem(CLE_CONSENTEMENT, valeur);
    } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Gestion des cookies"
      className="fixed bottom-16 md:bottom-4 inset-x-3 md:inset-x-auto md:right-4 md:max-w-md z-40 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-700 rounded-xl p-4 shadow-md text-[#1F2937] dark:text-slate-100"
    >
      <p className="text-xs font-bold text-[#1F2937] dark:text-slate-100">
        Données personnelles &amp; Cookies (Loi n° 2013-450 · ARTCI)
      </p>
      <p className="text-xs text-gray-600 dark:text-slate-300 mt-1 leading-relaxed">
        BARA utilise des traceurs techniques essentiels au bon fonctionnement du
        site et, avec votre accord, une mesure d&apos;audience anonyme.{" "}
        <Link
          href="/confidentialite#cookies"
          className="text-[#C2410C] dark:text-orange-400 font-semibold hover:underline"
        >
          En savoir plus
        </Link>
        .
      </p>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => enregistrerChoix("refuse")}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => enregistrerChoix("accepte")}
          className="text-xs font-bold px-3.5 py-1.5 rounded-lg bg-[#C2410C] hover:bg-[#EA580C] text-white transition cursor-pointer"
        >
          Accepter
        </button>
      </div>
    </aside>
  );
}