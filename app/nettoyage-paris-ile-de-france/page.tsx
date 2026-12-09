import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq, { type FaqItem } from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { SERVICES, serviceUrl } from '@/lib/services';
import { ZONES, zoneLabel } from '@/lib/zones';
import { SITE } from '@/lib/site';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';

const PATH = '/nettoyage-paris-ile-de-france';

export const metadata: Metadata = {
  title: { absolute: 'Entreprise de nettoyage Paris & Île-de-France (75, 92, 93, 94, 78, 91, 77, 95) | Maison Cool' },
  description: 'Société de nettoyage basée à Paris, présente dans toute l’Île-de-France : ménage à domicile, bureaux, vitres, commerces, Airbnb. Devis gratuit.',
  alternates: { canonical: PATH },
  openGraph: { url: `${SITE.url}${PATH}`, title: 'Nettoyage à Paris et en Île-de-France | Maison Cool', description: 'Une société de nettoyage basée à Paris qui intervient dans les 8 départements d’Île-de-France.' },
};

const FAQ: FaqItem[] = [
  { q: 'Quelle entreprise de nettoyage choisir à Paris ?', a: 'Maison Cool est basée à Paris (75019) et propose ménage à domicile, bureaux, vitres, commerces et Airbnb, avec un devis gratuit.' },
  { q: 'Intervenez-vous dans toute l’Île-de-France ?', a: 'Oui : Paris (75), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94), Yvelines (78), Essonne (91), Seine-et-Marne (77) et Val-d’Oise (95).' },
  { q: 'Faites-vous le ménage Airbnb à Paris ?', a: 'Oui, nous remettons votre logement en état entre deux locataires, à Paris et en Île-de-France.' },
  { q: 'Comment réserver un nettoyage à domicile ?', a: 'Envoyez le formulaire de devis, appelez le 07 58 76 87 85 ou écrivez-nous sur WhatsApp.' },
];

export default function ZonePage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Paris et Île-de-France', path: PATH }])} />

      <section className="bg-gradient-to-br from-night via-brand-950 to-brand-900 py-14 text-white md:py-20">
        <div className="container-x">
          <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Paris et Île-de-France' }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.1] !text-white md:text-5xl">Entreprise de nettoyage à Paris et en Île-de-France</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">
            Maison Cool est une société de nettoyage installée au {SITE.address.street}, {SITE.address.zip} {SITE.address.city}. Nous intervenons chez les particuliers et les professionnels de Paris et des sept autres départements franciliens.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/devis" className="btn-gold">Devis gratuit</Link>
            <a href={SITE.phoneHref} className="btn-ghost-light">{SITE.phone}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Nos prestations de nettoyage dans toute l’Île-de-France</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <article key={s.slug} className="card">
                <h3 className="text-xl"><Link href={serviceUrl(s)} className="hover:text-brand-700">{s.name}</Link></h3>
                <p className="mt-2 text-ink/75">{s.short}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-pearl">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Nos zones d’intervention : Paris et les 7 départements franciliens</h2>
          <p className="mt-4 max-w-2xl text-ink/75">Sélectionnez votre département pour voir les communes desservies.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ZONES.map((z) => (
              <article key={z.slug} className="card">
                <h3 className="text-xl"><Link href={`/zones/${z.slug}`} className="hover:text-brand-700">Nettoyage {zoneLabel(z)}</Link></h3>
                <p className="mt-2 text-sm text-ink/75">{z.flavor}</p>
                <p className="mt-3 text-sm text-ink/60">{z.cities.slice(0, 5).join(' · ')}…</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl md:text-4xl">Ménage Airbnb à Paris et nettoyage professionnel</h2>
          <p className="mt-4 text-ink/80">Hôtes et conciergeries : nous préparons votre logement entre chaque séjour — ménage complet, changement du linge, vérification des consommables — pour des arrivées sans mauvaise surprise.</p>
          <h3 className="mt-8 text-2xl">Bureaux, vitres et commerces</h3>
          <p className="mt-3 text-ink/80">Entretien régulier de locaux professionnels, vitrines et boutiques, avec des horaires adaptés à votre activité à Paris et en Île-de-France.</p>
        </div>
      </section>

      <section className="section bg-pearl">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl md:text-4xl">Questions sur le nettoyage à Paris et en Île-de-France</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
