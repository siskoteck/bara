export async function declencherPartageWhatsApp(
  titre: string,
  message: string,
  url?: string
): Promise<"partage" | "copie"> {
  if (typeof window === "undefined") return "copie";

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: titre,
        text: message,
        ...(url ? { url } : {}),
      });
      return "partage";
    } catch {
      // Si l'utilisateur ferme le tiroir ou si non supporté, poursuivre vers WhatsApp Web
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(message);
    } catch {}
  }

  const dest = new URL("https://whatsapp.com");
  dest.searchParams.set("text", message);
  window.location.assign(dest.toString());
  return "copie";
}
