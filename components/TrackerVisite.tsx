"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

const CLE_CONSENTEMENT = "bara-cookies-consent-ci";

export function TrackerVisite() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      if (localStorage.getItem(CLE_CONSENTEMENT) !== "accepte") {
        return;
      }
      const cleSession = "bara_visite_" + (pathname || "/");
      if (sessionStorage.getItem(cleSession)) {
        return;
      }
      sessionStorage.setItem(cleSession, "1");
      supabase.rpc("enregistrer_visite_securisee", { p_page: pathname || "/" }).then(() => {});
    } catch {}
  }, [pathname]);

  return null;
}