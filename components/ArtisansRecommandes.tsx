"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, Star, BadgeCheck, Lock, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { genererLienWhatsApp } from "@/lib/whatsapp";

export interface ArtisanRecommande {
  id: string;
  name: string;
  metier: string;
  commune: string | null;
  quartier?: string | null;
  disponible?: boolean | null;
  note?: number | null;
  avis?: number | null;
  telephone: string | null;
  avatar_url?: string | null;
  verifie?: boolean | null;
}

export function ArtisansRecommandes({ artisansInitiaux = [] }: { artisansInitiaux?: ArtisanRecommande[] }) {
  const [artisans, setArtisans] = useState<ArtisanRecommande[]>(artisansInitiaux);
  const [utilisateurConnecte, setUtilisateurConnecte] = useState(false);
  const [loading, setLoading] = useState(artisansInitiaux.length === 0);

  useEffect(() => {
    let actif = true;

    async function chargerArtisans() {
      const resSession = await supabase.auth.getSession();
      if (!actif) return;
      setUtilisateurConnecte(Boolean(resSession.data.session?.user));

      if (artisansInitiaux.length === 0) {
        const resArtisans = await supabase
          .from("artisans")
          .select("id, name, metier, commune, quartier, disponible, note, avis, telephone, avatar_url, verifie")
          .order("verifie", { ascending: false })
          .limit(6);
        if (!actif) return;
        if (!resArtisans.error && resArtisans.data) {
          setArtisans(resArtisans.data);
        }
      }
      setLoading(false);
    }

    chargerArtisans();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (actif) setUtilisateurConnecte(Boolean(session?.user));
    });

    return () => {
      actif = false;
      listener.subscription.unsubscribe();
    };
  }, [artisansInitiaux]);

  if (loading) {
    return (
      <section className="py-16 bg-orange-50/50 border-t border-b border-orange-100">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500">
          Chargement des artisans recommandés...
        </div>
      </section>
    );
  }

  if (artisans.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-orange-50/50 border-t border-b border-orange-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Artisans recommandés à Abidjan
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Des professionnels disponibles dans votre commune
            </p>
          </div>
          <Link
            href="/artisans"
            className="text-orange-700 font-bold hover:underline text-sm"
          >
            Voir tout l&apos;annuaire →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {artisans.map((artisan) => {
            const initiales = artisan.name
              ? artisan.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)
              : "A";

            return (
              <div
                key={artisan.id}
                className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    {artisan.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={artisan.avatar_url}
                        alt={artisan.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-orange-500 shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-lg font-bold border border-orange-200 shrink-0">
                        {initiales}
                      </div>
                    )}

                    <div>
                      <h3 className="font-bold text-lg text-gray-900">
                        {artisan.name}
                      </h3>
                      <p className="text-orange-700 font-semibold text-sm">
                        {artisan.metier}
                      </p>
                      {artisan.commune && (
                        <p className="text-gray-500 text-xs mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {artisan.commune}
                            {artisan.quartier ? ` (${artisan.quartier})` : ""}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Badges : Note, Vérifié, Disponibilité */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {artisan.note ? (
                      <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-800 border border-yellow-200 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>
                          {artisan.note} ({artisan.avis ?? 0})
                        </span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center bg-gray-100 text-gray-600 text-xs px-2.5 py-0.5 rounded-full">
                        Nouveau
                      </span>
                    )}

                    {artisan.verifie && (
                      <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        <span>Vérifié</span>
                      </span>
                    )}

                    {artisan.disponible !== false && (
                      <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span>Disponible</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <Link
                    href={`/artisans/${artisan.id}`}
                    className="flex-1 text-center py-2.5 px-3 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
                  >
                    Voir le profil
                  </Link>

                  {utilisateurConnecte ? (
                    artisan.telephone && (
                      <a
                        href={genererLienWhatsApp(
                          artisan.telephone,
                          artisan.name,
                          `Bonjour ${artisan.name}, j'ai vu votre profil (${artisan.metier}) sur BARA Abidjan et j'aimerais vous contacter pour un travail.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                    )
                  ) : (
                    <Link
                      href={`/auth/login?redirect=/artisans/${artisan.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Se connecter</span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}