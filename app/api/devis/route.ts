import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const esc = (v: unknown) =>
  String(v ?? '').trim().replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!)) || '—';
const clean = (v: unknown, max = 500) => String(v ?? '').trim().slice(0, max);

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });
  }
  if (!payload || typeof payload !== 'object')
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });

  const b = payload as Record<string, unknown>;
  if (b.website) return NextResponse.json({ ok: true }); // honeypot : bot

  const nom = clean(b.nom, 120), telephone = clean(b.telephone, 30), email = clean(b.email, 160);
  const ville = clean(b.ville, 120), prestation = clean(b.prestation, 120);
  const surface = clean(b.surface, 10), frequence = clean(b.frequence, 80), message = clean(b.message, 3000);
  const source = clean(b.source, 200);

  if (!nom || !telephone || !email || !ville || !prestation)
    return NextResponse.json({ error: 'Merci de remplir tous les champs obligatoires.' }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey)
    return NextResponse.json({ error: 'Le service email n’est pas configuré. Appelez-nous au 07 58 76 87 85.' }, { status: 503 });

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM ?? 'Maison Cool <onboarding@resend.dev>';
  const to = process.env.RESEND_TO ?? 'Contact@maison-cool.fr';

  try {
    const row = (label: string, value: string) =>
      `<tr><th align="left" style="padding:10px 14px;background:#EFF8FF;color:#0A2C5E;width:34%;border-bottom:1px solid #DBEFFE">${label}</th>
       <td style="padding:10px 14px;border-bottom:1px solid #DBEFFE;color:#1f2937">${value}</td></tr>`;

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto">
        <h1 style="color:#0B55B0;font-size:20px">Nouvelle demande de devis — Maison Cool</h1>
        <table cellpadding="0" cellspacing="0" style="width:100%;border:1px solid #BFE3FE;border-collapse:collapse;border-radius:8px">
          ${row('Client', esc(nom))}
          ${row('Contact', `Tél. : <a href="tel:${esc(telephone)}">${esc(telephone)}</a><br>Email : <a href="mailto:${esc(email)}">${esc(email)}</a>`)}
          ${row('Prestation', esc(prestation))}
          ${row('Adresse / Ville', esc(ville))}
          ${row('Surface', surface ? `${esc(surface)} m²` : '—')}
          ${row('Fréquence', esc(frequence))}
          ${row('Page d’origine', esc(source))}
          ${row('Détails', esc(message).replace(/\n/g, '<br>'))}
        </table>
        <p style="color:#6b7280;font-size:12px">Envoyé depuis le formulaire de maison-cool.fr</p>
      </div>`;

    const { error } = await resend.emails.send({
      from, to: [to], replyTo: email,
      subject: `Devis ${prestation} — ${nom} (${ville})`, html,
    });
    if (error) {
      console.error('Resend error', error);
      const detail = process.env.NODE_ENV === 'development' ? ` (${error.message})` : '';
      return NextResponse.json({ error: `Envoi impossible pour le moment.${detail} Appelez-nous au 07 58 76 87 85.` }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Resend request failed', error);
    const detail = process.env.NODE_ENV === 'development' && error instanceof Error ? ` (${error.message})` : '';
    return NextResponse.json({ error: `Envoi impossible pour le moment.${detail} Appelez-nous au 07 58 76 87 85.` }, { status: 502 });
  }
}
