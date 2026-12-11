import { NextResponse } from "next/server";
import { Resend } from "resend";

const historiqueIP = new Map<string, number[]>();

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin") || "";
    const referer = request.headers.get("referer") || "";
    const source = origin || referer;

    let origineValide = false;
    try {
      const host = new URL(source).hostname;
      origineValide =
        host === "localhost" ||
        host === "bara.ci" ||
        host === "www.bara.ci" ||
        host === "bara-six-beta.vercel.app";
    } catch {
      origineValide = false;
    }

    if (!origineValide) {
      return NextResponse.json(
        { error: "Origine non autorisée." },
        { status: 403 }
      );
    }

    const ip = request.headers.get("x-forwarded-for") || "inconnue";
    const maintenant = Date.now();
    const envoisRecents = (historiqueIP.get(ip) || []).filter(
      (t) => maintenant - t < 60 * 1000
    );

    if (envoisRecents.length >= 3) {
      return NextResponse.json(
        { error: "Trop de requêtes. Réessayez dans une minute." },
        { status: 429 }
      );
    }
    historiqueIP.set(ip, [...envoisRecents, maintenant]);

    const body = await request.json();
    const sujet = typeof body.sujet === "string" ? body.sujet.trim() : "";
    const contenu = typeof body.contenu === "string" ? body.contenu.trim() : "";
    const replyTo = typeof body.replyTo === "string" ? body.replyTo.trim() : "";

    if (!sujet || !contenu || sujet.length > 150 || contenu.length > 2500) {
      return NextResponse.json(
        { error: "Contenu invalide." },
        { status: 400 }
      );
    }

    const apiKey = (process.env.RESEND_API_KEY || "").trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: "Configuration e-mail manquante." },
        { status: 500 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const replyToValide = emailRegex.test(replyTo) ? replyTo : undefined;

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "BARA Abidjan <notifications@bara.ci>",
      to: [process.env.ADMIN_NOTIFICATION_EMAIL || "contact@bara.ci"],
      replyTo: replyToValide,
      subject: sujet,
      text: contenu,
    });

    if (error) {
      return NextResponse.json(
        { error: `Resend: ${error.message}` },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: (err instanceof Error ? err.message : "Erreur serveur.") },
      { status: 500 }
    );
  }
}
