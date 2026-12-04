import { supabase } from "@/lib/supabase";

const PREFIXE_PRIVE = "demandes-privees:";

export function encoderCheminPriveDemande(chemin: string): string {
  return PREFIXE_PRIVE + chemin;
}

export async function resoudreUrlMediaDemande(valeur: string | null | undefined): Promise<string | null> {
  if (!valeur) return null;
  if (!valeur.startsWith(PREFIXE_PRIVE)) {
    return valeur; // Rétrocompatibilité avec les anciennes URLs
  }
  const chemin = valeur.slice(PREFIXE_PRIVE.length);
  const { data, error } = await supabase.storage
    .from("demandes-privees")
    .createSignedUrl(chemin, 3600);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}
