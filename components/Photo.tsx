'use client';
import Image from 'next/image';
import { useState } from 'react';

/** Affiche /public/images/<file>. Si l'image n'existe pas encore, un placeholder aux couleurs de la marque s'affiche. */
export default function Photo({ file, alt, className = '', priority = false }: { file: string; alt: string; className?: string; priority?: boolean }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-brand-100 via-brand-50 to-leaf-100 ${className}`} />;
  }
  return (
    <Image src={`/images/${file}`} alt={alt} width={1200} height={800} priority={priority} onError={() => setMissing(true)}
      className={`object-cover ${className}`} sizes="(min-width: 1024px) 50vw, 100vw" />
  );
}
