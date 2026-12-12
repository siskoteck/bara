import { NextResponse } from "next/server";

const TURNSTILE_VERIFY_URL = ["https://challenges", "cloudflare.com"].join(".") + "/turnstile/v0/siteverify";

export async function POST(request: Request) {
  try {
    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (!secret) {
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json(
          { success: false, error: "Protection anti-robot non configurée." },
          { status: 503 }
        );
      }
      return NextResponse.json({ success: true, skipped: true });
    }

    const body = await request.json();
    const token = typeof body?.token === "string" ? body.token.trim() : "";

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Jeton anti-robot manquant." },
        { status: 400 }
      );
    }

    const formData = new URLSearchParams();
    formData.append("secret", secret);
    formData.append("response", token);

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (ip) formData.append("remoteip", ip);

    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    });

    const data = await res.json();
    return NextResponse.json({ success: Boolean(data?.success) });
  } catch {
    return NextResponse.json(
      { success: false, error: "Erreur de vérification Turnstile." },
      { status: 500 }
    );
  }
}