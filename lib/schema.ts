import { SITE } from './site';
import { SERVICES, type Service } from './services';
import { ZONES } from './zones';

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['CleaningService', 'LocalBusiness'],
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.jpg`,
  image: `${SITE.url}${SITE.ogImage}`,
  description: 'Entreprise de nettoyage à Paris : ménage à domicile, bureaux, vitres, commerces et Airbnb dans toute l’Île-de-France.',
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.city,
    postalCode: SITE.address.zip, addressRegion: 'Île-de-France', addressCountry: 'FR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
    ...ZONES.map((z) => ({ '@type': 'AdministrativeArea', name: `${z.name} (${z.code})` })),
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Services de nettoyage',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/services/${s.slug}` },
    })),
  },
  sameAs: Object.values(SITE.social),
  contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, email: SITE.email, contactType: 'customer service', areaServed: 'FR', availableLanguage: 'French' },
};

export const serviceSchema = (s: Service) => ({
  '@context': 'https://schema.org', '@type': 'Service',
  name: s.name, serviceType: s.name, description: s.metaDescription,
  url: `${SITE.url}/services/${s.slug}`,
  provider: { '@id': `${SITE.url}/#business` },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'Île-de-France' }, { '@type': 'City', name: 'Paris' }],
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
});
