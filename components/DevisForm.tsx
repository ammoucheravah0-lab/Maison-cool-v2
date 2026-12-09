'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import QuoteForm from './QuoteForm';
import { getService } from '@/lib/services';

function Inner() {
  const slug = useSearchParams().get('service');
  return <QuoteForm defaultService={slug ? getService(slug)?.name : undefined} />;
}

/** Formulaire de /devis : lit ?service=<slug> pour présélectionner la prestation (page reste statique). */
export default function DevisForm() {
  return <Suspense fallback={<QuoteForm />}><Inner /></Suspense>;
}
