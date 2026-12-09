export const SITE = {
  name: 'Maison Cool',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://maison-cool.fr',
  phone: '+33 7 58 76 87 85',
  phoneHref: 'tel:+33758768785',
  email: 'Contact@maison-cool.fr',
  whatsapp: 'https://wa.me/33758768785',
  address: { street: '1 Rue Goubet', zip: '75019', city: 'Paris', country: 'FR' },
  geo: { lat: 48.8805, lng: 2.3855 }, // approximatif (Paris 19e) — à affiner
  social: {
    facebook: 'https://www.facebook.com/share/1Drxa42JR9/?mibextid=wwXIfr',
    instagram: 'https://www.instagram.com/maison_cool.idf?cnvx=YTV4ZTU4OXViMXdj&utm_source=qr',
    tiktok: 'https://www.tiktok.com/@cleanova.idf1',
  },
  ogImage: '/images/menage-domicile-paris-maison-cool.jpeg',
} as const;

export const FREQUENCIES = ['Ponctuel (une seule fois)', 'Hebdomadaire', 'Bimensuel', 'Mensuel', 'Après chaque départ (Airbnb)', 'Je ne sais pas encore'] as const;
