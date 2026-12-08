export const SITE = {
  name: 'Maison Cool',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://maison-cool.fr',
  phone: '+33 7 58 76 87 85',
  phoneHref: 'tel:+33758768785',
  email: 'Contact@maison-cool.fr',
  whatsapp: 'https://wa.me/33758768785',
  address: { street: '1 Rue Émile de Châtelet', zip: '94140', city: 'Alfortville', country: 'FR' },
  hq: { street: '1 Rue Goubet', zip: '75019', city: 'Paris' },
  geo: { lat: 48.8057, lng: 2.4202 }, // approximatif Alfortville — à affiner
  social: {
    facebook: 'https://www.facebook.com/share/1Drxa42JR9/?mibextid=wwXIfr',
    instagram: 'https://www.instagram.com/maison_cool.idf?cnvx=YTV4ZTU4OXViMXdj&utm_source=qr',
    tiktok: 'https://www.tiktok.com/@cleanova.idf1',
  },
} as const;

export const SERVICES = [
  { id: 'domicile', name: 'Nettoyage à domicile', short: 'Ménage régulier ou ponctuel chez vous, à Alfortville, Paris et en Île-de-France.',
    long: 'Un intérieur propre sans y penser : cuisine, salle de bains, sols, poussières, chambres. Passage hebdomadaire, bimensuel ou ponctuel selon vos besoins.', img: 'service-domicile.jpg',
    alt: 'Femme de ménage nettoyant un salon lumineux — nettoyage à domicile Alfortville Val-de-Marne' },
  { id: 'bureaux', name: 'Nettoyage de bureaux et locaux professionnels', short: 'Des espaces de travail sains et soignés, avant ou après les heures d’ouverture.',
    long: 'Postes de travail, sanitaires, salles de réunion, parties communes : un entretien régulier qui valorise votre image auprès de vos équipes et de vos clients.', img: 'service-bureaux.jpg',
    alt: 'Agent d’entretien dans un open space — nettoyage de bureaux Paris et Île-de-France' },
  { id: 'vitres', name: 'Nettoyage de vitres et vitrines', short: 'Vitres, baies vitrées et vitrines nettes, sans traces.',
    long: 'Intérieur et extérieur, du particulier au commerce de pied d’immeuble. Une vitrine claire attire le regard et rassure vos visiteurs.', img: 'service-vitres.jpg',
    alt: 'Nettoyage de vitrine de boutique à la raclette — nettoyage de vitres Alfortville Paris' },
  { id: 'commerces', name: 'Nettoyage de boutiques et commerces', short: 'Magasins, restaurants et salons prêts à accueillir vos clients chaque matin.',
    long: 'Sols, rayons, cabines, comptoirs, sanitaires clients : nous nous adaptons à vos horaires pour ne jamais gêner votre activité.', img: 'service-commerces.jpg',
    alt: 'Nettoyage du sol d’une boutique avant ouverture — entreprise de nettoyage commerces Val-de-Marne' },
  { id: 'airbnb', name: 'Nettoyage Airbnb et locations courte durée', short: 'Remise en état entre deux locataires : ménage, linge, check-list hôte.',
    long: 'Logement impeccable entre chaque départ et arrivée : ménage complet, changement du linge, vérification des consommables et signalement des anomalies.', img: 'service-airbnb.jpg',
    alt: 'Lit refait dans un appartement Airbnb — ménage Airbnb Paris et Île-de-France' },
] as const;

export const FREQUENCIES = ['Ponctuel (une seule fois)', 'Hebdomadaire', 'Bimensuel', 'Mensuel', 'Après chaque départ (Airbnb)', 'Je ne sais pas encore'] as const;

export const ZONES_94 = ['Alfortville', 'Maisons-Alfort', 'Créteil', 'Charenton-le-Pont', 'Vitry-sur-Seine', 'Ivry-sur-Seine', 'Choisy-le-Roi', 'Villejuif', 'Saint-Maur-des-Fossés', 'Vincennes'];
