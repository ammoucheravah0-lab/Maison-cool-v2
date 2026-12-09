import Image from 'next/image';
import type { Service } from '@/lib/services';
import { SERVICE_ICONS } from './Icons';
import Sparkle from './Sparkle';

/** Photo si le service en a une, sinon panneau illustré aux couleurs de la marque (jamais d'image cassée). */
export default function ServiceVisual({ service, className = '', priority = false }: { service: Service; className?: string; priority?: boolean }) {
  if (service.photo) {
    return <Image src={`/images/${service.photo.file}`} alt={service.photo.alt} width={1152} height={864} priority={priority}
      sizes="(min-width: 1024px) 560px, 100vw" className={`object-cover ${className}`} />;
  }
  const Icon = SERVICE_ICONS[service.icon];
  return (
    <div aria-hidden="true" className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-night via-brand-900 to-brand-700 text-gold-300 ${className}`}>
      <Sparkle className="absolute right-[12%] top-[14%] h-10 w-10 animate-twinkle text-gold-400/70" />
      <Sparkle className="absolute bottom-[18%] left-[14%] h-6 w-6 animate-twinkle text-brand-300/70 [animation-delay:1.2s]" />
      <Icon className="h-24 w-24" strokeWidth={1.2} />
    </div>
  );
}
