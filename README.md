# Maison Cool — site vitrine Next.js 14 (App Router)

## Démarrage
```bash
npm install
cp .env.example .env.local   # puis renseignez RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

## Resend
- La clé va **uniquement** dans `.env.local` (et dans les variables d'environnement de l'hébergeur). Ne jamais la committer.
- Copiez `.env.example` en `.env.local`, remplacez `RESEND_API_KEY` par une clé créée dans le tableau de bord Resend, puis redémarrez `npm run dev`.
- Test : gardez `RESEND_FROM="Maison Cool <onboarding@resend.dev>"` et réglez `RESEND_TO` sur l'adresse email liée à votre compte Resend. L'adresse de réception doit être autorisée par Resend en mode test.
- Production : validez `maison-cool.fr` dans Resend (DNS SPF/DKIM), puis utilisez `RESEND_FROM="Maison Cool <ne-pas-repondre@maison-cool.fr>"` et définissez `RESEND_TO` sur l'adresse qui reçoit les demandes.

## À compléter avant mise en ligne
- `app/mentions-legales/page.tsx` : forme juridique, SIRET, TVA, directeur de publication, hébergeur.
- `lib/site.ts` : coordonnées GPS précises (`geo`).
- Photos dans `public/images/` (voir IMAGES.md).
- Google Business Profile (adresse Alfortville) + Search Console (soumettre /sitemap.xml).
