export type FaqItem = { q: string; a: string };
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-brand-100 rounded-2xl border border-brand-100 bg-white">
      {items.map((i) => (
        <details key={i.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink">
            {i.q}<span className="text-2xl leading-none text-gold-500 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 text-ink/80">{i.a}</p>
        </details>
      ))}
    </div>
  );
}
