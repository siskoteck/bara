"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Share2, Link2, Check, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { genererLienWhatsApp } from "@/lib/whatsapp";

export function ArtisanProfilActions({
  artisanId,
  artisanName,
  artisanMetier,
  artisanCommune,
  telephone,
}: {
  artisanId: string;
  artisanName: string;
  artisanMetier: string;
  artisanCommune: string;
  telephone: string | null;
}) {
  const [connecte, setConnecte] = useState(false);
  const [copie, setCopie] = useState(false);

  useEffect(() => {
    let actif = true;
    supabase.auth.getSession().then(({ data }) => {
      if (actif) setConnecte(Boolean(data.session?.user));
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, session) => {
      if (actif) setConnecte(Boolean(session?.user));
    });
    return () => {
      actif = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const lienWa = telephone ? genererLienWhatsApp(telephone, artisanName) : "";
  const digits = (telephone || "").replace(/\D/g, ""); const lienWa8 = digits.length === 10 && digits.startsWith("0") ? `https://wa.me{digits.slice(2)}` : "";
  const urlFiche =
    typeof window !== "undefined"
      ? window.location.href
      : `https://vercel.app{artisanId}`;

  const textePartage = `Découvrez ${artisanName} (${artisanMetier} à ${artisanCommune}) sur BARA Abidjan : ${urlFiche}`;

  return (
    <div className="space-y-3">
      {telephone ? (
        connecte ? (
          <div className="space-y-2">
            <a
              href={lienWa}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm py-3.5 px-5 rounded-2xl transition shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Contacter {artisanName} sur WhatsApp</span>
            </a>
            {lienWa8 && lienWa8 !== lienWa && (
              <p className="text-[11px] text-gray-500 text-center">
                Le lien ne s&apos;ouvre pas ?{" "}
                <a
                  href={lienWa8}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 font-bold underline"
                >
                  Essayer le format WhatsApp 8 chiffres
                </a>
              </p>
            )}
          </div>
        ) : (
          <Link
            href={`/auth/login?redirect=/artisans/${artisanId}`}
            className="w-full inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm py-3.5 px-5 rounded-2xl transition shadow-sm"
          >
            <Lock className="w-4 h-4" />
            <span>Connectez-vous pour contacter cet artisan sur WhatsApp</span>
          </Link>
        )
      ) : null}

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <a
          href={`https://` + `wa.me/?text=${encodeURIComponent(textePartage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs py-2.5 px-3 rounded-xl transition"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Partager sur WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => {
            if (typeof navigator !== "undefined" && navigator.clipboard) {
              navigator.clipboard.writeText(urlFiche);
              setCopie(true);
              setTimeout(() => setCopie(false), 2500);
            }
          }}
          className="inline-flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs py-2.5 px-3 rounded-xl transition"
        >
          {copie ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Link2 className="w-3.5 h-3.5" />}
          <span>{copie ? "Lien copié !" : "Copier le lien"}</span>
        </button>
      </div>
    </div>
  );
}