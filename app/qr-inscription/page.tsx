"use client";
import Image from "next/image";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Download, Printer, Share2, ArrowLeft, QrCode } from "lucide-react";

const BASE_URL = "https://" + "bara-six-beta" + ".vercel.app";

export default function QrInscriptionPage() {
  const [cible, setCible] = useState<"artisan" | "client">("artisan");
  const [codeParrain, setCodeParrain] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const params = new URLSearchParams();
  if (cible === "artisan") params.set("role", "artisan");
  if (codeParrain.trim()) params.set("parrain", codeParrain.trim().toUpperCase());
  const qs = params.toString();
  const urlInscription = `${BASE_URL}/auth/register${qs ? `?${qs}` : ""}`;

  useEffect(() => {
    QRCode.toDataURL(urlInscription, {
      width: 600,
      margin: 2,
      color: {
        dark: "#111827",
        light: "#ffffff",
      },
      errorCorrectionLevel: "H",
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => {});
  }, [urlInscription]);

  function telechargerAffichePng() {
    if (!qrDataUrl) return;
    const canvas = canvasRef.current || document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1140;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fond blanc
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bandeau supérieur orange BARA
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(0, 0, canvas.width, 190);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 56px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BARA ABIDJAN", 450, 92);

    ctx.font = "600 28px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      cible === "artisan"
        ? "Inscrivez votre activité en 30 secondes"
        : "Trouvez un artisan qualifié près de chez vous",
      450,
      146
    );

    const img = document.createElement("img");
    img.onload = () => {
      ctx.drawImage(img, 175, 245, 550, 550);

      ctx.fillStyle = "#111827";
      ctx.font = "800 34px system-ui, -apple-system, sans-serif";
      ctx.fillText("Scannez avec l'appareil photo", 450, 865);

      ctx.fillStyle = "#4b5563";
      ctx.font = "600 25px system-ui, -apple-system, sans-serif";
      ctx.fillText("Inscription gratuite par WhatsApp ou E-mail", 450, 915);

      if (codeParrain.trim()) {
        ctx.fillStyle = "#ea580c";
        ctx.font = "800 26px system-ui, -apple-system, sans-serif";
        ctx.fillText(`Code parrain : ${codeParrain.trim().toUpperCase()}`, 450, 968);
      }

      ctx.fillStyle = "#9ca3af";
      ctx.font = "500 21px monospace";
      ctx.fillText(urlInscription, 450, 1055);

      const lien = document.createElement("a");
      lien.download = `qr-inscription-bara-${cible}.png`;
      lien.href = canvas.toDataURL("image/png");
      lien.click();
    };
    img.src = qrDataUrl;
  }

  const texteWa = `Scannez ce lien ou cliquez ici pour créer rapidement votre compte ${
    cible === "artisan" ? "artisan " : ""
  }sur BARA Abidjan : ${urlInscription}`;
  const lienWa = `https://` + `wa.me/?text=${encodeURIComponent(texteWa)}`;

  return (
    <div className="max-w-xl mx-auto px-4 py-10 space-y-6">
      <Link
        href="/auth/register"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-orange-700"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Retour à l&apos;inscription</span>
      </Link>

      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm text-center space-y-6">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-extrabold px-3 py-1 rounded-full">
            <QrCode className="w-3.5 h-3.5" />
            <span>ACCÈS RAPIDE MOBILE</span>
          </span>
          <h1 className="text-2xl font-black text-gray-900">
            QR Code d&apos;inscription <span className="text-orange-600">BARA</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Faites scanner ce code avec un téléphone pour ouvrir directement le formulaire de création de compte.
          </p>
        </div>

        {/* Sélecteur Artisan / Client */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl">
          <button
            type="button"
            onClick={() => setCible("artisan")}
            className={`py-2.5 rounded-lg text-xs sm:text-sm font-bold transition ${
              cible === "artisan"
                ? "bg-orange-600 text-white shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            🛠️ Compte Artisan
          </button>
          <button
            type="button"
            onClick={() => setCible("client")}
            className={`py-2.5 rounded-lg text-xs sm:text-sm font-bold transition ${
              cible === "client"
                ? "bg-white text-gray-900 shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            👤 Compte Client
          </button>
        </div>

        {/* Visuel QR Code */}
        <div className="flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed border-orange-200 rounded-2xl p-6 space-y-3">
          {qrDataUrl ? (
                        <Image unoptimized src={qrDataUrl}
              alt="QR Code inscription BARA Abidjan"
              className="w-60 h-60 sm:w-64 sm:h-64 rounded-xl bg-white p-2 shadow-xs" width={160} height={160} />
          ) : (
            <div className="w-60 h-60 flex items-center justify-center text-xs text-gray-400">
              Génération du QR Code...
            </div>
          )}
          <p className="text-xs font-mono text-gray-500 break-all">
            {urlInscription}
          </p>
        </div>

        {/* Code parrain optionnel */}
        <div className="text-left">
          <label htmlFor="field-page-1" className="block text-xs font-bold text-gray-700 mb-1">
            Intégrer un code parrain (optionnel)
          </label>
          <input id="field-page-1"
            type="text"
            value={codeParrain}
            onChange={(e) => setCodeParrain(e.target.value.toUpperCase())}
            placeholder="Ex: BARA-1234"
            className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm uppercase"
          />
        </div>

        {/* Actions téléchargement / impression / partage */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <button
            type="button"
            onClick={telechargerAffichePng}
            className="inline-flex items-center justify-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs py-3 px-4 rounded-xl transition"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger PNG</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-xs py-3 px-4 rounded-xl transition"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer</span>
          </button>

          <a
            href={lienWa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs py-3 px-4 rounded-xl transition"
          >
            <Share2 className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}