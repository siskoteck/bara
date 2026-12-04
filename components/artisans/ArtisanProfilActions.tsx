"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Share2, Lock, ThumbsUp, PhoneCall } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { genererLienWhatsApp } from "@/lib/whatsapp";
import { declencherPartageWhatsApp } from "@/lib/whatsappPartage";

export function ArtisanProfilActions({
  artisanId,
  artisanUserId,
  artisanName,
  artisanMetier,
  artisanCommune,
  telephone,
  telephone2,
  hasPhone = true,
  recommandationsInitiales = 0,
}: {
  artisanId: string;
  artisanUserId?: string | null;
  artisanName: string;
  artisanMetier: string;
  artisanCommune: string;
  telephone: string | null;
  telephone2?: string | null;
  hasPhone?: boolean;
  recommandationsInitiales?: number;
}) {
  const [userId, setUserId] = useState<string | null>(null);
  const [telLive, setTelLive] = useState<string | null>(telephone);
  const [tel2Live, setTel2Live] = useState<string | null>(telephone2 ?? null);
  const [dejaRecommande, setDejaRecommande] = useState(false);
  const [nbReco, setNbReco] = useState(recommandationsInitiales);
  const [chargementReco, setChargementReco] = useState(false);
  const [lienSecuriteCopie, setLienSecuriteCopie] = useState(false);

  useEffect(() => {
    let actif = true;

    async function initEtat() {
      const { data } = await supabase.auth.getSession();
      const uid = data.session?.user?.id ?? null;
      if (!actif) return;
      setUserId(uid);

      if (uid) {
        const { data: secArt } = await supabase
          .from("artisans_publics")
          .select("telephone, telephone_2")
          .eq("id", artisanId)
          .maybeSingle();
        if (actif && secArt) {
          setTelLive(secArt.telephone ?? telephone);
          setTel2Live(secArt.telephone_2 ?? telephone2 ?? null);
        }
        const { data: existant } = await supabase
          .from("recommandations_artisans")
          .select("id")
          .eq("artisan_id", artisanId)
          .eq("user_id", uid)
          .maybeSingle();
        if (actif) setDejaRecommande(Boolean(existant));
      }
    }

    initEtat();

    const { data: sub } = supabase.auth.onAuthStateChange((_ev, session) => {
      if (actif) setUserId(session?.user?.id ?? null);
    });

    return () => {
      actif = false;
      sub.subscription.unsubscribe();
    };
  }, [artisanId]);

  const connecte = Boolean(userId);
  const estProprietaire = Boolean(userId && artisanUserId && userId === artisanUserId);

  async function handleBasculerRecommandation() {
    if (!userId || estProprietaire || chargementReco) return;
    setChargementReco(true);

    if (dejaRecommande) {
      const { error } = await supabase
        .from("recommandations_artisans")
        .delete()
        .eq("artisan_id", artisanId)
        .eq("user_id", userId);
      if (!error) {
        setDejaRecommande(false);
        setNbReco((n) => Math.max(0, n - 1));
      }
    } else {
      const { error } = await supabase
        .from("recommandations_artisans")
        .insert({ artisan_id: artisanId, user_id: userId });
      if (!error) {
        setDejaRecommande(true);
        setNbReco((n) => n + 1);
      }
    }

    setChargementReco(false);
  }

  const lienWa = telLive ? genererLienWhatsApp(telLive, artisanName) : "";
  const digits = (telLive || "").replace(/\D/g, "");
  const lienWa8 =
    digits.length === 10 && digits.startsWith("0")
      ? `https://` + `wa.me/225${digits.slice(2)}`
      : "";

  const urlFiche =
    typeof window !== "undefined"
      ? window.location.href
      : `https://` + `bara-six-beta` + `.vercel.app/artisans/${artisanId}`;

  const textePartage = `🛡️ Partage de sécurité BARA Abidjan : J'ai contacté ${artisanName} (${artisanMetier} à ${artisanCommune}${telLive ? ` - Tél : ${telLive}` : ""}). Fiche vérifiable ici : ${urlFiche}`;
  const waAct = new URL("https://whatsapp.com"); waAct.searchParams.set("text", textePartage); const lienPartageWa = waAct.toString();

  function copierPartageSecurite() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(textePartage);
      setLienSecuriteCopie(true);
      setTimeout(() => setLienSecuriteCopie(false), 2500);
    }
  }

  return (
    <div className="space-y-3">
      {telLive || tel2Live || hasPhone ? (
        connecte ? (
          <div className="space-y-2">
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3.5 space-y-2.5">
              {telLive && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-gray-500">
                      Téléphone principal (WhatsApp &amp; Appel)
                    </p>
                    <p className="text-sm sm:text-base font-black text-gray-900 tracking-wide">
                      {telLive}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${telLive.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 border border-gray-300 text-gray-900 font-bold text-xs px-3.5 py-2 rounded-xl transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
                      <span>Appeler</span>
                    </a>
                    <a
                      href={lienWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs px-3.5 py-2 rounded-xl transition shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {tel2Live && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-gray-200/80">
                  <div>
                    <p className="text-xs font-bold text-gray-500">
                      2e numéro de téléphone (Appel direct)
                    </p>
                    <p className="text-sm sm:text-base font-black text-gray-900 tracking-wide">
                      {tel2Live}
                    </p>
                  </div>
                  <a
                    href={`tel:${tel2Live.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 border border-gray-300 text-gray-900 font-bold text-xs px-3.5 py-2 rounded-xl transition shrink-0"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
                    <span>Appeler</span>
                  </a>
                </div>
              )}
            </div>

            {telLive && lienWa8 && lienWa8 !== lienWa && (
              <p className="text-xs text-gray-500 text-right">
                WhatsApp ne s&apos;ouvre pas ?{" "}
                <a
                  href={lienWa8}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 font-bold underline"
                >
                  Format 8 chiffres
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
            <span>Connectez-vous pour voir les numéros et contacter cet artisan</span>
          </Link>
        )
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        {!estProprietaire && (
          connecte ? (
            <button
              type="button"
              disabled={chargementReco}
              onClick={handleBasculerRecommandation}
              className={`inline-flex items-center gap-1.5 font-bold text-xs py-2 px-3.5 rounded-full border transition ${
                dejaRecommande
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                  : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200"
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>
                {dejaRecommande ? "Artisan recommandé" : "Recommander cet artisan"} ({nbReco})
              </span>
            </button>
          ) : (
            <Link
              href={`/auth/login?redirect=/artisans/${artisanId}`}
              className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs py-2 px-3.5 rounded-full transition"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Recommander cet artisan ({nbReco})</span>
            </Link>
          )
        )}

        <div className="flex flex-wrap items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={copierPartageSecurite}
            className="inline-flex items-center gap-1.5 text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 border border-gray-200 font-semibold text-xs py-1.5 px-3 rounded-full transition"
          >
            <span>{lienSecuriteCopie ? "✅ Lien copié !" : "📋 Copier"}</span>
          </button>
          <button type="button" onClick={() => declencherPartageWhatsApp(`Partage sécurité - ${artisanName}`, textePartage, urlFiche)} className="inline-flex items-center gap-1.5 text-emerald-800 hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 font-bold text-xs py-1.5 px-3 rounded-full transition cursor-pointer">
            <Share2 className="w-3.5 h-3.5" />
            <span>Partage sécurité WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}