# BARA Abidjan — L'annuaire des artisans qualifiés en Côte d'Ivoire

**Production :** [https://vercel.app](https://vercel.app)  
**Éditeur :** Siskoteck — Treichville, Abidjan, Côte d'Ivoire  
**Contact :** `cv2tcv2t@gmail.com`

---

## Présentation du projet

**BARA Abidjan** met en relation directe les particuliers et entreprises des **13 communes du district d'Abidjan** avec des artisans et techniciens de proximité (plombiers, électriciens, frigoristes, menuisiers, mécaniciens, serruriers, livreurs, etc.), **sans intermédiaire et sans commission** via WhatsApp.

### Fonctionnalités principales
* **Annuaire terrain & Recherche intelligente (`/artisans`)** : filtrage instantané par métier, commune, quartier, disponibilité réelle (`true / false / null`) et profils vérifiés (`?verifie=1`), avec tri par pertinence priorisant les fiches complètes (`≥ 2 photos de chantiers`).
* **Fiches artisans & Preuves visuelles (`/artisans/[id]`)** : galerie de réalisations en WebP optimisé SEO, bloc confiance immédiat, spécialités, zone d'intervention, horaires, tarifs indicatifs et avis clients authentifiés liés à un compte.
* **Inscription rapide & Complétion guidée (`/auth/register` & `/mon-profil`)** : inscription WhatsApp-first en 2 étapes pour les artisans, suivi d'un accompagnement visuel pour publier au moins 2 photos de chantiers.
* **Demandes de travaux & Urgences SOS (`/demande` & `/sos-urgence`)** : dépôt gratuit de demande avec photos compressées en WebP et recherche rapide d'artisans disponibles en urgence.
* **PWA installable & SEO local** : manifeste web, génération dynamique de `sitemap.xml` et données structurées Schema.org (`HomeAndConstructionBusiness`).

---

## Stack technique

* **Framework :** Next.js 16 (App Router, Turbopack, Cache Components) & React 19
* **Langage & Styles :** TypeScript, Tailwind CSS 4 (tokens visuels terrain `#FFFFFF` / `#FFF7ED` / `#1F2937` / `#C2410C` / `#047857`)
* **Base de données, Auth & Stockage :** Supabase (PostgreSQL, Row-Level Security, Storage WebP)
* **Sécurité & Conformité CI :** Cloudflare Turnstile, honeypot anti-bot, validation stricte d'origine sur `/api/notifier`, conformité aux lois ivoiriennes (Loi n° 2013-450 ARTCI & Loi n° 2013-546) et bandeau de consentement cookies relié au suivi analytique.
* **Hébergement & Monitoring :** Vercel, Sentry, Resend

---

## Lancement en local

```bash
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

### Variables d'environnement requises (`.env.local`)
* `NEXT_PUBLIC_SUPABASE_URL`
* `NEXT_PUBLIC_SUPABASE_ANON_KEY`
* `NEXT_PUBLIC_SITE_URL` (`https://vercel.app`)
* `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY`
* `RESEND_API_KEY`