# BARA Abidjan — Référentiel Design Anti-IA (Terrain & Confiance)

## 1. Positionnement visuel
- **Identité** : Annuaire d'artisans de terrain à Abidjan — sobre, direct, local, utile.
- **À bannir** : Dégradés startup, pilules multicolores pastel, icônes "magiques" (Sparkles), ombres lourdes (`shadow-lg`), coins ultra-arrondis (`rounded-3xl`) et `font-black` généralisé.

## 2. Palette resserrée

| Rôle | Mode Clair | Mode Sombre (`html.dark`) | Usage |
| :--- | :--- | :--- | :--- |
| **Fond principal** | `#F7F7F5` | `#090D16` / `#0F1523` | Fond de page (blanc cassé chaud) |
| **Surface / Fiche** | `#FFFFFF` | `#111827` | Cartes artisans, formulaires |
| **Champ / Sous-bloc** | `#F7F7F5` | `#1E293B` | Inputs, selects |
| **Bordure fine** | `#E7E5E4` (`stone-200`) | `#1F2937` / `#334155` | Remplace les ombres portées |
| **Texte principal** | `#1C1917` (`stone-900`) | `#F8FAFC` | Titres, noms d'artisans |
| **Texte secondaire** | `#57534E` (`stone-600`) | `#CBD5E1` | Communes, descriptions, tarifs |
| **Primaire (Action)** | `#C2410C` (hover `#EA580C`) | `#EA580C` (texte `#FB923C`) | Boutons principaux, métiers, liens actifs |
| **Vérifié & WhatsApp** | `#047857` (hover `#059669`) | `#047857` (texte `#34D399`) | Badge profil vérifié, pastille en ligne, CTA WhatsApp |
| **Urgence SOS** | `#B91C1C` | `#DC2626` (texte `#FCA5A5`) | Réservé uniquement aux interventions d'urgence |

## 3. Rayons & Ombres
- **Cartes / Fiches** : `rounded-xl` (`12px`) + `border border-stone-200` (sans ombre lourde).
- **Boutons / Inputs / Selects / Avatars** : `rounded-lg` (`8px`).
- **Badges** : `rounded-md` (`6px`) ou texte sobre.

## 4. Règles d'interface
1. **1 carte artisan = 1 seul bouton plein** (WhatsApp `#047857` ou Contacter `#C2410C`) + lien texte `Voir la fiche →`.
2. **Pictogrammes métier géométriques** : traits francs (`strokeLinecap="square"`), monochrome orange `#C2410C`.
3. **Compteurs en ligne discrète** : chiffres réels alignés horizontalement, jamais dans 3 cartes widget.
4. **Densité mobile** : maximum 6 métiers affichés par défaut sur mobile avec dépliage `Voir tous les métiers` et `pb-28` en bas de page.