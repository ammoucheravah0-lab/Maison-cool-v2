import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <h1 className="text-4xl">Page introuvable</h1>
        <p className="mt-4 text-ink/75">Cette page n’existe pas ou a été déplacée. Retrouvez nos services ou demandez un devis gratuit.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Retour à l’accueil</Link>
          <Link href="/devis" className="btn-gold">Demander un devis</Link>
        </div>
      </div>
    </section>
  );
}
