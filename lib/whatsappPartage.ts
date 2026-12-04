export function ouvrirPartageWhatsApp(message: string) {
  if (typeof window === "undefined") return;
  const enc = encodeURIComponent(message);
  const estMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const url = estMobile
    ? `https://wa.me${enc}`
    : `https://whatsapp.com${enc}`;
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup) {
    window.location.href = url;
  }
}
