import Link from 'next/link';
import { SERVICE_ICONS, ArrowIcon } from './Icons';
import { serviceUrl, type Service } from '@/lib/services';

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = SERVICE_ICONS[service.icon];
  return (
    <article className="card group relative flex flex-col">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-900 text-gold-300"><Icon className="h-7 w-7" /></span>
      <h3 className="mt-5 text-xl">
        <Link href={serviceUrl(service)} className="after:absolute after:inset-0 hover:text-brand-700">{service.name}</Link>
      </h3>
      <p className="mt-2 flex-1 text-ink/75">{service.short}</p>
      <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-800 transition-all duration-300 group-hover:gap-3">
        Découvrir ce service <ArrowIcon className="h-4 w-4" />
      </span>
    </article>
  );
}
