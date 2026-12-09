import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { SERVICES, serviceUrl } from '@/lib/services';
import { ZONES, zoneLabel } from '@/lib/zones';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './Icons';

const SOCIALS = [
  { href: SITE.social.facebook, label: 'Maison Cool sur Facebook', Icon: FacebookIcon },
  { href: SITE.social.instagram, label: 'Maison Cool sur Instagram', Icon: InstagramIcon },
  { href: SITE.social.tiktok, label: 'Maison Cool sur TikTok', Icon: TikTokIcon },
];

export default function Footer() {
  return (
    <footer className="bg-night text-brand-100">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          {/* Logo à gauche, cliquable vers l'accueil */}
          <Link href="/" aria-label="Maison Cool — retour à l’accueil" className="inline-flex items-center gap-3">
            <Image src="/logo.jpg" alt="Logo Maison Cool" width={64} height={64} className="h-16 w-16 rounded-full ring-2 ring-gold-400/60" />
            <span className="font-display text-2xl font-semibold text-white">Maison Cool</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-brand-200">Entreprise de nettoyage à Paris, au service des particuliers et des professionnels dans toute l’Île-de-France.</p>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer me" aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400 hover:text-night">
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg !text-white">Nos services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.map((s) => <li key={s.slug}><Link href={serviceUrl(s)} className="hover:text-gold-300">{s.name}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg !text-white">Zones d’intervention</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {ZONES.map((z) => <li key={z.slug}><Link href={`/zones/${z.slug}`} className="hover:text-gold-300">Nettoyage {zoneLabel(z)}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg !text-white">Contact</h2>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>{SITE.address.street}<br />{SITE.address.zip} {SITE.address.city}</p>
            <p><a href={SITE.phoneHref} className="hover:text-gold-300">{SITE.phone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="hover:text-gold-300">{SITE.email}</a></p>
            <p><Link href="/devis" className="font-semibold text-gold-300 hover:underline">Demander un devis</Link></p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-brand-300">
        © {new Date().getFullYear()} Maison Cool — Nettoyage à Paris et en Île-de-France · <Link href="/mentions-legales" className="underline hover:text-white">Mentions légales</Link>
      </div>
    </footer>
  );
}
