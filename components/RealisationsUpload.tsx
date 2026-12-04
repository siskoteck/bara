"use client";
import Image from "next/image";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { compresserImage } from "@/lib/compressionImage";

interface RealisationsUploadProps {
  userId: string;
  photosActuelles: string[];
  onChange: (nouvellesPhotos: string[]) => void;
}

const MAX_MEDIAS = 6;

export function estUrlVideo(url: string): boolean {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url);
}

export function RealisationsUpload({
  userId,
  photosActuelles,
  onChange,
}: RealisationsUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [erreur, setErreur] = useState("");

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
      const nouvellesUrls: string[] = [];

      for (const file of aTraiter) {
        const estImage = file.type.startsWith("image/");
        const estVideo = file.type.startsWith("video/");

        if (!estImage && !estVideo) {
          setErreur(`Format non supporté pour "${file.name}".`);
          continue;
        }

        if (estImage && file.size > 15 * 1024 * 1024) {
          setErreur(`La photo "${file.name}" dépasse 15 Mo et a été ignorée.`);
          continue;
        }

        if (estVideo && file.size > 50 * 1024 * 1024) {
          setErreur(`La vidéo "${file.name}" dépasse 50 Mo. Filmez une séquence plus courte (15-30 sec).`);
          continue;
        }

        let fichierFinal: Blob | File = file;
        let extension = "jpg";
        let contentType = "image/jpeg";

        if (estImage) {
          fichierFinal = await compresserImage(file, 1200, 0.8);
        } else {
          const extBrute = (file.name.split(".").pop() || "mp4").toLowerCase();
          extension = ["mp4", "webm", "mov"].includes(extBrute) ? extBrute : "mp4";
          contentType = file.type || "video/mp4";
        }

        const chemin = `${userId}/realisation-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}.${extension}`;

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

        nouvellesUrls.push(urlData.publicUrl);
      }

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
      console.error("Erreur upload réalisations:", err);
      const msg =
        typeof err === "object" && err !== null && "message" in err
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
            Montrez vos chantiers en photo (15 Mo max) ou courte vidéo MP4/MOV (50 Mo max).
          </p>
        </div>

        {photosActuelles.length < MAX_MEDIAS && (
          <label htmlFor="field-realisationsupload-1" className="cursor-pointer bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">
            {uploading ? "Envoi en cours..." : "+ Ajouter photos / vidéos"}
            <input id="field-realisationsupload-1"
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
                    ▶ Vidéo
                  </span>
                </div>
              ) : (
                                <Image unoptimized src={url}
                  alt={`Réalisation ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg border border-gray-200" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              )}

              <button
                type="button"
                onClick={() => handleSupprimerMedia(url)}
                title="Supprimer"
                className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center shadow hover:bg-red-700"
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