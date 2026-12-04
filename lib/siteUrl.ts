import { SITE_URL } from "@/lib/siteUrl";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://vercel.app"
).replace(/\/+$/, "");