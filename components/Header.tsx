import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';

const NAV = [
  { href: '/#services', label: 'Services' },
  { href: '/nettoyage-alfortville-paris-idf', label: 'Alfortville & Île-de-France' },
  { href: '/#faq', label: 'Questions fréquentes' },
  { href: '/#devis', label: 'Devis gratuit' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/90 backdrop-blur">
      <div className="container-x flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="Maison Cool — accueil">
          <Image src="/logo.jpg" alt="Logo Maison Cool, entreprise de nettoyage à Alfortville" width={48} height={48} priority className="h-12 w-12 rounded-full" />
          <span className="font-display text-xl font-bold text-brand-900">Maison Cool</span>
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="font-medium text-ink/80 hover:text-brand-600">{n.label}</Link>)}
        </nav>
        <a href={SITE.phoneHref} className="btn-primary hidden sm:inline-flex">{SITE.phone}</a>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-brand-200 px-4 py-2 font-semibold text-brand-800">Menu</summary>
          <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-brand-100 bg-white p-4 shadow-soft">
            {NAV.map((n) => <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2 font-medium hover:bg-brand-50">{n.label}</Link>)}
            <a href={SITE.phoneHref} className="btn-primary mt-3 w-full">Appeler {SITE.phone}</a>
          </div>
        </details>
      </div>
    </header>
  );
}
