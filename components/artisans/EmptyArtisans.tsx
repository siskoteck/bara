import Link from "next/link";

type EmptyArtisansProps = {
  titre?: string;
  sousTitre?: string;
  afficherBouton?: boolean;
};

export function EmptyArtisans({
  titre = "Aucun artisan trouvé dans cette zone",
  sousTitre = "Soyez le premier artisan de votre quartier sur BARA. Profil gratuit • Badge vérifié • Clients près de chez vous.",
  afficherBouton = true,
}: EmptyArtisansProps) {
  return (
    <div className="w-full rounded-3xl border border-dashed border-blue-200 bg-blue-50/40 px-6 py-10 text-center">
      <div className="text-4xl mb-3">🛠️</div>

      <h3 className="text-lg sm:text-xl font-black text-gray-900">
        {titre}
      </h3>

      <p className="mt-2 text-sm text-gray-600 max-w-md mx-auto">
        {sousTitre}
      </p>

      {afficherBouton ? (
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/demande"
            className="inline-flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-2xl shadow-sm transition"
          >
            Faire une demande
          </Link>
          <Link
            href="/mon-profil"
            className="inline-flex items-center justify-center bg-white border border-blue-200 hover:border-blue-400 text-blue-800 font-bold text-sm sm:text-base px-6 py-3.5 rounded-2xl transition"
          >
            Créer mon profil artisan
          </Link>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-blue-900">
        <span>✅ Artisans vérifiés</span>
        <span>💬 WhatsApp direct</span>
        <span>📍 Près de chez vous</span>
      </div>
    </div>
  );
}
