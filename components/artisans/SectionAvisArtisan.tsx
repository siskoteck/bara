"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star, Send, CheckCircle2, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { AvisRow } from "@/types/database";

export function SectionAvisArtisan({
  artisanId,
  artisanUserId,
  avisInitiaux,
}: {
  artisanId: string;
  artisanUserId: string | null;
  avisInitiaux: AvisRow[];
}) {
  const [avisListe, setAvisListe] = useState<AvisRow[]>(avisInitiaux);
  const [userId, setUserId] = useState<string | null>(null);
  const [auteur, setAuteur] = useState("");
  const [note, setNote] = useState(5);
  const [commentaire, setCommentaire] = useState("");
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState(false);

  useEffect(() => {
    let actif = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!actif) return;
      const u = data.session?.user;
      setUserId(u?.id ?? null);
      if (u?.user_metadata?.nom) {
        setAuteur(String(u.user_metadata.nom));
      }
    });
    return () => {
      actif = false;
    };
  }, []);

  const estProprietaireFiche = Boolean(userId && artisanUserId && userId === artisanUserId);
  const aDejaNote = Boolean(
    userId && avisListe.some((a) => (a as AvisRow & { user_id?: string }).user_id === userId)
  );

  async function handleSoumettreAvis(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) return;

    const nomPropre = auteur.trim() || "Client BARA Abidjan";
    const textePropre = commentaire.trim();

    if (textePropre.length < 8) {
      setErreur("Veuillez écrire un commentaire d'au moins 8 caractères.");
      return;
    }

    setEnvoiEnCours(true);
    setErreur("");
    setSucces(false);

    const { data, error } = await supabase
      .from("avis")
      .insert({
        artisan_id: artisanId,
        user_id: userId,
        auteur: nomPropre,
        note,
        commentaire: textePropre,
      })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        setErreur("Vous avez déjà publié un avis pour cet artisan.");
      } else {
        setErreur("Impossible d'enregistrer votre avis pour le moment.");
      }
      setEnvoiEnCours(false);
      return;
    }

    if (data) {
      const nouvelleListe = [data as AvisRow, ...avisListe];
      setAvisListe(nouvelleListe);
      const totalAvis = nouvelleListe.length;
      const moyenne = Number(
        (nouvelleListe.reduce((acc, item) => acc + Number(item.note || 0), 0) / totalAvis).toFixed(1)
      );
      await supabase
        .from("artisans")
        .update({ note: moyenne, avis: totalAvis })
        .eq("id", artisanId);
      setCommentaire("");
      setSucces(true);
    }
    setEnvoiEnCours(false);
  }

  return (
    <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
          <span>Avis clients vérifiés ({avisListe.length})</span>
        </h2>
      </div>

      {/* Formulaire d'ajout d'avis */}
      {!userId ? (
        <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-gray-700 font-medium">
            Vous avez fait appel à cet artisan à Abidjan ? Partagez votre expérience pour aider les autres clients.
          </p>
          <Link
            href={`/auth/login?redirect=/artisans/${artisanId}`}
            className="inline-flex items-center justify-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shrink-0 transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Se connecter pour noter</span>
          </Link>
        </div>
      ) : estProprietaireFiche ? null : aDejaNote || succes ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Merci ! Votre avis vérifié est publié sur la fiche de cet artisan.</span>
        </div>
      ) : (
        <form
          onSubmit={handleSoumettreAvis}
          className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 sm:p-5 space-y-4"
        >
          <p className="text-sm font-extrabold text-gray-900">
            Laisser un avis sur cet artisan
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div>
              <span className="block text-xs font-bold text-gray-600 mb-1">
                Votre note *
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((etoile) => (
                  <button
                    key={etoile}
                    type="button"
                    aria-label={`Donner ${etoile} étoile(s)`}
                    onClick={() => setNote(etoile)}
                    className="p-1 transition hover:scale-110"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        etoile <= note
                          ? "fill-amber-400 text-amber-500"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <label htmlFor="field-sectionavisartisan-1" className="block text-xs font-bold text-gray-600 mb-1">
                Votre nom ou prénom *
              </label>
              <input id="field-sectionavisartisan-1"
                type="text"
                required
                value={auteur}
                onChange={(e) => setAuteur(e.target.value)}
                placeholder="Ex : Kouassi Jean"
                className="w-full border border-gray-300 bg-white rounded-xl px-3.5 py-2 text-sm focus:border-orange-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="field-sectionavisartisan-2" className="block text-xs font-bold text-gray-600 mb-1">
              Votre retour d&apos;expérience *
            </label>
            <textarea id="field-sectionavisartisan-2"
              rows={3}
              required
              value={commentaire}
              onChange={(e) => setCommentaire(e.target.value)}
              placeholder="Ponctualité, qualité du travail, tarif respecté..."
              className="w-full border border-gray-300 bg-white rounded-xl px-3.5 py-2 text-sm focus:border-orange-600 focus:outline-none resize-none"
            />
          </div>

          {erreur && (
            <p className="text-xs font-bold text-red-600">{erreur}</p>
          )}

          <button
            type="submit"
            disabled={envoiEnCours}
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition"
          >
            <Send className="w-4 h-4" />
            <span>{envoiEnCours ? "Publication..." : "Publier mon avis"}</span>
          </button>
        </form>
      )}

      {/* Liste des avis existants */}
      {avisListe.length === 0 ? (
        <p className="text-xs sm:text-sm text-gray-500">
          Pas encore d'avis clients — contactez cet artisan sur WhatsApp ou laissez votre retour après intervention.
        </p>
      ) : (
        <div className="space-y-3">
          {avisListe.map((av) => (
            <div
              key={av.id}
              className="border border-gray-100 bg-gray-50 rounded-2xl p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-gray-900">
                    {av.auteur || "Client BARA"}
                  </span>
                  <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    Client vérifié
                  </span>
                </div>
                <span className="text-xs font-extrabold text-amber-700">
                  {av.note} / 5 ★
                </span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {av.commentaire}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}