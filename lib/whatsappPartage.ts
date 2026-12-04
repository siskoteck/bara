export async function declencherPartageWhatsApp(
  titre: string,
  message: string,
  url?: string
): Promise<"partage" | "whatsapp"> {
  if (typeof window === "undefined") return "whatsapp";
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title: titre, text: message, ...(url ? { url } : {}) });
      return "partage";
    } catch {}
  }
  const lien = "https://wa.me/?text=" + encodeURIComponent(message);
  window.open(lien, "_blank", "noopener,noreferrer");
  return "whatsapp";
}
