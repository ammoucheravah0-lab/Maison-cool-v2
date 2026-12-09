import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { SERVICES, serviceUrl } from '@/lib/services';
import { ZONES, getZone, zoneLabel } from '@/lib/zones';
import { SITE } from '@/lib/site';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';

type Props = { params: { slug: string } };

export const dynamicParams = false;
export function generateStaticParams() { return ZONES.map((z) => ({ slug: z.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const z = getZone(params.slug);
  if (!z) return {};
  const title = `Entreprise de nettoyage ${zoneLabel(z)} | Maison Cool`;
  const description = `Nettoyage à domicile, bureaux, vitres, commerces et ménage Airbnb en ${z.name} (${z.code}) : ${z.cities.slice(0, 3).join(', ')}… Devis gratuit.`;
  return { title: { absolute: title }, description, alternates: { canonical: `/zones/${z.slug}` },
    openGraph: { url: `${SITE.url}/zones/${z.slug}`, title, description } };
}

export default function ZonePage({ params }: Props) {
  const z = getZone(params.slug);
  if (!z) notFound();
  const label = zoneLabel(z);
  const faq = [
    { q: `Intervenez-vous partout en ${z.name} ?`, a: `Oui, nous intervenons dans les principales communes du département (${z.cities.slice(0, 4).join(', ')}…) ainsi que dans les communes voisines. Précisez votre adresse dans le devis.` },
    { q: `Comment obtenir un devis de nettoyage en ${z.name} ?`, a: 'Remplissez le formulaire de devis, appelez le 07 58 76 87 85 ou écrivez-nous sur WhatsApp : le devis est gratuit.' },
  ];
  const others = ZONES.filter((o) => o.slug !== z.slug);

  return (
    <>
      <JsonLd data={faqSchema(faq)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Paris et Île-de-France', path: '/nettoyage-paris-ile-de-france' }, { name: label, path: `/zones/${z.slug}` }])} />

      <section className="bg-gradient-to-br from-night via-brand-950 to-brand-900 py-14 text-white md:py-20">
        <div className="container-x">
          <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Paris et Île-de-France', href: '/nettoyage-paris-ile-de-france' }, { name: label }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.1] !text-white md:text-5xl">Entreprise de nettoyage {z.code === '75' ? 'à' : 'en'} {z.name} ({z.code})</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">{z.flavor} Maison Cool, basée à Paris, intervient rapidement {z.code === '75' ? 'dans tout Paris' : `dans tout le département : ${z.name}`}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/devis" className="btn-gold">Devis gratuit</Link>
            <a href={SITE.phoneHref} className="btn-ghost-light">{SITE.phone}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Nos services de nettoyage {z.code === '75' ? 'à' : 'en'} {z.name}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={serviceUrl(s)} className="card block"><span className="font-display text-xl font-semibold">{s.name}</span><span className="mt-2 block text-sm text-ink/75">{s.short}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-pearl">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Communes et quartiers desservis ({z.code})</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {z.cities.map((c) => <li key={c} className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-medium">{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl md:text-4xl">Questions fréquentes : nettoyage {z.code === '75' ? 'à' : 'en'} {z.name}</h2>
          <Faq items={faq} />
          <h3 className="mt-14 text-xl">Autres zones d’intervention</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((o) => <li key={o.slug}><Link href={`/zones/${o.slug}`} className="inline-block rounded-full border border-brand-200 px-4 py-2 text-sm font-medium hover:bg-brand-50">{zoneLabel(o)}</Link></li>)}
          </ul>
        </div>
      </section>
      <CtaBand title={`Un devis gratuit pour votre nettoyage ${z.code === '75' ? 'à' : 'en'} ${z.name}`} />
    </>
  );
}
