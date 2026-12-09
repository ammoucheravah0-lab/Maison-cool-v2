# Maison Cool — site vitrine Next.js 14 (App Router)

Entreprise de nettoyage basée à Paris (75019), intervention dans toute l'Île-de-France.

## Démarrage local
```bash
npm install
cp .env.example .env.local   # puis renseignez RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

## Arborescence
```
app/
  layout.tsx · page.tsx           Layout global (fonts, Schema.org, header/footer) + accueil (hero photo)
  services/page.tsx               Index des services
  services/[slug]/page.tsx        5 pages de service (contenu dans lib/services.ts) + devis en bas
  devis/page.tsx                  Page dédiée au devis (?service=<slug> présélectionne la prestation)
  nettoyage-paris-ile-de-france/  Page SEO locale principale
  zones/[slug]/page.tsx           8 pages départements IDF (contenu dans lib/zones.ts)
  mentions-legales/ · not-found.tsx · sitemap.ts · robots.ts
  api/devis/route.ts              Envoi du devis via Resend
components/                       Header (top-bar tél/email), Footer, QuoteForm, ServiceCard, Faq, JsonLd…
lib/                              site.ts (coordonnées) · services.ts · zones.ts · schema.ts
public/                           logo.jpg · images/ (photos)
```
Pour modifier un texte de service ou une zone, éditez uniquement `lib/services.ts` ou `lib/zones.ts` : les pages, menus, sitemap et Schema.org se mettent à jour seuls.

## Photos
Deux photos réelles sont fournies dans `public/images/` (hero + Airbnb). Pour ajouter une photo à un autre service, copiez-la dans `public/images/` puis ajoutez dans `lib/services.ts`, sur le service concerné : `photo: { file: 'mon-image.jpg', alt: 'description SEO' }`. Sans photo, un panneau illustré aux couleurs de la marque s'affiche.

## Variables d'environnement (`.env.local`, jamais sur GitHub)
- `RESEND_API_KEY` : clé Resend.
- `RESEND_FROM` : `Maison Cool <onboarding@resend.dev>` en test, `Maison Cool <ne-pas-repondre@maison-cool.fr>` une fois le domaine validé chez Resend (DNS SPF/DKIM).
- `RESEND_TO` : destinataire des devis (en test, l'email de votre compte Resend).
- `NEXT_PUBLIC_SITE_URL` : URL publique (canonical, sitemap, OpenGraph).

## Déploiement
**Vercel (recommandé, gratuit)** : poussez le dépôt sur GitHub → vercel.com › New Project › importez le dépôt → ajoutez les 4 variables ci-dessus → Deploy → reliez le domaine maison-cool.fr.
**Serveur Node (VPS, Render, Railway…)** : `npm ci && npm run build && npm start` (port 3000, variables d'environnement définies sur le serveur).
Le site n'est pas exportable en HTML statique pur, car le formulaire de devis utilise une route API serveur.

## À compléter avant mise en ligne
- `app/mentions-legales/page.tsx` : forme juridique, SIRET, TVA, directeur de publication, hébergeur.
- `lib/site.ts` : coordonnées GPS précises (`geo`).
- Google Business Profile (adresse Paris 19e) + Search Console (soumettre `/sitemap.xml`).
