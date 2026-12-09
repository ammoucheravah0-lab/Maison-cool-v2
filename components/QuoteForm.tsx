'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { SERVICES } from '@/lib/services';
import { FREQUENCIES } from '@/lib/site';

type Errors = Partial<Record<'nom' | 'telephone' | 'email' | 'ville' | 'prestation', string>>;
type Status = { type: 'idle' | 'loading' | 'ok' | 'error'; msg?: string };

function validate(d: Record<string, string>): Errors {
  const e: Errors = {};
  if (!d.nom?.trim()) e.nom = 'Indiquez votre nom, prénom ou société.';
  if (d.telephone?.replace(/\D/g, '').length < 10) e.telephone = 'Indiquez un numéro valide (10 chiffres minimum).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email ?? '')) e.email = 'Indiquez une adresse email valide.';
  if (!d.ville?.trim()) e.ville = 'Indiquez votre ville ou code postal.';
  if (!d.prestation) e.prestation = 'Choisissez un type de prestation.';
  return e;
}

/** defaultService = nom exact du service à présélectionner (ex. "Nettoyage Airbnb et locations courte durée"). */
export default function QuoteForm({ defaultService }: { defaultService?: string }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>({ type: 'idle' });
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ type: 'error', msg: 'Merci de corriger les champs indiqués.' });
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setStatus({ type: 'loading' });
    try {
      const res = await fetch('/api/devis', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: pathname }),
      });
      const json: { error?: string } | null = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error || 'Envoi impossible. Appelez-nous au 07 58 76 87 85.');
      form.reset();
      setStatus({ type: 'ok', msg: 'Merci ! Votre demande est bien envoyée. Nous vous répondons rapidement.' });
    } catch (err) {
      setStatus({ type: 'error', msg: err instanceof Error ? err.message : 'Envoi impossible. Appelez-nous au 07 58 76 87 85.' });
    }
  }

  const err = (k: keyof Errors) => errors[k] ? <span id={`err-${k}`} className="mt-1 block text-sm text-red-700">{errors[k]}</span> : null;
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `err-${k}` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl border border-brand-100 bg-white p-6 shadow-soft md:grid-cols-2 md:p-9">
      <label className="md:col-span-2"><span className="mb-1.5 block text-sm font-semibold">Nom, prénom ou société *</span>
        <input name="nom" required autoComplete="name" className="field" placeholder="Ex. Sophie Martin ou SARL Dupont" {...aria('nom')} />{err('nom')}</label>
      <label><span className="mb-1.5 block text-sm font-semibold">Téléphone *</span>
        <input name="telephone" type="tel" required autoComplete="tel" className="field" placeholder="06 12 34 56 78" {...aria('telephone')} />{err('telephone')}</label>
      <label><span className="mb-1.5 block text-sm font-semibold">Email *</span>
        <input name="email" type="email" required autoComplete="email" className="field" placeholder="vous@exemple.fr" {...aria('email')} />{err('email')}</label>
      <label><span className="mb-1.5 block text-sm font-semibold">Ville ou code postal *</span>
        <input name="ville" required className="field" placeholder="Paris 75019" {...aria('ville')} />{err('ville')}</label>
      <label><span className="mb-1.5 block text-sm font-semibold">Type de prestation *</span>
        <select name="prestation" required defaultValue={defaultService ?? ''} key={defaultService ?? 'none'} className="field" {...aria('prestation')}>
          <option value="" disabled>Choisissez un service</option>
          {SERVICES.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
        </select>{err('prestation')}</label>
      <label><span className="mb-1.5 block text-sm font-semibold">Surface approximative (m²)</span>
        <input name="surface" type="number" min={1} inputMode="numeric" className="field" placeholder="Ex. 60" /></label>
      <label><span className="mb-1.5 block text-sm font-semibold">Fréquence souhaitée</span>
        <select name="frequence" defaultValue="" className="field">
          <option value="" disabled>Choisissez</option>
          {FREQUENCIES.map((f) => <option key={f} value={f}>{f}</option>)}
        </select></label>
      <label className="md:col-span-2"><span className="mb-1.5 block text-sm font-semibold">Précisions</span>
        <textarea name="message" rows={4} className="field" placeholder="Accès, horaires souhaités, besoins particuliers…" /></label>
      {/* Anti-spam (honeypot) : doit rester vide */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="md:col-span-2">
        <button type="submit" disabled={status.type === 'loading'} className="btn-gold w-full disabled:opacity-60 md:w-auto">
          {status.type === 'loading' ? 'Envoi en cours…' : 'Recevoir mon devis gratuit'}
        </button>
        <p className="mt-3 text-xs text-ink/60">Vos informations servent uniquement à répondre à votre demande.</p>
        {status.msg && <p role="status" className={`mt-3 text-sm font-semibold ${status.type === 'ok' ? 'text-leaf-700' : 'text-red-700'}`}>{status.msg}</p>}
      </div>
    </form>
  );
}
