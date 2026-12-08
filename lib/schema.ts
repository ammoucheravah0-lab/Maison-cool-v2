import { SITE, SERVICES } from './site';

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['CleaningService', 'LocalBusiness'],
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.jpg`,
  image: `${SITE.url}/logo.jpg`,
  description: 'Entreprise de nettoyage à Alfortville (94) : ménage à domicile, bureaux, vitres, commerces et Airbnb à Paris et en Île-de-France.',
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.city,
    postalCode: SITE.address.zip, addressRegion: 'Île-de-France', addressCountry: 'FR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  areaServed: [
    { '@type': 'City', name: 'Alfortville' },
    { '@type': 'AdministrativeArea', name: 'Val-de-Marne' },
    { '@type': 'City', name: 'Paris' },
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Services de nettoyage',
    itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.short } })),
  },
  sameAs: Object.values(SITE.social),
  contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'customer service', areaServed: 'FR', availableLanguage: 'French' },
};

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});
