import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function CtaBand({ title = 'Un devis gratuit pour votre nettoyage à Paris et en Île-de-France' }: { title?: string }) {
  return (
    <section className="bg-night py-16 text-center">
      <div className="container-x">
        <h2 className="mx-auto max-w-2xl text-3xl !text-white md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-brand-200">Décrivez votre besoin en deux minutes : nous vous répondons rapidement.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/devis" className="btn-gold">Demander un devis gratuit</Link>
          <a href={SITE.phoneHref} className="btn-ghost-light">Appeler {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
