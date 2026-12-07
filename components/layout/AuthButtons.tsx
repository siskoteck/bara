"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ClipboardList, LogOut, Shield } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AuthButtons() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [nom, setNom] = useState<string | null>(null);
  const [estArtisan, setEstArtisan] = useState(false);
  const [estAdmin, setEstAdmin] = useState(false);
  const [connecte, setConnecte] = useState(false);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    async function appliquer(
      user:
        | { id: string; email?: string; app_metadata?: Record<string, unknown>; user_metadata?: Record<string, string> }
        | undefined
        | null
    ) {
      if (!user) {
        setConnecte(false);
        setEstArtisan(false);
        setEstAdmin(false);
        setNom(null);
        return;
      }

      setConnecte(true);
      setNom(user.user_metadata?.nom ?? user.email?.split("@").at(0) ?? "Mon compte");
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();

      const roleSecurise = (user.app_metadata?.role as string) || roleData?.role || "client";
      setEstAdmin(roleSecurise === "admin");
      let isArtisan = roleSecurise === "artisan";

      const { data: fiche } = await supabase
        .from("artisans")
        .select("id, name")
        .eq("user_id", user.id)
        .maybeSingle();

      if (fiche) {
        isArtisan = true;
        if (fiche.name) setNom(fiche.name);
        await supabase
          .from("artisans")
          .update({ derniere_activite: new Date().toISOString() })
          .eq("id", fiche.id);
      }

      setEstArtisan(isArtisan);
    }

    supabase.auth.getSession().then(({ data }) => {
      appliquer(data.session?.user);
      setPret(true);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      appliquer(session?.user);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  async function deconnexion() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (!pret) return <div className="w-20 h-9" />;

  if (connecte) {
    const initiale = (nom || "B").trim().charAt(0).toUpperCase();

    return (
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {estAdmin && (
          <Link
            href="/admin"
            title="Administration BARA"
            className={`inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-2 rounded-xl transition whitespace-nowrap ${
              pathname.startsWith("/admin")
                ? "bg-orange-700 text-white shadow-xs"
                : "bg-gray-900 text-white hover:bg-gray-800"
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </Link>
        )}

        <Link
          href="/mes-demandes"
          title="Mes demandes"
          className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold px-2.5 sm:px-3 py-2 rounded-xl transition border whitespace-nowrap ${
            pathname.startsWith("/mes-demandes")
              ? "bg-orange-700 border-orange-700 text-white shadow-xs"
              : "bg-gray-100 border-gray-200 hover:bg-orange-50 text-gray-800 hover:text-orange-700"
          }`}
        >
          <ClipboardList className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Mes demandes</span>
        </Link>

        {estArtisan && (
          <Link
            href="/mon-profil"
            title={`Mon profil artisan : ${nom || "Mon profil"}`}
            className={`inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full text-xs sm:text-sm font-bold transition border whitespace-nowrap ${
              pathname.startsWith("/mon-profil")
                ? "bg-orange-700 border-orange-700 text-white shadow-xs"
                : "bg-emerald-50/90 border-emerald-300 text-emerald-900 hover:bg-emerald-100"
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                pathname.startsWith("/mon-profil")
                  ? "bg-white text-orange-700"
                  : "bg-emerald-700 text-white"
              }`}
            >
              {initiale}
            </span>
            <span className="max-w-[95px] truncate hidden sm:inline">
              {nom || "Mon profil"}
            </span>
            <span className="sm:hidden">Profil</span>
          </Link>
        )}

        <button
          type="button"
          onClick={deconnexion}
          title="Se déconnecter"
          aria-label="Se déconnecter"
          className="inline-flex items-center justify-center w-8 h-8 sm:w-auto sm:h-auto sm:px-2.5 sm:py-2 rounded-xl text-xs font-semibold text-gray-600 hover:text-red-600 hover:bg-red-50 transition cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4 sm:hidden" />
          <span className="hidden sm:inline">Quitter</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <Link
        href="/auth/login"
        className={`text-xs sm:text-sm font-bold px-2.5 sm:px-3 py-2 rounded-xl transition whitespace-nowrap ${
          pathname.startsWith("/auth/login")
            ? "bg-orange-100 text-orange-800"
            : "text-gray-700 hover:bg-gray-100"
        }`}
      >
        Connexion
      </Link>
      <Link
        href="/auth/register"
        className={`text-xs sm:text-sm font-extrabold px-3 sm:px-3.5 py-2 rounded-xl transition shadow-xs whitespace-nowrap ${
          pathname.startsWith("/auth/register")
            ? "bg-orange-700 text-white"
            : "bg-orange-700 text-white hover:bg-orange-800"
        }`}
      >
        S&apos;inscrire
      </Link>
    </div>
  );
}