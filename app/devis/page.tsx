import type { Metadata } from 'next';
import DevisForm from '@/components/DevisForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { CheckIcon, PhoneIcon, MailIcon } from '@/components/Icons';
import { SITE } from '@/lib/site';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Devis nettoyage gratuit à Paris et en Île-de-France | Maison Cool',
  description: 'Demandez votre devis gratuit : ménage à domicile, bureaux, vitres, commerces ou Airbnb à Paris et en Île-de-France. Réponse rapide de Maison Cool.',
  alternates: { canonical: '/devis' },
};

export default function DevisPage() {
  const waMsg = encodeURIComponent('Bonjour Maison Cool, je souhaite obtenir un devis rapide pour une prestation de nettoyage.');
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Devis', path: '/devis' }])} />
      <section className="bg-gradient-to-br from-night via-brand-950 to-brand-900 py-14 text-white md:py-20">
        <div className="container-x">
          <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Devis' }]} />
          <h1 className="mt-6 max-w-3xl text-4xl !text-white md:text-5xl">Demande de devis de nettoyage gratuit à Paris et en Île-de-France</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">Décrivez votre besoin : nous revenons vers vous rapidement avec une proposition claire.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="mb-6 text-3xl">Votre demande</h2>
            <DevisForm />
          </div>
          <aside className="space-y-6 lg:sticky lg:top-36">
            <div className="card hover:translate-y-0">
              <h2 className="text-2xl">Une réponse rapide</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {['Devis gratuit et sans engagement', 'Particuliers, professionnels et hôtes Airbnb', 'Paris et toute l’Île-de-France'].map((t) => (
                  <li key={t} className="flex gap-3"><CheckIcon className="mt-0.5 h-5 w-5 flex-none text-gold-600" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="card hover:translate-y-0">
              <h2 className="text-2xl">Plus direct ?</h2>
              <p className="mt-3 flex items-center gap-3"><PhoneIcon className="h-5 w-5 text-gold-600" /><a href={SITE.phoneHref} className="font-semibold hover:text-brand-600">{SITE.phone}</a></p>
              <p className="mt-2 flex items-center gap-3"><MailIcon className="h-5 w-5 text-gold-600" /><a href={`mailto:${SITE.email}`} className="font-semibold hover:text-brand-600">{SITE.email}</a></p>
              <a href={`${SITE.whatsapp}?text=${waMsg}`} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full">Écrire sur WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
