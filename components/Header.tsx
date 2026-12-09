import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { SERVICES, serviceUrl } from '@/lib/services';
import { PhoneIcon, MailIcon } from './Icons';

export default function Header() {
  return (
    <header className="sticky top-0 z-40">
      {/* Coordonnées toujours visibles (desktop et mobile) */}
      <div className="bg-night text-xs text-brand-100 sm:text-sm">
        <div className="container-x flex items-center justify-between gap-3 py-2">
          <a href={SITE.phoneHref} className="flex items-center gap-2 font-semibold text-white transition hover:text-gold-300">
            <PhoneIcon className="h-4 w-4 text-gold-400" />{SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition hover:text-gold-300">
            <MailIcon className="h-4 w-4 text-gold-400" />{SITE.email}
          </a>
        </div>
      </div>

      <div className="border-b border-brand-100 bg-white/95 backdrop-blur">
        <div className="container-x flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3" aria-label="Maison Cool, nettoyage Paris et Île-de-France — accueil">
            <Image src="/logo.jpg" alt="Logo Maison Cool" width={48} height={48} priority className="h-11 w-11 rounded-full" />
            <span className="font-display text-xl font-semibold text-brand-900">Maison Cool</span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
            <div className="group relative">
              <Link href="/services" className="font-semibold text-ink/85 transition hover:text-brand-600">Services</Link>
              <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="rounded-2xl border border-brand-100 bg-white p-2 shadow-soft">
                  {SERVICES.map((s) => (
                    <li key={s.slug}><Link href={serviceUrl(s)} className="block rounded-xl px-4 py-2.5 font-medium text-ink/85 hover:bg-brand-50">{s.navLabel}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <Link href="/nettoyage-paris-ile-de-france" className="font-semibold text-ink/85 transition hover:text-brand-600">Paris &amp; Île-de-France</Link>
            <Link href="/#faq" className="font-semibold text-ink/85 transition hover:text-brand-600">Questions</Link>
            <Link href="/devis" className="btn-primary !px-6 !py-2.5">Devis gratuit</Link>
          </nav>

          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-brand-200 px-5 py-2 font-semibold text-brand-900">Menu</summary>
            <div className="absolute right-0 mt-3 w-[min(20rem,calc(100vw-2.5rem))] rounded-2xl border border-brand-100 bg-white p-3 shadow-soft">
              <Link href="/services" className="block rounded-xl px-3 py-2 font-semibold hover:bg-brand-50">Tous nos services</Link>
              <ul className="mb-1 ml-3 border-l border-brand-100 pl-2">
                {SERVICES.map((s) => <li key={s.slug}><Link href={serviceUrl(s)} className="block rounded-lg px-3 py-1.5 text-sm hover:bg-brand-50">{s.navLabel}</Link></li>)}
              </ul>
              <Link href="/nettoyage-paris-ile-de-france" className="block rounded-xl px-3 py-2 font-semibold hover:bg-brand-50">Paris &amp; Île-de-France</Link>
              <Link href="/#faq" className="block rounded-xl px-3 py-2 font-semibold hover:bg-brand-50">Questions fréquentes</Link>
              <Link href="/devis" className="btn-gold mt-2 w-full">Devis gratuit</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
