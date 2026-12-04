export function construireLienPartageWhatsApp(message: string): string {
  const enc = encodeURIComponent(message);
  if (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    return "https://wa.me" + enc;
  }
  return "https://whatsapp.com" + enc;
}