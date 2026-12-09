import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/manrope';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { localBusinessSchema } from '@/lib/schema';

export const viewport: Viewport = { themeColor: '#06142F', width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Entreprise de nettoyage Paris & Île-de-France | Maison Cool', template: '%s' },
  description: 'Maison Cool, entreprise de nettoyage à Paris : ménage à domicile, bureaux, vitres, commerces et Airbnb dans toute l’Île-de-France. Devis gratuit.',
  openGraph: {
    type: 'website', locale: 'fr_FR', siteName: SITE.name, url: SITE.url,
    title: 'Maison Cool — Nettoyage à Paris et en Île-de-France',
    description: 'Ménage à domicile, bureaux, vitres, commerces, Airbnb. Devis gratuit et réponse rapide.',
    images: [{ url: SITE.ogImage, width: 1152, height: 864, alt: 'Agent Maison Cool en intervention dans un appartement parisien' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/logo.jpg', apple: '/logo.jpg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <JsonLd data={localBusinessSchema} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
