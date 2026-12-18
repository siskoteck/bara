import { ImageResponse } from "next/og";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_PUBLIC_KEY } from "@/lib/supabaseConfig";

export const runtime = "edge";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = SUPABASE_PUBLIC_KEY;

  let nom = "Artisan qualifié";
  let metier = "Professionnel à Abidjan";
  let commune = "Abidjan";
  let quartier = "";
  let verifie = false;
  let note = 0;
  let avis = 0;

  if (url && key && id) {
    try {
      const sb = createClient(url, key);
      const { data } = await sb
        .from("artisans_publics")
        .select("name, metier, commune, quartier, verifie, note, avis")
        .eq("id", id)
        .maybeSingle();

      if (data) {
        nom = data.name || nom;
        metier = data.metier || metier;
        commune = data.commune || commune;
        quartier = data.quartier || "";
        verifie = Boolean(data.verifie);
        note = Number(data.note || 0);
        avis = Number(data.avis || 0);
      }
    } catch {
      // Fallback par défaut
    }
  }

  const initiales = nom
    .split(" ")
    .map((n) => n.at(0) || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFF7ED",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          borderTop: "18px solid #C2410C",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "40px", fontWeight: 900, color: "#C2410C" }}>
              BARA
            </span>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#9A3412",
                backgroundColor: "#FFEDD5",
                padding: "8px 18px",
                borderRadius: "12px",
              }}
            >
              Abidjan · Côte d&apos;Ivoire
            </span>
          </div>

          {verifie && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#DCFCE7",
                color: "#047857",
                fontSize: "22px",
                fontWeight: 800,
                padding: "10px 22px",
                borderRadius: "999px",
              }}
            >
              ✓ Identité contrôlée par BARA
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
          <div
            style={{
              width: "148px",
              height: "148px",
              borderRadius: "32px",
              backgroundColor: "#C2410C",
              color: "#FFFFFF",
              fontSize: "56px",
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {initiales || "BA"}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "860px" }}>
            <div style={{ fontSize: "54px", fontWeight: 900, color: "#1F2937", lineHeight: 1.1 }}>
              {nom}
            </div>
            <div style={{ fontSize: "34px", fontWeight: 800, color: "#C2410C" }}>
              {metier}
            </div>
            <div style={{ fontSize: "26px", fontWeight: 600, color: "#4B5563" }}>
              📍 {commune}{quartier ? ` (${quartier})` : ""}
              {avis > 0 && note > 0 ? `   •   ⭐ ${note.toFixed(1)}/5 (${avis} avis)` : ""}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #FED7AA",
            paddingTop: "24px",
            fontSize: "22px",
            fontWeight: 700,
            color: "#374151",
          }}
        >
          <span>Contact direct sur WhatsApp · 0 FCFA de commission</span>
          <span style={{ color: "#047857", fontWeight: 800 }}>bara-six-beta.vercel.app</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}