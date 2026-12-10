"use client";
import Image from "next/image";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface RealisationsUploadProps {
  userId: string;
  photosActuelles: string[];
  onChange: (nouvellesPhotos: string[]) => void;
  metier?: string;
  commune?: string;
}

const MAX_MEDIAS = 6;

export function estUrlVideo(url: string): boolean {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url);
}

function slugSeo(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
}

function convertirWebpSeo(file: File, maxDim = 1200, qualite = 0.78): Promise<Blob> {
  return new Promise((resolve) => {
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => resolve(blob || file),
        "image/webp",
        qualite
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

export function RealisationsUpload({
  userId,
  photosActuelles,
  onChange,
  metier,
  commune,
}: RealisationsUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [erreur, setErreur] = useState("");

  const slugMetier = slugSeo(metier || "artisan") || "artisan";
  const slugCommune = slugSeo(commune || "abidjan") || "abidjan";

  async function handleAjouterMedias(e: React.ChangeEvent<HTMLInputElement>) {
    const fichiers = Array.from(e.target.files || []);
    if (fichiers.length === 0) return;

    setErreur("");

    const placesRestantes = MAX_MEDIAS - photosActuelles.length;
    if (placesRestantes <= 0) {
      setErreur(`Vous avez atteint la limite de ${MAX_MEDIAS} photos/vidéos.`);
      return;
    }

    const aTraiter = fichiers.slice(0, placesRestantes);

    try {
      setUploading(true);

      const envois = aTraiter.map(async (file, idx) => {
        const estImage = file.type.startsWith("image/");
        const estVideo = file.type.startsWith("video/");

        if (!estImage && !estVideo) {
          throw new Error(`Format non supporté pour "${file.name}".`);
        }
        if (estImage && file.size > 15 * 1024 * 1024) {
          throw new Error(`La photo "${file.name}" dépasse 15 Mo.`);
        }
        if (estVideo && file.size > 50 * 1024 * 1024) {
          throw new Error(`La vidéo "${file.name}" dépasse 50 Mo.`);
        }

        let fichierFinal: Blob | File = file;
        let extension = "webp";
        let contentType = "image/webp";

        if (estImage) {
          fichierFinal = await convertirWebpSeo(file, 1200, 0.78);
        } else {
          const extBrute = (file.name.split(".").pop() || "mp4").toLowerCase();
          extension = ["mp4", "webm", "mov"].includes(extBrute) ? extBrute : "mp4";
          contentType = file.type || "video/mp4";
        }

        const numeroChantier = photosActuelles.length + idx + 1;
        const chemin = `${userId}/${slugMetier}-${slugCommune}-chantier-${numeroChantier}-${Date.now().toString(36)}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(chemin, fichierFinal, {
            contentType,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("avatars")
          .getPublicUrl(chemin);

        return urlData.publicUrl;
      });

      const nouvellesUrls = await Promise.all(envois);

      if (nouvellesUrls.length > 0) {
        const listeFinale = [...photosActuelles, ...nouvellesUrls];

        const { error: updateError } = await supabase
          .from("artisans")
          .update({ realisations: listeFinale })
          .eq("user_id", userId);

        if (updateError) throw updateError;

        onChange(listeFinale);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "message" in err
          ? String((err as { message: unknown }).message)
          : "Erreur lors de l'envoi des fichiers.";
      setErreur(msg);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSupprimerMedia(urlASupprimer: string) {
    const listeMiseAJour = photosActuelles.filter((u) => u !== urlASupprimer);

    const { error } = await supabase
      .from("artisans")
      .update({ realisations: listeMiseAJour })
      .eq("user_id", userId);

    if (!error) {
      onChange(listeMiseAJour);
    }
  }

  return (
    <div className="p-4 rounded-xl border border-gray-200 bg-gray-50">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <p className="font-semibold text-sm text-gray-900">
            Photos &amp; Vidéos de mes réalisations ({photosActuelles.length}/{MAX_MEDIAS})
          </p>
          <p className="text-xs text-gray-500">
            Optimisation automatique WebP SEO · Photos (15 Mo max) ou courte vidéo MP4 (50 Mo max).
          </p>
        </div>

        {photosActuelles.length < MAX_MEDIAS && (
          <label
            htmlFor="field-realisationsupload-1"
            className="cursor-pointer bg-[#C2410C] hover:bg-[#EA580C] text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
          >
            {uploading ? "Optimisation & envoi..." : "+ Ajouter photos / vidéos"}
            <input
              id="field-realisationsupload-1"
              type="file"
              accept="image/*,video/mp4,video/webm,video/quicktime"
              multiple
              onChange={handleAjouterMedias}
              disabled={uploading}
              className="hidden"
            />
          </label>
        )}
      </div>

      {erreur && <p className="text-red-600 text-xs mb-3">{erreur}</p>}

      {photosActuelles.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
          {photosActuelles.map((url, index) => (
            <div key={url + index} className="relative group aspect-square">
              {estUrlVideo(url) ? (
                <div className="w-full h-full rounded-lg border border-gray-200 bg-gray-900 overflow-hidden relative">
                  <video
                    src={url}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <span className="absolute bottom-1 left-1 bg-black/75 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                    Vidéo
                  </span>
                </div>
              ) : (
                <Image
                  unoptimized
                  src={url}
                  alt={`Chantier ${metier || "artisan"} à ${commune || "Abidjan"} — réalisation ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg border border-gray-200"
                  fill
                  sizes="(max-width: 640px) 33vw, 150px"
                />
              )}

              <button
                type="button"
                onClick={() => handleSupprimerMedia(url)}
                title="Supprimer"
                className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center shadow hover:bg-red-700 cursor-pointer"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}