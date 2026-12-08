import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Mentions légales',
  alternates: { canonical: '/mentions-legales' },
  robots: { index: false, follow: true },
};

export default function Mentions() {
  return (
    <div className="container-x max-w-3xl space-y-8 py-16">
      <h1 className="text-4xl font-bold">Mentions légales</h1>
      <section>
        <h2 className="text-2xl font-bold">Éditeur du site</h2>
        <p className="mt-2">
          Maison Cool — [forme juridique et capital à compléter]<br />
          SIRET : [à compléter] · TVA intracommunautaire : [à compléter]<br />
          Siège / domiciliation : {SITE.hq.street}, {SITE.hq.zip} {SITE.hq.city}<br />
          Adresse opérationnelle : {SITE.address.street}, {SITE.address.zip} {SITE.address.city}<br />
          Téléphone : {SITE.phone} · Email : {SITE.email}<br />
          Directeur de la publication : [nom à compléter]
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-bold">Hébergement</h2>
        <p className="mt-2">[Nom, adresse et contact de l’hébergeur à compléter, ex. Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis]</p>
      </section>
      <section>
        <h2 className="text-2xl font-bold">Données personnelles</h2>
        <p className="mt-2">Les informations saisies dans le formulaire de devis (identité, coordonnées, détails de la demande) sont utilisées uniquement pour répondre à votre demande. Elles sont transmises par email à Maison Cool via le service Resend. Conformément au RGPD, vous pouvez exercer vos droits d’accès, de rectification et de suppression en écrivant à {SITE.email}.</p>
      </section>
      <section>
        <h2 className="text-2xl font-bold">Propriété intellectuelle</h2>
        <p className="mt-2">Le contenu du site (textes, logo, images) est la propriété de Maison Cool. Toute reproduction sans autorisation est interdite.</p>
      </section>
    </div>
  );
}
