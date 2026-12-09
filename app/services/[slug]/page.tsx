import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import QuoteForm from '@/components/QuoteForm';
import ServiceVisual from '@/components/ServiceVisual';
import Sparkle from '@/components/Sparkle';
import { CheckIcon } from '@/components/Icons';
import { SERVICES, getService, serviceUrl } from '@/lib/services';
import { ZONES, zoneLabel } from '@/lib/zones';
import { SITE } from '@/lib/site';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';

type Props = { params: { slug: string } };
// Minuscule sur la 1re lettre seulement (garde « Airbnb » intact)
const lc = (n: string) => n.charAt(0).toLowerCase() + n.slice(1);

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  const img = s.photo ? `/images/${s.photo.file}` : SITE.ogImage;
  return {
    title: { absolute: s.metaTitle }, description: s.metaDescription,
    alternates: { canonical: serviceUrl(s) },
    openGraph: { type: 'website', url: `${SITE.url}${serviceUrl(s)}`, title: s.metaTitle, description: s.metaDescription, images: [{ url: img, width: 1152, height: 864 }] },
  };
}

export default function ServicePage({ params }: Props) {
  const s = getService(params.slug);
  if (!s) notFound();
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={faqSchema(s.faq)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path: serviceUrl(s) }])} />

      <section className="relative overflow-hidden bg-gradient-to-br from-night via-brand-950 to-brand-900 py-14 text-white md:py-20">
        <Sparkle className="absolute right-[6%] top-8 h-10 w-10 animate-twinkle text-gold-400/70" />
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Services', href: '/services' }, { name: s.name }]} />
            <h1 className="mt-6 text-4xl leading-[1.1] !text-white md:text-5xl">{s.h1}</h1>
            <p className="mt-5 text-lg text-brand-100">{s.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#devis-service" className="btn-gold">Devis gratuit</a>
              <a href={SITE.phoneHref} className="btn-ghost-light">{SITE.phone}</a>
            </div>
          </div>
          <ServiceVisual service={s} priority className="aspect-[4/3] w-full rounded-3xl shadow-soft ring-1 ring-gold-400/40" />
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">Nos prestations de {lc(s.name)}</h2>
            <ul className="mt-6 space-y-3">
              {s.prestations.map((p) => (
                <li key={p} className="flex items-start gap-3"><CheckIcon className="mt-1 h-5 w-5 flex-none text-gold-600" /><span>{p}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Pour qui ?</h2>
            <p className="mt-6 text-lg text-ink/80">{s.pour}</p>
            <p className="mt-4 text-ink/80">Nous intervenons à Paris et dans toute l’Île-de-France : {ZONES.map((z) => z.name).join(', ')}.</p>
          </div>
        </div>
      </section>

      <section className="section bg-pearl">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Comment se déroule notre intervention ?</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.t} className="card">
                <span className="font-display text-4xl font-semibold text-gold-500">{i + 1}</span>
                <h3 className="mt-3 text-lg">{st.t}</h3><p className="mt-2 text-sm text-ink/75">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Les avantages Maison Cool</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {s.avantages.map((a) => (
              <div key={a.t} className="card"><h3 className="text-xl">{a.t}</h3><p className="mt-2 text-ink/75">{a.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-pearl">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl md:text-4xl">Questions fréquentes : {lc(s.name)}</h2>
          <Faq items={s.faq} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl">Découvrez aussi nos autres services</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}><Link href={serviceUrl(o)} className="block rounded-2xl border border-brand-100 px-5 py-4 font-semibold transition duration-300 hover:border-gold-400 hover:shadow-soft">{o.name}</Link></li>
            ))}
          </ul>
          <h3 className="mt-10 text-xl">Zones d’intervention</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ZONES.map((z) => (
              <li key={z.slug}><Link href={`/zones/${z.slug}`} className="inline-block rounded-full border border-brand-200 px-4 py-2 text-sm font-medium hover:bg-brand-50">{zoneLabel(z)}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Module de devis dédié, service présélectionné */}
      <section id="devis-service" className="section scroll-mt-28 bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x max-w-3xl">
          <h2 className="text-center text-3xl md:text-4xl">Demandez votre devis : {lc(s.name)}</h2>
          <p className="mb-8 mt-3 text-center text-ink/75">Devis gratuit pour Paris et l’Île-de-France. Le service « {s.name} » est déjà sélectionné.</p>
          <QuoteForm defaultService={s.name} />
        </div>
      </section>
    </>
  );
}
