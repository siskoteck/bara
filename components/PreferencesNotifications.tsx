"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const OPTIONS_BARA = [
  { key: "demande_directe", label: "Demandes directes clients", desc: "Alerte immédiate lorsqu'un client vous écrit directement." },
  { key: "nouvelle_demande", label: "Nouveaux chantiers dans votre commune", desc: "Chantiers publiés correspondant à votre métier et zone." },
  { key: "badge_verifie", label: "Validation du badge Vérifié", desc: "Confirmation lorsque l'équipe BARA valide votre profil." },
  { key: "rappel_photos", label: "Conseils de visibilité", desc: "Rappels pour compléter vos photos de réalisations." },
];

export function PreferencesNotifications({ userId }: { userId?: string }) {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    demande_directe: true,
    nouvelle_demande: true,
    badge_verifie: true,
    rappel_photos: true,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!userId) return;
    supabase
      .from("artisans")
      .select("preferences_notifs")
      .eq("user_id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.preferences_notifs) {
          setPrefs((prev) => ({ ...prev, ...data.preferences_notifs }));
        }
      });
  }, [userId]);

  async function togglePref(key: string) {
    if (!userId || saving) return;
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    setSaving(true);
    const { error } = await supabase
      .from("artisans")
      .update({ preferences_notifs: next })
      .eq("user_id", userId);
    setSaving(false);
    if (!error) toast.success("Préférences enregistrées.");
  }

  async function viderHistorique() {
    if (!userId || !confirm("Supprimer tout votre historique de notifications ?")) return;
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("user_id", userId)
      .eq("site", "bara");
    if (!error) toast.success("Historique de notifications vidé.");
  }

  if (!userId) return null;

  return (
    <div className="mt-4 rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#C2410C]" />
          <h4 className="text-sm font-bold text-gray-900 dark:text-slate-100">
            Types d&apos;alertes reçues
          </h4>
        </div>
        <button
          type="button"
          onClick={viderHistorique}
          className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Vider l&apos;historique
        </button>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-slate-700/70">
        {OPTIONS_BARA.map((opt) => (
          <div key={opt.key} className="py-3 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-slate-100">
                {opt.label}
              </p>
              <p className="text-xs text-gray-500 dark:text-slate-400">{opt.desc}</p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(prefs[opt.key])}
              onChange={() => togglePref(opt.key)}
              className="h-4 w-4 accent-[#C2410C] cursor-pointer shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
