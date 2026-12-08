import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import Sparkle from '@/components/Sparkle';
import QuoteForm from '@/components/QuoteForm';
import Faq, { FaqItem } from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { SERVICES, SITE } from '@/lib/site';
import { faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Entreprise de nettoyage Alfortville (94) – Paris & Île-de-France | Maison Cool' },
  description: 'Société de nettoyage à Alfortville : ménage à domicile dans le Val-de-Marne, bureaux, vitres, commerces et ménage Airbnb Paris. Devis gratuit au 07 58 76 87 85.',
  alternates: { canonical: '/' },
};

const FAQ: FaqItem[] = [
  { q: 'Intervenez-vous en dehors d’Alfortville ?', a: 'Oui. Nous sommes basés à Alfortville (94) et intervenons à Paris ainsi que dans toute l’Île-de-France.' },
  { q: 'Comment obtenir un devis de nettoyage ?', a: 'Remplissez le formulaire de cette page, appelez le 07 58 76 87 85 ou écrivez-nous sur WhatsApp. Le devis est gratuit.' },
  { q: 'Proposez-vous un ménage régulier et ponctuel ?', a: 'Les deux. Vous choisissez un passage hebdomadaire, bimensuel, mensuel ou une intervention unique.' },
  { q: 'Pouvez-vous gérer le ménage de mon Airbnb ?', a: 'Oui, nous assurons la remise en état entre deux locataires à Paris et en Île-de-France : ménage complet, linge et vérification du logement.' },
  { q: 'Travaillez-vous pour les professionnels ?', a: 'Oui : bureaux, locaux professionnels, boutiques et commerces, avec des horaires adaptés à votre activité.' },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ)} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-mist">
        <Sparkle className="absolute right-[8%] top-10 h-16 w-16 text-brand-400/60" />
        <Sparkle className="absolute right-[2%] top-36 h-8 w-8 text-brand-500/50" />
        <div className="container-x grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.1] md:text-6xl">Entreprise de nettoyage à Alfortville, pour votre maison, vos bureaux et vos locations</h1>
            <p className="mt-6 max-w-xl text-lg text-ink/80">
              Maison Cool intervient dans le Val-de-Marne (94), à Paris et partout en Île-de-France : ménage à domicile, bureaux, vitres, commerces et Airbnb.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#devis" className="btn-leaf">Demander un devis gratuit</Link>
              <a href={SITE.phoneHref} className="btn-ghost">Appeler {SITE.phone}</a>
            </div>
          </div>
          <div className="relative">
            {/* a changer la photo */}
            <Photo file="Agent_maison-cool_nettoyage_Airbnb.jpeg" priority className="aspect-[4/3] w-full rounded-[2rem] shadow-soft"
              alt="Équipe Maison Cool nettoyant un appartement lumineux à Alfortville, Val-de-Marne" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="container-x">
          <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">Nos 5 services de nettoyage à Alfortville, Paris et en Île-de-France</h2>
          <p className="mt-4 max-w-2xl text-ink/80">Particuliers, professionnels, hôtes Airbnb : une prestation claire, un devis gratuit, un résultat soigné.</p>
          <div className="mt-12 space-y-14">
            {SERVICES.map((s, i) => (
              <article key={s.id} id={s.id} className="grid scroll-mt-24 items-center gap-8 md:grid-cols-2">
                {/* a changer la photo */}
                <Photo file="Agent_maison-cool_nettoyage_Airbnb.jpeg" alt={s.alt} className={`aspect-[3/2] w-full rounded-3xl ${i % 2 ? 'md:order-2' : ''}`} />
                <div>
                  <h3 className="text-2xl font-bold">{s.name}</h3>
                  <p className="mt-3 text-ink/80">{s.long}</p>
                  <Link href="#devis" className="btn-ghost mt-5">Devis {s.name.toLowerCase()}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI */}
      <section className="section bg-brand-900 text-white">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold !text-white md:text-4xl">Pourquoi choisir Maison Cool, société de nettoyage dans le Val-de-Marne ?</h2>
            {/* a changer la photo */}
            <Photo file="Agent_maison-cool_nettoyage_Airbnb.jpeg" className="mt-8 aspect-[3/2] w-full rounded-3xl"
              alt="Agents d’entretien Maison Cool en tenue de travail devant un immeuble à Paris" />
          </div>
          <ul className="space-y-6 self-center">
            {[
              ['Une équipe locale', 'Basés à Alfortville, nous connaissons le Val-de-Marne et Paris : déplacements rapides, planning fiable.'],
              ['Un devis gratuit et clair', 'Vous recevez une proposition adaptée à votre surface, à votre fréquence et à vos besoins.'],
              ['Des produits respectueux', 'Nous privilégions des produits d’entretien efficaces et soucieux de l’environnement, comme la feuille de notre logo.'],
              ['Une réponse rapide', 'Téléphone, WhatsApp, email ou formulaire : choisissez le canal qui vous convient.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <Sparkle className="mt-1 h-6 w-6 flex-none text-leaf-400" />
                <div><h3 className="text-lg font-semibold !text-white">{t}</h3><p className="text-brand-100">{d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESSUS (vraie séquence) */}
      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl font-bold md:text-4xl">Comment ça se passe ?</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['1', 'Vous demandez un devis', 'Formulaire, téléphone ou WhatsApp : décrivez votre besoin en deux minutes.'],
              ['2', 'Nous vous répondons', 'Nous validons les détails avec vous et vous envoyons une proposition claire.'],
              ['3', 'Nous intervenons', 'Notre équipe se déplace à Alfortville, Paris ou en Île-de-France à la date convenue.'],
            ].map(([n, t, d]) => (
              <li key={n} className="rounded-3xl border border-brand-100 p-6">
                <span className="font-display text-4xl font-extrabold text-brand-500">{n}</span>
                <h3 className="mt-2 text-xl font-bold">{t}</h3><p className="mt-2 text-ink/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ZONE */}
      <section className="section bg-mist">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Une société de nettoyage à Alfortville qui rayonne sur toute l’Île-de-France</h2>
            <p className="mt-4 text-ink/80">Notre adresse opérationnelle est au {SITE.address.street}, {SITE.address.zip} {SITE.address.city}. De là, nous desservons le Val-de-Marne, Paris et l’ensemble de l’Île-de-France.</p>
            <Link href="/nettoyage-alfortville-paris-idf" className="btn-primary mt-6">Voir notre zone d’intervention</Link>
          </div>
          {/* a changer la photo */}
          <Photo file="Agent_maison-cool_nettoyage_Airbnb.jpeg" className="aspect-[3/2] w-full rounded-3xl"
            alt="Vue des bords de Seine à Alfortville avec Paris en arrière-plan — nettoyage Île-de-France" />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section scroll-mt-20">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl font-bold md:text-4xl">Questions fréquentes sur notre service de nettoyage</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      {/* DEVIS */}
      <section id="devis" className="section scroll-mt-20 bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x max-w-3xl">
          <h2 className="text-center text-3xl font-bold md:text-4xl">Demandez votre devis de nettoyage gratuit</h2>
          <p className="mb-8 mt-3 text-center text-ink/80">Réponse rapide pour Alfortville, Paris et l’Île-de-France.</p>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
