import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ServiceCard from '@/components/ServiceCard';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { SERVICES } from '@/lib/services';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Nos services de nettoyage à Paris et en Île-de-France | Maison Cool',
  description: 'Nettoyage à domicile, bureaux, vitres et vitrines, boutiques et commerces, ménage Airbnb : découvrez les 5 services de Maison Cool à Paris et en Île-de-France.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Services', path: '/services' }])} />
      <section className="bg-gradient-to-br from-night via-brand-950 to-brand-900 py-16 text-white md:py-20">
        <div className="container-x">
          <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Services' }]} />
          <h1 className="mt-6 max-w-3xl text-4xl !text-white md:text-5xl">Nos services de nettoyage à Paris et en Île-de-France</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">Cinq prestations pour les particuliers et les professionnels. Chaque page détaille le contenu de l’intervention, le déroulement et les réponses à vos questions.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => <div key={s.slug} className="relative"><ServiceCard service={s} /></div>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
