"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Home, Wrench, Siren, Wallet, ClipboardList } from "lucide-react";
import AuthButtons from "./AuthButtons";
import { BoutonInstallerBara } from "@/components/BoutonInstallerBara";
import { BoutonTheme } from "@/components/BoutonTheme";
import { TutorielInAppBara } from "@/components/TutorielInAppBara";

function HeaderContenu() {
  const pathname = usePathname() || "/";

  function handleClicAccueil(e: React.MouseEvent<HTMLAnchorElement>) {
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
      ? "bg-orange-50 text-orange-700 font-extrabold px-3 py-2 rounded-xl transition"
      : "text-gray-700 hover:text-orange-700 hover:bg-gray-50 font-semibold px-3 py-2 rounded-xl transition whitespace-nowrap";
  }

  function styleOngletMobile(href: string) {
    return estActif(href)
      ? "flex flex-col items-center justify-center gap-1 text-orange-700 font-extrabold"
      : "flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-orange-700 font-semibold";
  }

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 w-full overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <Link href="/" onClick={handleClicAccueil} className="flex items-center gap-1.5">
              <span className="text-2xl font-black tracking-tight text-orange-700">
                BARA
              </span>
              <span className="hidden sm:inline-block text-xs font-extrabold bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full">
                Abidjan
              </span>
            </Link>
            <BoutonInstallerBara />
            <BoutonTheme />
            <TutorielInAppBara />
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
              className={`ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap ${
                estActif("/sos-urgence")
                  ? "bg-red-600 text-white shadow-xs"
                  : "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200/80"
              }`}
            >
              <Siren className="w-3.5 h-3.5" />
              <span>SOS</span>
            </Link>
          </nav>

          <AuthButtons />
        </div>
      </header>

      <nav
        aria-label="Navigation mobile BARA"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-gray-200 px-2 py-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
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
            className="flex flex-col items-center justify-center -mt-5"
          >
            <span
              className={`animate-bara-sos w-12 h-12 rounded-2xl text-white shadow-lg flex items-center justify-center border-4 border-white active:scale-95 transition ${
                estActif("/sos-urgence")
                  ? "bg-red-700"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              <Siren className="w-6 h-6" />
            </span>
            <span className="text-xs font-extrabold text-red-700 mt-0.5">
              SOS
            </span>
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