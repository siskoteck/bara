import Link from "next/link";
import { ClipboardList, UserCog, Siren } from "lucide-react";
import { InterrupteurDisponibilite } from "@/components/artisan/InterrupteurDisponibilite";

export default function DashboardArtisanPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Espace Artisan</h1>
        <p className="text-sm text-gray-600 mt-1">
          Gérez votre disponibilité en temps réel et répondez aux demandes de travaux à Abidjan.
        </p>
      </div>

      <InterrupteurDisponibilite />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/demandes-clients"
          className="bg-white rounded-2xl border border-gray-200 hover:border-orange-500 p-5 shadow-xs transition space-y-1.5"
        >
          <ClipboardList className="w-5 h-5 text-orange-600" />
          <h2 className="font-extrabold text-sm text-gray-900">Demandes clients</h2>
          <p className="text-xs text-gray-500">
            Consultez les chantiers et dépannages publiés près de chez vous.
          </p>
        </Link>

        <Link
          href="/mon-profil"
          className="bg-white rounded-2xl border border-gray-200 hover:border-orange-500 p-5 shadow-xs transition space-y-1.5"
        >
          <UserCog className="w-5 h-5 text-orange-600" />
          <h2 className="font-extrabold text-sm text-gray-900">Mon profil &amp; photos</h2>
          <p className="text-xs text-gray-500">
            Mettez à jour votre métier, commune, tarif et photos de réalisations.
          </p>
        </Link>

        <Link
          href="/sos-urgence"
          className="bg-white rounded-2xl border border-gray-200 hover:border-red-500 p-5 shadow-xs transition space-y-1.5"
        >
          <Siren className="w-5 h-5 text-red-600" />
          <h2 className="font-extrabold text-sm text-gray-900">Page SOS Urgence</h2>
          <p className="text-xs text-gray-500">
            Vérifiez votre position dans la liste des interventions rapides.
          </p>
        </Link>
      </div>
    </div>
  );
}