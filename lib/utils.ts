export function formaterNumeroCI(tel: string | null | undefined): string {
  if (!tel) return "";
  let chiffres = String(tel).replace(/\D/g, "");
  if (chiffres.length === 10 && chiffres.startsWith("0")) {
    chiffres = "225" + chiffres;
  } else if (chiffres.length === 8) {
    chiffres = "225" + chiffres;
  } else if (chiffres.startsWith("00225")) {
    chiffres = chiffres.slice(2);
  }
  return chiffres;
}

export function formaterNumeroCI8Chiffres(tel: string | null | undefined): string {
  const c10 = formaterNumeroCI(tel);
  if (c10.length === 13 && c10.startsWith("2250")) {
    return "225" + c10.slice(5);
  }
  return c10;
}

export function genererLienWhatsAppArtisan(
  tel: string | null | undefined,
  _nomArtisan?: string,
  _messagePerso?: string
): string {
  const chiffres = formaterNumeroCI(tel);
  if (!chiffres) return "";
  return "https://wa.me/" + chiffres;
}

export function genererLienWhatsAppArtisan8Chiffres(
  tel: string | null | undefined
): string {
  const chiffres8 = formaterNumeroCI8Chiffres(tel);
  if (!chiffres8) return "";
  return "https://wa.me/" + chiffres8;
}


export function formaterNomPropre(valeur: string | null | undefined): string {
  if (!valeur) return "";
  return valeur
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((mot) =>
      mot
        .split("-")
        .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : ""))
        .join("-")
    )
    .join(" ");
}


export function estFicheComplete(artisan: {
  name?: string | null;
  metier?: string | null;
  commune?: string | null;
  telephone?: string | null;
  realisations?: string[] | null;
}): boolean {
  const nbPhotos = Array.isArray(artisan.realisations) ? artisan.realisations.length : 0;
  return Boolean(
    artisan.name?.trim() &&
      artisan.metier?.trim() &&
      artisan.commune?.trim() &&
      artisan.telephone?.trim() &&
      nbPhotos >= 2
  );
}


export interface InfosProArtisan {
  texteLibre: string;
  specialites: string;
  zoneIntervention: string;
  horaires: string;
  tarifIndicatif: string;
}

const MARQUEUR_INFOS_PRO = "\n---BARA-INFOS---\n";

export function extraireInfosPro(descriptionBrute: string | null | undefined): InfosProArtisan {
  const brut = (descriptionBrute || "").trim();
  const idx = brut.indexOf(MARQUEUR_INFOS_PRO);
  if (idx === -1) {
    return {
      texteLibre: brut,
      specialites: "",
      zoneIntervention: "",
      horaires: "",
      tarifIndicatif: "",
    };
  }
  const texteLibre = brut.slice(0, idx).trim();
  const bloc = brut.slice(idx + MARQUEUR_INFOS_PRO.length);
  const res: InfosProArtisan = {
    texteLibre,
    specialites: "",
    zoneIntervention: "",
    horaires: "",
    tarifIndicatif: "",
  };
  for (const ligne of bloc.split("\n")) {
    if (ligne.startsWith("SPECIALITES:")) res.specialites = ligne.slice(12).trim();
    if (ligne.startsWith("ZONE:")) res.zoneIntervention = ligne.slice(5).trim();
    if (ligne.startsWith("HORAIRES:")) res.horaires = ligne.slice(9).trim();
    if (ligne.startsWith("TARIF:")) res.tarifIndicatif = ligne.slice(6).trim();
  }
  return res;
}

export function composerDescriptionAvecInfosPro(infos: InfosProArtisan): string | null {
  const libre = infos.texteLibre.trim();
  const lignes: string[] = [];
  if (infos.specialites.trim()) lignes.push("SPECIALITES: " + infos.specialites.trim());
  if (infos.zoneIntervention.trim()) lignes.push("ZONE: " + infos.zoneIntervention.trim());
  if (infos.horaires.trim()) lignes.push("HORAIRES: " + infos.horaires.trim());
  if (infos.tarifIndicatif.trim()) lignes.push("TARIF: " + infos.tarifIndicatif.trim());
  if (lignes.length === 0) return libre || null;
  return (libre ? libre + MARQUEUR_INFOS_PRO : MARQUEUR_INFOS_PRO) + lignes.join("\n");
}
