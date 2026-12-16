"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bell, CheckCheck, BellRing } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { activerPushBara } from "@/lib/pushBara";

interface NotificationItem {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  read_at: string | null;
  created_at: string;
}

export function NotificationBell({ userId }: { userId?: string }) {
  const [open, setOpen] = useState(false);
  const [notifs, setNotifs] = useState<NotificationItem[]>([]);
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">("default");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifs.filter((n) => !n.read_at).length;

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPermission("unsupported");
    } else {
      setPermission(Notification.permission);
    }
  }, []);

  useEffect(() => {
    if (!userId) return;

    supabase
      .from("notifications")
      .select("id, title, titre, body, message, link, read_at, created_at")
      .eq("user_id", userId)
      .eq("site", "bara")
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data }) => {
        if (data) {
          const formatees = data.map((row: Record<string, unknown>) => ({
            id: String(row.id),
            title: String(row.title || row.titre || "Notification BARA"),
            body: (row.body || row.message || null) as string | null,
            link: (row.link || "/mon-profil") as string | null,
            read_at: (row.read_at || null) as string | null,
            created_at: String(row.created_at),
          }));
          setNotifs(formatees);
        }
      });

    const channel = supabase
      .channel(`bara-notifs-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          const n = payload.new as NotificationItem & {
            site?: string;
            titre?: string;
            message?: string;
          };
          if (n.site && n.site !== "bara") return;

          const titreAffiche = n.title || n.titre || "Nouvelle notification BARA";
          const corpsAffiche = n.body || n.message || null;

          setNotifs((prev) =>
            [{ ...n, title: titreAffiche, body: corpsAffiche }, ...prev].slice(0, 20)
          );
          toast(titreAffiche, { description: corpsAffiche || undefined });

          if ("Notification" in window && Notification.permission === "granted") {
            new Notification(titreAffiche, {
              body: corpsAffiche || undefined,
              icon: "/icon-192x192.png",
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function markAllAsRead() {
    if (!userId || unreadCount === 0) return;
    const now = new Date().toISOString();
    setNotifs((prev) => prev.map((n) => ({ ...n, read_at: n.read_at ?? now })));

    await supabase
      .from("notifications")
      .update({ read_at: now })
      .eq("user_id", userId)
      .eq("site", "bara")
      .is("read_at", null);
  }

  async function handleEnable() {
    if (!userId) return;
    const res = await activerPushBara(userId);
    if ("Notification" in window) setPermission(Notification.permission);

    if (res.ok) {
      toast.success("Notifications activées !");
    } else if (res.reason === "ios_install_required") {
      toast.info("Sur iPhone : appuyez sur Partager → Sur l'écran d'accueil pour activer les alertes.");
    } else if (res.reason === "denied") {
      toast.error("Notifications bloquées dans votre navigateur.");
    }
  }

  if (!userId) {
    return (
      <Link
        href="/auth/login"
        aria-label="Notifications"
        title="Connectez-vous pour voir vos notifications"
        className="relative inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] hover:bg-[#FFF7ED] text-gray-500 dark:text-slate-300 hover:text-[#C2410C] transition"
      >
        <Bell className="w-4 h-4" />
      </Link>
    );
  }

  return (
    <div className="relative shrink-0" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifications"
        className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] hover:bg-[#FFF7ED] dark:hover:bg-slate-800 text-[#1F2937] dark:text-slate-100 transition cursor-pointer"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C2410C] px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed inset-x-3 top-16 sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-96 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] shadow-xl z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-[#111827]">
            <span className="font-bold text-sm text-[#1F2937] dark:text-slate-100">
              Notifications {unreadCount > 0 && `(${unreadCount})`}
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="flex items-center gap-1 text-xs font-semibold text-[#C2410C] dark:text-orange-400 hover:underline cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Tout marquer lu
              </button>
            )}
          </div>

          {permission === "default" && (
            <div className="px-4 py-2.5 bg-[#FFF7ED] dark:bg-orange-500/15 border-b border-orange-200/70 dark:border-orange-500/30 flex items-center justify-between gap-2">
              <p className="text-xs text-[#C2410C] dark:text-orange-300 leading-snug">
                Soyez alerté dès qu&apos;un client vous contacte.
              </p>
              <button
                type="button"
                onClick={handleEnable}
                className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-[#C2410C] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-orange-800 cursor-pointer"
              >
                <BellRing className="w-3.5 h-3.5" />
                Activer
              </button>
            </div>
          )}

          <div className="max-h-[70vh] sm:max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-slate-700/70">
            {notifs.length === 0 ? (
              <div className="py-10 text-center text-sm text-gray-500 dark:text-slate-400">
                Aucune notification pour le moment.
              </div>
            ) : (
              notifs.map((n) => (
                <Link
                  key={n.id}
                  href={n.link || "/mon-profil"}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 hover:bg-gray-50 dark:hover:bg-slate-800/60 transition-colors ${
                    !n.read_at ? "bg-[#FFF7ED]/60 dark:bg-orange-500/10" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[#1F2937] dark:text-slate-100">
                      {n.title}
                    </p>
                    {!n.read_at && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C2410C]" />
                    )}
                  </div>
                  {n.body && (
                    <p className="mt-0.5 text-xs text-gray-600 dark:text-slate-300 line-clamp-2">
                      {n.body}
                    </p>
                  )}
                  <p className="mt-1 text-[11px] text-gray-400 dark:text-slate-500">
                    {new Date(n.created_at).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
