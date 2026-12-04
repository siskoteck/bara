import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

function normaliserNumeroCI(saisie) {
  const chiffres = String(saisie || "").replace(/\D/g, "");
  if (chiffres.startsWith("225") && chiffres.length >= 13) return chiffres;
  if (chiffres.length === 10) return "225" + chiffres;
  return chiffres;
}

test("Validation des numéros WhatsApp Côte d'Ivoire (10 chiffres)", () => {
  assert.equal(normaliserNumeroCI("07 08 09 10 11"), "2250708091011");
  assert.equal(normaliserNumeroCI("+225 05 44 33 22 11"), "2250544332211");
  assert.equal(normaliserNumeroCI("0102030405"), "2250102030405");
});

test("Sécurité HTTP & Images dans next.config.ts", () => {
  const cfg = fs.readFileSync("next.config.ts", "utf8");
  assert.match(cfg, /Strict-Transport-Security/);
  assert.match(cfg, /X-Frame-Options/);
  assert.match(cfg, /X-Content-Type-Options/);
  assert.match(cfg, /microphone=\(self\)/);
  assert.match(cfg, /remotePatterns/);
});

test("SEO : sitemap.ts et robots.ts configurés sur bara-six-beta.vercel.app", () => {
  const sitemap = fs.readFileSync("app/sitemap.ts", "utf8");
  const robots = fs.readFileSync("app/robots.ts", "utf8");
  assert.match(sitemap, /artisans_publics/);
  assert.match(robots, /bara-six-beta\.vercel\.app\/sitemap\.xml/);
});

test("Propreté du dépôt : aucun fichier mort présent", () => {
  assert.equal(fs.existsSync("build.txt"), false);
  assert.equal(fs.existsSync("lib/supabase.js"), false);
  assert.equal(fs.existsSync("app/dashboard"), false);
});