import { BandeauCookiesBara } from "@/components/BandeauCookiesBara";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { TrackerVisite } from "@/components/TrackerVisite";
import { ScrollTopOnNavigate } from "@/components/ScrollTopOnNavigate";
import { Footer } from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BARA Abidjan — Trouvez un artisan qualifié près de chez vous",
  description:
    "L'annuaire des artisans vérifiés à Abidjan (plombier, électricien, frigoriste, menuisier, peintre, mécanicien...). Contact direct sur WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {process.env.NEXT_PUBLIC_SUPABASE_URL && (
          <>
            <link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL} crossOrigin="anonymous" />
            <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_SUPABASE_URL} />
          </>
        )}
      </head>
      <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem("bara-theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();` }} />
      <body
        className={`${plusJakarta.variable} ${geistMono.variable} font-sans antialiased bg-[#F7F7F5] text-[#1F2937] min-h-screen flex flex-col`}
      >
        <Header />
        <Suspense fallback={null}><ScrollTopOnNavigate /></Suspense>
        <main className="flex-1 min-h-screen pb-28 md:pb-0">{children}</main>
        <Footer />
        <BandeauCookiesBara />
        <Toaster
          position="top-center"
          richColors
          closeButton
          toastOptions={{
            className:
              "!bg-white !text-gray-900 !border !border-gray-200 dark:!bg-slate-900 dark:!text-white dark:!border-slate-700 shadow-lg",
          }}
        />
        <Analytics />
        <Suspense fallback={null}><TrackerVisite /></Suspense>
      </body>
    </html>
  );
}
