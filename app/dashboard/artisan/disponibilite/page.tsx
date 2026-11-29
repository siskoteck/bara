import { InterrupteurDisponibilite } from "@/components/artisan/InterrupteurDisponibilite";

export default function DisponibilitePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Ma disponibilité</h1>
        <p className="text-sm text-gray-600 mt-1">
          Indiquez aux clients d&apos;Abidjan si vous êtes libre pour intervenir immédiatement.
        </p>
      </div>
      <InterrupteurDisponibilite />
    </div>
  );
}