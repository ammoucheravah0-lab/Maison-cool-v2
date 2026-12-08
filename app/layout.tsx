import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Nunito_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { localBusinessSchema } from '@/lib/schema';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Nunito_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const viewport: Viewport = { themeColor: '#0B55B0', width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Entreprise de nettoyage Alfortville (94) | Maison Cool', template: '%s | Maison Cool' },
  description: 'Maison Cool, entreprise de nettoyage à Alfortville : ménage à domicile, bureaux, vitres, commerces et Airbnb à Paris et en Île-de-France. Devis gratuit.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'fr_FR', siteName: SITE.name, url: SITE.url,
    title: 'Maison Cool — Nettoyage à Alfortville, Paris et Île-de-France',
    description: 'Ménage à domicile, bureaux, vitres, commerces, Airbnb. Devis gratuit et réponse rapide.',
    images: [{ url: '/logo.jpg', width: 1250, height: 1250, alt: 'Logo Maison Cool' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/logo.jpg', apple: '/logo.jpg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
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
