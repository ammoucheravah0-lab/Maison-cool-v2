import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import Faq, { FaqItem } from '@/components/Faq';
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { SERVICES, SITE, ZONES_94 } from '@/lib/site';
import { faqSchema } from '@/lib/schema';

const PATH = '/nettoyage-alfortville-paris-idf';

export const metadata: Metadata = {
  title: 'Nettoyage Alfortville, Val-de-Marne, Paris & Île-de-France',
  description: 'Entreprise de nettoyage à Alfortville (94140) : ménage à domicile, bureaux, vitres, commerces, Airbnb. Intervention dans le Val-de-Marne, à Paris et en Île-de-France.',
  alternates: { canonical: PATH },
  openGraph: { url: `${SITE.url}${PATH}`, title: 'Nettoyage à Alfortville, Paris et Île-de-France | Maison Cool', description: 'Société de nettoyage basée à Alfortville, intervention dans tout le Val-de-Marne, Paris et l’Île-de-France.' },
};

const FAQ: FaqItem[] = [
  { q: 'Quelle entreprise de nettoyage choisir à Alfortville ?', a: 'Maison Cool est basée à Alfortville (94140) et propose ménage à domicile, bureaux, vitres, commerces et Airbnb, avec un devis gratuit.' },
  { q: 'Intervenez-vous dans tout le Val-de-Marne (94) ?', a: 'Oui : Alfortville, Maisons-Alfort, Créteil, Charenton-le-Pont, Vitry-sur-Seine, Ivry-sur-Seine, Choisy-le-Roi et les communes voisines.' },
  { q: 'Faites-vous le ménage Airbnb à Paris ?', a: 'Oui, nous remettons votre logement en état entre deux locataires, à Paris et en Île-de-France.' },
  { q: 'Comment réserver un nettoyage à domicile dans le 94 ?', a: 'Envoyez le formulaire ci-dessous, appelez le 07 58 76 87 85 ou écrivez-nous sur WhatsApp.' },
];

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Nettoyage Alfortville, Paris et Île-de-France', item: `${SITE.url}${PATH}` },
  ],
};

export default function LocalPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ)} />
      <JsonLd data={breadcrumb} />

      <section className="bg-mist py-16 md:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.1] md:text-5xl">Entreprise de nettoyage à Alfortville, Paris et en Île-de-France</h1>
            <p className="mt-6 text-lg text-ink/80">
              Maison Cool est une société de nettoyage installée au {SITE.address.street}, {SITE.address.zip} {SITE.address.city}. Nous proposons le nettoyage à domicile dans le Val-de-Marne (94), le nettoyage de bureaux à Paris et le ménage Airbnb dans toute l’Île-de-France.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#devis" className="btn-leaf">Devis gratuit</Link>
              <a href={SITE.phoneHref} className="btn-ghost">{SITE.phone}</a>
            </div>
          </div>
          <Photo file="alfortville-hero.jpg" priority className="aspect-[4/3] w-full rounded-[2rem] shadow-soft"
            alt="Agent de nettoyage Maison Cool devant un immeuble d’Alfortville, Val-de-Marne" />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl font-bold md:text-4xl">Nos prestations de nettoyage à Alfortville et dans le Val-de-Marne</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <article key={s.id} className="rounded-3xl border border-brand-100 p-6">
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-ink/80">{s.short}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-brand-900 text-white">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold !text-white">Nettoyage à domicile dans le 94 : nos communes</h2>
            <p className="mt-4 text-brand-100">Depuis Alfortville, nous nous déplaçons rapidement dans tout le Val-de-Marne.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {ZONES_94.map((z) => <li key={z} className="rounded-full bg-white/10 px-4 py-2 text-sm">{z}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold !text-white">Société de nettoyage à Paris et en Île-de-France</h2>
            <p className="mt-4 text-brand-100">Bureaux, commerces et locations courte durée dans les 20 arrondissements de Paris, ainsi qu’en petite et grande couronne : Hauts-de-Seine, Seine-Saint-Denis, Essonne, Seine-et-Marne, Yvelines et Val-d’Oise.</p>
            <Photo file="paris-idf.jpg" className="mt-6 aspect-[3/2] w-full rounded-3xl"
              alt="Toits de Paris — société de nettoyage Paris et Île-de-France Maison Cool" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">Ménage Airbnb à Paris : la remise en état entre deux locataires</h2>
          <p className="mt-4 text-ink/80">Hôtes et conciergeries : nous préparons votre logement entre chaque séjour — ménage complet, changement du linge, vérification des consommables — pour des arrivées sans mauvaise surprise.</p>
          <h3 className="mt-8 text-2xl font-bold">Nettoyage de bureaux, vitres et commerces</h3>
          <p className="mt-3 text-ink/80">Entretien régulier de locaux professionnels, vitrines et boutiques, avec des horaires adaptés à votre activité à Alfortville, Paris ou en Île-de-France.</p>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl font-bold md:text-4xl">Questions sur le nettoyage à Alfortville et en Île-de-France</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <section id="devis" className="section scroll-mt-20">
        <div className="container-x max-w-3xl">
          <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Devis gratuit de nettoyage à Alfortville et en Île-de-France</h2>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
