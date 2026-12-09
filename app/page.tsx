import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Sparkle from '@/components/Sparkle';
import ServiceCard from '@/components/ServiceCard';
import Faq, { type FaqItem } from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { CheckIcon } from '@/components/Icons';
import { SERVICES } from '@/lib/services';
import { ZONES, zoneLabel } from '@/lib/zones';
import { SITE } from '@/lib/site';
import { faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Entreprise de nettoyage Paris & Île-de-France | Maison Cool' },
  description: 'Société de nettoyage à Paris : ménage à domicile, bureaux, vitres, commerces et ménage Airbnb en Île-de-France. Devis gratuit au 07 58 76 87 85.',
  alternates: { canonical: '/' },
};

const FAQ: FaqItem[] = [
  { q: 'Dans quelles zones intervenez-vous ?', a: 'Nous sommes basés à Paris et intervenons dans toute l’Île-de-France : Paris (75), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94), Yvelines (78), Essonne (91), Seine-et-Marne (77) et Val-d’Oise (95).' },
  { q: 'Comment obtenir un devis de nettoyage ?', a: 'Remplissez le formulaire de la page devis, appelez le 07 58 76 87 85 ou écrivez-nous sur WhatsApp. Le devis est gratuit.' },
  { q: 'Proposez-vous un ménage régulier et ponctuel ?', a: 'Les deux. Vous choisissez un passage hebdomadaire, bimensuel, mensuel ou une intervention unique.' },
  { q: 'Pouvez-vous gérer le ménage de mon Airbnb ?', a: 'Oui, nous assurons la remise en état entre deux locataires à Paris et en Île-de-France : ménage complet, linge et vérification du logement.' },
  { q: 'Travaillez-vous pour les professionnels ?', a: 'Oui : bureaux, locaux professionnels, boutiques et commerces, avec des horaires adaptés à votre activité.' },
];

const REASSURANCE = ['Devis gratuit et sans engagement', 'Paris et les 8 départements d’Île-de-France', 'Particuliers et professionnels', 'Réponse rapide par téléphone, WhatsApp ou email'];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ)} />

      {/* HERO : photo en arrière-plan + overlay pour la lisibilité */}
      <section className="relative isolate flex min-h-[640px] items-center overflow-hidden text-white md:min-h-[720px]">
        <Image src="/images/menage-domicile-paris-maison-cool.jpeg" alt="Agent Maison Cool nettoyant un appartement lumineux à Paris — entreprise de nettoyage Paris et Île-de-France"
          fill priority quality={80} sizes="100vw" className="-z-20 animate-zoom-slow object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/65 md:bg-gradient-to-r md:from-night/90 md:via-night/55 md:to-night/5" />
        <Sparkle className="absolute right-[10%] top-[18%] -z-10 hidden h-14 w-14 animate-twinkle text-gold-300 md:block" />
        <Sparkle className="absolute right-[18%] top-[32%] -z-10 hidden h-7 w-7 animate-twinkle text-white/80 [animation-delay:1.4s] md:block" />
        <div className="container-x py-20">
          <div className="max-w-2xl">
            <h1 className="animate-fade-up text-4xl font-semibold leading-[1.08] !text-white md:text-[3.4rem]">
              Entreprise de nettoyage à Paris et en <span className="whitespace-nowrap">Île-de-France</span>
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg text-brand-100 [animation-delay:150ms]">
              Ménage à domicile, bureaux, vitres, commerces et locations Airbnb : une équipe soignée, des finitions irréprochables et un devis gratuit.
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:300ms]">
              <Link href="/devis" className="btn-gold">Demander un devis gratuit</Link>
              <Link href="/services" className="btn-ghost-light">Découvrir nos services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Réassurance */}
      <section aria-label="Nos engagements" className="border-b border-brand-100 bg-pearl">
        <ul className="container-x grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASSURANCE.map((r) => (
            <li key={r} className="flex items-start gap-3 text-sm font-semibold text-ink">
              <CheckIcon className="mt-0.5 h-5 w-5 flex-none text-gold-600" />{r}
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES */}
      <section id="services" className="section scroll-mt-28">
        <div className="container-x">
          <h2 className="max-w-3xl text-3xl md:text-5xl">Nos 5 services de nettoyage à Paris et en Île-de-France</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink/75">Particuliers, professionnels, hôtes Airbnb : choisissez le service qui vous correspond et découvrez le détail de chaque prestation.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => <div key={s.slug} className="relative"><ServiceCard service={s} /></div>)}
          </div>
        </div>
      </section>

      {/* POURQUOI */}
      <section className="section bg-night text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Image src="/images/menage-airbnb-paris-maison-cool.jpeg" alt="Agent Maison Cool portant le logo de l’entreprise dans le dos, faisant un lit — ménage Airbnb à Paris" width={1152} height={864}
            sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft ring-1 ring-gold-400/40" />
          <div>
            <h2 className="text-3xl !text-white md:text-4xl">Pourquoi choisir Maison Cool pour votre nettoyage à Paris ?</h2>
            <ul className="mt-8 space-y-6">
              {[
                ['Une équipe de proximité', 'Basés à Paris, nous rejoignons rapidement votre domicile, vos bureaux ou votre location partout en Île-de-France.'],
                ['Un devis clair et gratuit', 'Surface, fréquence, besoins particuliers : vous recevez une proposition adaptée, sans mauvaise surprise.'],
                ['Des finitions soignées', 'Une liste de tâches précise à chaque passage, pour un résultat constant d’une intervention à l’autre.'],
                ['Des produits adaptés', 'Des produits efficaces et choisis selon les surfaces, dans le respect de votre intérieur et de l’environnement.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <Sparkle className="mt-1 h-5 w-5 flex-none text-gold-400" />
                  <div><h3 className="text-lg !text-white">{t}</h3><p className="mt-1 text-brand-200">{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESSUS */}
      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Comment ça se passe ?</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['Vous demandez un devis', 'Formulaire, téléphone ou WhatsApp : décrivez votre besoin en deux minutes.'],
              ['Nous vous répondons', 'Nous validons les détails avec vous et vous envoyons une proposition claire.'],
              ['Nous intervenons', 'Notre équipe se déplace à la date convenue, à Paris ou en Île-de-France.'],
            ].map(([t, d], i) => (
              <li key={t} className="card">
                <span className="font-display text-5xl font-semibold text-gold-500">{i + 1}</span>
                <h3 className="mt-3 text-xl">{t}</h3><p className="mt-2 text-ink/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ZONES */}
      <section className="section bg-pearl">
        <div className="container-x">
          <h2 className="max-w-3xl text-3xl md:text-4xl">Une société de nettoyage basée à Paris, présente dans toute l’Île-de-France</h2>
          <p className="mt-4 max-w-2xl text-ink/75">Notre adresse : {SITE.address.street}, {SITE.address.zip} {SITE.address.city}. De là, nous desservons Paris et les sept autres départements franciliens.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ZONES.map((z) => (
              <li key={z.slug}>
                <Link href={`/zones/${z.slug}`} className="block rounded-2xl border border-brand-100 bg-white px-5 py-4 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-soft">
                  Nettoyage {zoneLabel(z)}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/nettoyage-paris-ile-de-france" className="btn-primary mt-8">Voir toute la zone d’intervention</Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section scroll-mt-28">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl md:text-4xl">Questions fréquentes sur notre service de nettoyage</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
