import Link from 'next/link';
import { SITE, SERVICES } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl font-bold text-white">Maison Cool</p>
          <p className="mt-3 text-sm text-brand-200">Entreprise de nettoyage à Alfortville, au service de Paris et de toute l’Île-de-France.</p>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-white">Services</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICES.map((s) => <li key={s.id}><Link href={`/#${s.id}`} className="hover:text-white">{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-white">Contact</h2>
          <address className="mt-3 space-y-2 text-sm not-italic">
            <p>{SITE.address.street}<br />{SITE.address.zip} {SITE.address.city}</p>
            <p><a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></p>
          </address>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-white">Suivez-nous</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer me" className="hover:text-white">Facebook</a></li>
            <li><a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer me" className="hover:text-white">Instagram</a></li>
            <li><a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer me" className="hover:text-white">TikTok</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-800 py-5 text-center text-xs text-brand-300">
        © {new Date().getFullYear()} Maison Cool — Alfortville (94) · <Link href="/mentions-legales" className="underline hover:text-white">Mentions légales</Link>
      </div>
    </footer>
  );
}
