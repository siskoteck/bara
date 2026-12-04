import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";

  if (!token) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)!;
  const sb = createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
  });

  const { data: userData } = await sb.auth.getUser(token);
  const user = userData?.user;
  if (!user) {
    return NextResponse.json({ error: "Session invalide" }, { status: 401 });
  }

  const estAdminMeta = user.app_metadata?.role === "admin";
  let estAdminTable = false;
  if (!estAdminMeta) {
    const { data: roleRow } = await sb
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle();
    estAdminTable = Boolean(roleRow);
  }

  if (!estAdminMeta && !estAdminTable) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/artisans", "page");
  revalidatePath("/sos-urgence", "page");
  return NextResponse.json({ ok: true });
}