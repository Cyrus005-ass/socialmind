# SocialMind

Plateforme web SocialMind pour piloter les reseaux sociaux avec:
- initialisation de session (plateformes + permissions)
- recommandations horaires automatiques (OPTIMAL / BON / ACCEPTABLE)
- generation de textes courts, moyens et longs par plateforme
- hashtags automatiques adaptes a la plateforme
- copie rapide des resultats (unitaire ou globale)
- simulateur d'abonnement integre
- base SEO prete pour indexation Google (`metadata`, `robots`, `sitemap`)
- interface moderne et responsive (desktop + mobile)

## Offre abonnement

- Lancement: **2 mois**
- Puis: **15 000 F / mois** a partir du 3e mois

## Demarrage local

```bash
npm install
npm run dev
```

## Verification avant livraison

```bash
npm run lint
npm run build
```

## Build production

```bash
npm run build
npm run start
```

## Variable d'environnement

Copier `.env.example` vers `.env.local` puis definir:

```bash
NEXT_PUBLIC_SITE_URL=https://votre-domaine
```

## Mise en ligne (recommandee)

Deployment recommande: **Vercel** (natif Next.js).

1. Push du dossier `socialmind` sur GitHub.
2. Connecter le repo a Vercel.
3. Ajouter `NEXT_PUBLIC_SITE_URL` avec le domaine public.
4. Build command: `npm run build`.
5. Output: automatique Next.js.

## Disponibilite Google

1. Verifier que le site est public.
2. Ajouter la propriete dans Google Search Console.
3. Soumettre `https://votre-domaine/sitemap.xml`.
4. Demander l'indexation de la home page.

## Signature

Footer: `C-Y ASS`
