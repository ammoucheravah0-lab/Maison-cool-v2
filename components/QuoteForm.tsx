'use client';
import { useState } from 'react';
import { SERVICES, FREQUENCIES } from '@/lib/site';

type Status = { type: 'idle' | 'loading' | 'ok' | 'error'; msg?: string };

export default function QuoteForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>({ type: 'idle' });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ type: 'loading' });
    try {
      const res = await fetch('/api/devis', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data: { error?: string } | null = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || 'Envoi impossible. Appelez-nous au 07 58 76 87 85.');
      form.reset();
      setStatus({ type: 'ok', msg: 'Merci ! Votre demande est bien envoyée. Nous vous répondons rapidement.' });
    } catch (err) {
      setStatus({ type: 'error', msg: err instanceof Error ? err.message : 'Envoi impossible. Appelez-nous au 07 58 76 87 85.' });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-soft md:grid-cols-2 md:p-8" noValidate={false}>
      <label className="md:col-span-2"><span className="mb-1 block text-sm font-semibold">Nom, prénom ou société *</span>
        <input name="nom" required autoComplete="name" className="field" placeholder="Ex. Sophie Martin ou SARL Dupont" /></label>
      <label><span className="mb-1 block text-sm font-semibold">Téléphone *</span>
        <input name="telephone" type="tel" required autoComplete="tel" className="field" placeholder="06 12 34 56 78" /></label>
      <label><span className="mb-1 block text-sm font-semibold">Email *</span>
        <input name="email" type="email" required autoComplete="email" className="field" placeholder="vous@exemple.fr" /></label>
      <label><span className="mb-1 block text-sm font-semibold">Ville ou code postal *</span>
        <input name="ville" required className="field" placeholder="Alfortville 94140" /></label>
      <label><span className="mb-1 block text-sm font-semibold">Type de prestation *</span>
        <select name="prestation" required defaultValue={defaultService ?? ''} className="field">
          <option value="" disabled>Choisissez un service</option>
          {SERVICES.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
        </select></label>
      <label><span className="mb-1 block text-sm font-semibold">Surface approximative (m²)</span>
        <input name="surface" type="number" min={1} inputMode="numeric" className="field" placeholder="Ex. 60" /></label>
      <label><span className="mb-1 block text-sm font-semibold">Fréquence souhaitée</span>
        <select name="frequence" defaultValue="" className="field">
          <option value="" disabled>Choisissez</option>
          {FREQUENCIES.map((f) => <option key={f} value={f}>{f}</option>)}
        </select></label>
      <label className="md:col-span-2"><span className="mb-1 block text-sm font-semibold">Précisions</span>
        <textarea name="message" rows={4} className="field" placeholder="Accès, horaires souhaités, besoins particuliers…" /></label>
      {/* Anti-spam (honeypot) : doit rester vide */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="md:col-span-2">
        <button type="submit" disabled={status.type === 'loading'} className="btn-leaf w-full disabled:opacity-60 md:w-auto">
          {status.type === 'loading' ? 'Envoi en cours…' : 'Recevoir mon devis gratuit'}
        </button>
        {status.msg && <p role="status" className={`mt-3 text-sm font-semibold ${status.type === 'ok' ? 'text-leaf-700' : 'text-red-700'}`}>{status.msg}</p>}
      </div>
    </form>
  );
}
