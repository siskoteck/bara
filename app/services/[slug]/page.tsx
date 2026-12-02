import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { ArrowLeft, MapPin, Wrench } from "lucide-react";
import { METIERS, COMMUNES } from "@/lib/constantes";
import { ArtisanCard } from "@/components/artisans/ArtisanCard";
import type { Artisan } from "@/lib/types";

const SITE_URL = "https://" + "bara-six-beta" + ".vercel.app";

function slugifier(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function decoderSlug(slug: string): { metier: string; commune: string } | null {
  for (const m of METIERS) {
    const sm = slugifier(m);
    for (const c of COMMUNES) {
      const sc = slugifier(c);
      if (`${sm}-${sc}` === slug) {
        return { metier: m, commune: c };
      }
    }
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = decoderSlug(slug);

  if (!info) {
    return {
      metadataBase: new URL(SITE_URL),
      title: "Service artisan introuvable | BARA Abidjan",
    };
  }

  const titre = `${info.metier} à ${info.commune} (Abidjan) — Devis & WhatsApp | BARA`;
  const desc = `Trouvez un ${info.metier.toLowerCase()} disponible et vérifié à ${info.commune}, Abidjan. Intervention rapide, avis clients et contact direct sur WhatsApp avec BARA.`;

  return {
    metadataBase: new URL(SITE_URL),
    title: titre,
    description: desc,
    alternates: { canonical: `${SITE_URL}/services/${slug}` },
    openGraph: {
      title: titre,
      description: desc,
      url: `${SITE_URL}/services/${slug}`,
      siteName: "BARA Abidjan",
      locale: "fr_CI",
      type: "website",
    },
  };
}

export default async function ServiceCommunePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = decoderSlug(slug);

  if (!info) {
    notFound();
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let artisansCommune: Artisan[] = [];
  let autresAbidjan: Artisan[] = [];

  if (url && key) {
    const sb = createClient(url, key);
    const { data } = await sb
      .from("artisans_publics")
      .select("*")
      .ilike("metier", `%${info.metier.split("/")[0].trim()}%`)
      .order("verifie", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(40);

    const tous = (data as Artisan[]) || [];
    artisansCommune = tous.filter(
      (a) => (a.commune || "").toLowerCase() === info.commune.toLowerCase()
    );
    autresAbidjan = tous.filter(
      (a) => (a.commune || "").toLowerCase() !== info.commune.toLowerCase()
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[85vh]">
      <div className="space-y-3">
        <Link
          href="/artisans"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-orange-700"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Tous les artisans à Abidjan</span>
        </Link>

        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-orange-700">
            <span className="inline-flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full">
              <Wrench className="w-3.5 h-3.5" />
              <span>{info.metier}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5" />
              <span>{info.commune}, Abidjan</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
            {info.metier} à {info.commune} (Abidjan)
          </h1>
          <p className="text-sm text-gray-600 max-w-3xl leading-relaxed">
            Besoin d&apos;un <strong>{info.metier.toLowerCase()}</strong> fiable à{" "}
            <strong>{info.commune}</strong> ? Consultez les professionnels référencés sur{" "}
            <strong>BARA Abidjan</strong>, comparez les recommandations et échangez directement sur WhatsApp.
          </p>
        </div>
      </div>

      {artisansCommune.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-lg font-black text-gray-900">
            {artisansCommune.length} {info.metier.toLowerCase()}(s) disponible(s) à {info.commune}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {artisansCommune.map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        </section>
      ) : (
        <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-gray-700">
            Aucun profil enregistré précisément à <strong>{info.commune}</strong> pour ce métier pour le moment. Publiez votre demande gratuite pour recevoir des propositions rapides.
          </p>
          <Link
            href="/demande"
            className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shrink-0 transition"
          >
            Poster ma demande gratuite
          </Link>
        </div>
      )}

      {autresAbidjan.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-base sm:text-lg font-black text-gray-900">
            Autres {info.metier.toLowerCase()}s disponibles à proximité (Abidjan)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {autresAbidjan.slice(0, 9).map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3">
        <h2 className="text-sm font-black text-gray-900">
          Rechercher un {info.metier.toLowerCase()} dans une autre commune d&apos;Abidjan
        </h2>
        <div className="flex flex-wrap gap-2">
          {COMMUNES.filter((c) => c !== info.commune).map((c) => (
            <Link
              key={c}
              href={`/services/${slugifier(info.metier)}-${slugifier(c)}`}
              className="text-xs font-semibold bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-orange-700 border border-gray-200 px-3 py-1.5 rounded-full transition"
            >
              {info.metier} à {c}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}