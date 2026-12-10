"use client";
import Image from "next/image";

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Play } from "lucide-react";

function estVideo(url: string): boolean {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url);
}

export function GalerieRealisationsLightbox({
  photos,
  nomArtisan,
  metier,
  commune,
  quartier,
}: {
  photos: string[];
  nomArtisan: string;
  metier?: string | null;
  commune?: string | null;
  quartier?: string | null;
}) {
  const [indexOuvert, setIndexOuvert] = useState<number | null>(null);
  const [decalageX, setDecalageX] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = photos.length;
  const lieuTexte = commune ? (quartier ? `${commune} (${quartier})` : commune) : "Abidjan";
  const labelMetier = metier || "Artisan";

  function allerPrecedente() {
    setIndexOuvert((prev) => (prev === null ? null : (prev - 1 + total) % total));
    setDecalageX(0);
  }

  function allerSuivante() {
    setIndexOuvert((prev) => (prev === null ? null : (prev + 1) % total));
    setDecalageX(0);
  }

  useEffect(() => {
    if (indexOuvert === null) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIndexOuvert(null);
      if (e.key === "ArrowLeft") allerPrecedente();
      if (e.key === "ArrowRight") allerSuivante();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [indexOuvert, total]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches.item(0)?.clientX ?? null;
  }

  function handleTouchMove(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const currentX = e.touches.item(0)?.clientX ?? touchStartX.current;
    setDecalageX(currentX - touchStartX.current);
  }

  function handleTouchEnd() {
    if (touchStartX.current === null) return;
    if (decalageX > 45) {
      allerPrecedente();
    } else if (decalageX < -45) {
      allerSuivante();
    } else {
      setDecalageX(0);
    }
    touchStartX.current = null;
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {photos.map((url, idx) => (
          <button
            key={url + idx}
            type="button"
            onClick={() => {
              setDecalageX(0);
              setIndexOuvert(idx);
            }}
            className="group relative overflow-hidden rounded-xl border border-gray-200 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {estVideo(url) ? (
              <>
                <video
                  src={url}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-32 sm:h-40 object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-orange-600/90 text-white flex items-center justify-center shadow-lg">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </span>
                <span className="absolute bottom-2 left-2 bg-black/70 text-white text-xs font-extrabold px-2 py-0.5 rounded">
                  Vidéo
                </span>
              </>
            ) : (
              <>
                                <Image unoptimized src={url}
                  alt={`${labelMetier} à ${lieuTexte} — réalisation ${idx + 1} par ${nomArtisan}`}
                  className="w-full h-32 sm:h-40 object-cover transition-transform duration-300 group-hover:scale-105"
                  width={600}
                  height={450}
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                <span className="sr-only">{labelMetier} · {lieuTexte}</span>
                <span className="absolute bottom-2 right-2 bg-black/60 text-white p-1.5 rounded-lg opacity-85 group-hover:opacity-100 transition">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </>
            )}
          </button>
        ))}
      </div>
      {indexOuvert !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between select-none touch-pan-y"
          onClick={() => setIndexOuvert(null)}
        >
          <div
            className="flex items-center justify-between px-4 py-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs sm:text-sm font-bold">
              {nomArtisan} •{" "}
              <span className="text-orange-400 font-extrabold">
                {indexOuvert + 1} / {total}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIndexOuvert(null)}
              aria-label="Fermer la visionneuse"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center px-3 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {total > 1 && (
              <button
                type="button"
                onClick={allerPrecedente}
                aria-label="Média précédent"
                className="hidden sm:flex absolute left-4 z-10 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div
              style={{
                transform: `translateX(${decalageX}px)`,
                transition: decalageX === 0 ? "transform 0.2s ease-out" : "none",
              }}
              className="max-h-[75vh] max-w-full flex items-center justify-center"
            >
              {estVideo(photos[indexOuvert]) ? (
                <video
                  key={photos[indexOuvert]}
                  src={photos[indexOuvert]}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] max-w-full rounded-xl shadow-2xl bg-black"
                />
              ) : (
                                <Image unoptimized src={photos[indexOuvert]}
                  alt={`${labelMetier} à ${lieuTexte} — réalisation ${indexOuvert + 1} par ${nomArtisan}`}
                  className="max-h-[75vh] max-w-full w-auto object-contain rounded-xl shadow-2xl"
                  width={1200}
                  height={900}
                  sizes="100vw"
                />
              )}
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={allerSuivante}
                aria-label="Média suivant"
                className="hidden sm:flex absolute right-4 z-10 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          <div
            className="px-4 py-3 flex flex-col items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {total > 1 && (
              <>
                <p className="text-xs text-gray-600 sm:hidden">
                  👈 Glissez avec le doigt pour faire défiler 👉
                </p>
                <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                  {photos.map((thumb, idx) => (
                    <button
                      key={thumb + idx}
                      type="button"
                      onClick={() => {
                        setDecalageX(0);
                        setIndexOuvert(idx);
                      }}
                      className={`w-12 h-12 rounded-lg overflow-hidden border-2 shrink-0 bg-gray-900 relative transition ${
                        idx === indexOuvert
                          ? "border-orange-500 scale-105"
                          : "border-transparent opacity-55 hover:opacity-90"
                      }`}
                    >
                      {estVideo(thumb) ? (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <Play className="w-4 h-4 fill-current" />
                        </div>
                      ) : (
                                                <Image unoptimized src={thumb}
                          alt={`Miniature ${idx + 1}`}
                          className="w-full h-full object-cover" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
