"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Home, Wrench, Siren, Wallet, ClipboardList, Menu, X, QrCode, LogIn } from "lucide-react";
import AuthButtons from "./AuthButtons";
import { BoutonInstallerBara } from "@/components/BoutonInstallerBara";
import { BoutonTheme } from "@/components/BoutonTheme";
import { TutorielInAppBara } from "@/components/TutorielInAppBara";

function HeaderContenu() {
  const pathname = usePathname() || "/";
  const [menuMobileOuvert, setMenuMobileOuvert] = useState(false);

  function handleClicAccueil(e: React.MouseEvent<HTMLAnchorElement>) {
    setMenuMobileOuvert(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function estActif(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function styleLienDesktop(href: string) {
    return estActif(href)
      ? "bg-[#C2410C] text-white font-bold px-3.5 py-2 rounded-lg transition whitespace-nowrap"
      : "text-[#1F2937] dark:text-slate-200 hover:text-[#C2410C] dark:hover:text-orange-400 hover:bg-[#FFF7ED] dark:hover:bg-slate-800 font-medium px-3 py-2 rounded-lg transition whitespace-nowrap";
  }

  function styleOngletMobile(href: string) {
    return estActif(href)
      ? "flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl bg-[#FFF7ED] dark:bg-orange-500/20 text-[#C2410C] dark:text-orange-400 font-bold border border-orange-200 dark:border-orange-500/40 transition"
      : "flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl text-gray-600 dark:text-slate-300 hover:text-[#C2410C] font-medium transition";
  }

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/" onClick={handleClicAccueil} className="flex items-center gap-1.5">
              <span className="text-2xl font-black tracking-tight text-[#C2410C]">
                BARA
              </span>
              <span className="hidden sm:inline-block text-xs font-semibold bg-[#FFF7ED] text-[#C2410C] border border-orange-200 px-2 py-0.5 rounded-md">
                Abidjan
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-1.5">
              <BoutonInstallerBara />
              <BoutonTheme />
              <TutorielInAppBara />
            </div>
          </div>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-1 text-sm"
          >
            <Link href="/" onClick={handleClicAccueil} className={styleLienDesktop("/")}>
              Accueil
            </Link>
            <Link href="/artisans" className={styleLienDesktop("/artisans")}>
              Artisans
            </Link>
            <Link
              href="/demandes-clients"
              className={styleLienDesktop("/demandes-clients")}
            >
              Chantiers
            </Link>
            <Link href="/tarifs" className={styleLienDesktop("/tarifs")}>
              Tarifs
            </Link>
            <Link
              href="/sos-urgence"
              className={`ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap border ${
                estActif("/sos-urgence")
                  ? "bg-[#C2410C] border-[#C2410C] text-white"
                  : "bg-[#FFF7ED] border-orange-200 text-[#C2410C] hover:border-[#C2410C]"
              }`}
            >
              <Siren className="w-3.5 h-3.5" />
              <span>SOS</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <AuthButtons />
            <button
              type="button"
              onClick={() => setMenuMobileOuvert((v) => !v)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuMobileOuvert}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 bg-white hover:bg-[#FFF7ED] text-[#1F2937] transition cursor-pointer"
            >
              {menuMobileOuvert ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuMobileOuvert && (
          <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3.5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <BoutonInstallerBara />
              <BoutonTheme />
              <TutorielInAppBara />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 text-xs font-semibold">
              <Link
                href="/auth/login"
                onClick={() => setMenuMobileOuvert(false)}
                className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg border border-gray-200 bg-[#FFF7ED] text-[#1F2937] hover:border-[#C2410C]"
              >
                <LogIn className="w-4 h-4 text-[#C2410C]" />
                <span>Se connecter</span>
              </Link>
              <Link
                href="/qr-inscription"
                onClick={() => setMenuMobileOuvert(false)}
                className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-[#1F2937] hover:border-[#C2410C]"
              >
                <QrCode className="w-4 h-4 text-[#C2410C]" />
                <span>Code QR BARA</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <nav
        aria-label="Navigation mobile BARA"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-gray-200 px-2 py-2"
      >
        <div className="grid grid-cols-5 items-center text-xs">
          <Link href="/" onClick={handleClicAccueil} className={styleOngletMobile("/")}>
            <Home className="w-5 h-5" />
            <span>Accueil</span>
          </Link>

          <Link href="/artisans" className={styleOngletMobile("/artisans")}>
            <Wrench className="w-5 h-5" />
            <span>Artisans</span>
          </Link>

          <Link
            href="/sos-urgence"
            className={
              estActif("/sos-urgence")
                ? "flex flex-col items-center justify-center gap-1 text-[#C2410C] font-bold"
                : "flex flex-col items-center justify-center gap-1 text-[#C2410C] hover:opacity-80 font-medium"
            }
          >
            <Siren className="w-5 h-5" />
            <span>SOS</span>
          </Link>

          <Link href="/tarifs" className={styleOngletMobile("/tarifs")}>
            <Wallet className="w-5 h-5" />
            <span>Tarifs</span>
          </Link>

          <Link href="/demande" className={styleOngletMobile("/demande")}>
            <ClipboardList className="w-5 h-5" />
            <span>Demande</span>
          </Link>
        </div>
      </nav>
    </>
  );
}

export function Header() {
  return (
    <Suspense fallback={<div className="h-16 bg-white border-b border-gray-200" />}>
      <HeaderContenu />
    </Suspense>
  );
}