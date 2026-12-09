export type ServiceIcon = 'home' | 'building' | 'window' | 'store' | 'key';
export type Service = {
  slug: string; name: string; navLabel: string; icon: ServiceIcon;
  h1: string; metaTitle: string; metaDescription: string; short: string; intro: string;
  photo?: { file: string; alt: string };
  prestations: string[]; steps: { t: string; d: string }[]; avantages: { t: string; d: string }[];
  pour: string; faq: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: 'nettoyage-a-domicile', name: 'Nettoyage à domicile', navLabel: 'Nettoyage à domicile', icon: 'home',
    h1: 'Nettoyage à domicile à Paris et en Île-de-France',
    metaTitle: 'Nettoyage à domicile Paris & Île-de-France | Maison Cool',
    metaDescription: 'Ménage à domicile régulier ou ponctuel à Paris et en Île-de-France : cuisine, salle de bains, sols, vitres. Devis gratuit et réponse rapide.',
    short: 'Ménage régulier ou ponctuel chez vous, à Paris et dans toute l’Île-de-France.',
    intro: 'Maison Cool prend en charge le ménage de votre appartement ou de votre maison, à Paris comme dans les huit départements d’Île-de-France. Choisissez un passage régulier pour retrouver chaque semaine un intérieur impeccable, ou une intervention ponctuelle avant un événement, après des travaux ou un emménagement.',
    photo: { file: 'menage-domicile-paris-maison-cool.jpeg', alt: 'Agent Maison Cool en uniforme essuyant une table dans un appartement parisien — ménage à domicile à Paris' },
    prestations: ['Dépoussiérage des meubles, plinthes et surfaces', 'Aspirateur et lavage des sols de toutes les pièces', 'Cuisine : plan de travail, évier, plaques, extérieur des appareils', 'Salle de bains et WC : désinfection, détartrage des surfaces, miroirs', 'Nettoyage des vitres accessibles et des encadrements', 'Changement du linge de lit et vidage des poubelles sur demande'],
    steps: [
      { t: 'Vous décrivez votre logement', d: 'Surface, nombre de pièces, fréquence souhaitée et vos priorités : en deux minutes via le formulaire de devis.' },
      { t: 'Nous vous envoyons une proposition', d: 'Un devis gratuit et clair, adapté à votre logement, avec le créneau de passage proposé.' },
      { t: 'Notre agent intervient', d: 'Il suit une liste de tâches précise, pièce par pièce, avec le matériel et les produits adaptés.' },
      { t: 'Vous ajustez à tout moment', d: 'Une pièce à renforcer, un jour à changer : nous adaptons les prestations à votre rythme de vie.' },
    ],
    avantages: [
      { t: 'Un rythme sur mesure', d: 'Hebdomadaire, bimensuel, mensuel ou ponctuel : vous choisissez la fréquence.' },
      { t: 'Une équipe de proximité', d: 'Basés à Paris, nous intervenons rapidement dans toute l’Île-de-France.' },
      { t: 'Des produits adaptés', d: 'Des produits efficaces sur chaque surface, avec une attention particulière aux foyers avec enfants ou animaux.' },
    ],
    pour: 'Particuliers actifs, familles, seniors, propriétaires de résidences secondaires ou toute personne qui souhaite gagner du temps et retrouver un intérieur soigné sans effort.',
    faq: [
      { q: 'Dois-je fournir le matériel et les produits ?', a: 'Non. Notre agent vient avec le matériel nécessaire. Si vous préférez que nous utilisions vos produits, indiquez-le dans votre demande.' },
      { q: 'Faut-il être présent pendant le ménage ?', a: 'Pas obligatoirement. Beaucoup de clients nous confient les clés ou un code d’accès. Nous convenons ensemble des modalités.' },
      { q: 'Intervenez-vous en banlieue parisienne ?', a: 'Oui, à Paris et dans tout le Val-de-Marne, les Hauts-de-Seine, la Seine-Saint-Denis, les Yvelines, l’Essonne, la Seine-et-Marne et le Val-d’Oise.' },
    ],
  },
  {
    slug: 'nettoyage-bureaux', name: 'Nettoyage de bureaux et locaux professionnels', navLabel: 'Bureaux et locaux pro', icon: 'building',
    h1: 'Nettoyage de bureaux et locaux professionnels à Paris et en Île-de-France',
    metaTitle: 'Nettoyage de bureaux Paris & Île-de-France | Maison Cool',
    metaDescription: 'Entreprise de nettoyage de bureaux et locaux professionnels à Paris et en Île-de-France : entretien régulier, sanitaires, parties communes. Devis gratuit.',
    short: 'Des espaces de travail sains et soignés, avant ou après les heures d’ouverture.',
    intro: 'Un bureau propre améliore le confort de vos équipes et l’image que vous donnez à vos clients. Maison Cool assure l’entretien régulier de vos locaux professionnels à Paris et en Île-de-France, en dehors de vos heures d’activité pour ne jamais perturber le travail.',
    prestations: ['Dépoussiérage des postes de travail, étagères et mobilier', 'Aspiration et lavage des sols, moquettes comprises', 'Désinfection des sanitaires et réapprovisionnement des consommables', 'Entretien des cuisines, espaces de pause et salles de réunion', 'Nettoyage des parties communes, accueil et escaliers', 'Vidage des corbeilles et tri des déchets selon vos consignes'],
    steps: [
      { t: 'Visite ou échange préalable', d: 'Nous cernons la surface, les contraintes d’accès et les zones sensibles de vos locaux.' },
      { t: 'Cahier des charges et devis', d: 'Fréquence, horaires et tâches sont détaillés dans une proposition claire et gratuite.' },
      { t: 'Mise en place du planning', d: 'Passages avant ouverture ou en soirée, selon votre organisation.' },
      { t: 'Suivi et ajustements', d: 'Un interlocuteur unique reçoit vos remarques et adapte les prestations.' },
    ],
    avantages: [
      { t: 'Horaires adaptés', d: 'Nous intervenons tôt le matin, le soir ou le week-end pour respecter votre activité.' },
      { t: 'Un interlocuteur dédié', d: 'Un contact direct par téléphone, WhatsApp ou email pour toute demande.' },
      { t: 'Une prestation évolutive', d: 'Ajoutez les vitres, une remise en état ou un passage supplémentaire quand vous en avez besoin.' },
    ],
    pour: 'Start-ups, TPE et PME, cabinets (avocats, comptables, médicaux), agences, espaces de coworking et copropriétés avec parties communes.',
    faq: [
      { q: 'Quelle fréquence choisir pour un bureau ?', a: 'Cela dépend de l’effectif et de l’usage : de un passage par semaine pour un petit plateau à un passage quotidien pour des locaux très fréquentés. Nous vous conseillons lors du devis.' },
      { q: 'Pouvez-vous intervenir en dehors des heures de travail ?', a: 'Oui, c’est même notre mode de fonctionnement habituel : avant l’ouverture, en soirée ou le week-end.' },
      { q: 'Intervenez-vous dans toute l’Île-de-France ?', a: 'Oui, à Paris et dans les départements 92, 93, 94, 78, 91, 77 et 95.' },
    ],
  },
  {
    slug: 'nettoyage-vitres-vitrines', name: 'Nettoyage de vitres et vitrines', navLabel: 'Vitres et vitrines', icon: 'window',
    h1: 'Nettoyage de vitres et vitrines à Paris et en Île-de-France',
    metaTitle: 'Nettoyage de vitres et vitrines Paris & IDF | Maison Cool',
    metaDescription: 'Nettoyage de vitres, baies vitrées et vitrines de magasins à Paris et en Île-de-France. Résultat net, sans traces. Devis gratuit.',
    short: 'Vitres, baies vitrées et vitrines nettes, sans traces.',
    intro: 'Des vitres éclatantes laissent entrer la lumière et soignent la première impression. Maison Cool nettoie vitres, baies vitrées, fenêtres et vitrines pour les particuliers comme pour les professionnels, à Paris et dans toute l’Île-de-France.',
    prestations: ['Vitres intérieures et extérieures accessibles en sécurité', 'Baies vitrées, fenêtres, velux et verrières', 'Vitrines de boutiques, restaurants et agences', 'Encadrements, rebords et joints', 'Nettoyage après travaux ou peinture', 'Passage régulier ou intervention unique'],
    steps: [
      { t: 'Repérage de vos surfaces', d: 'Nombre de vitres, hauteur, accessibilité et état d’encrassement.' },
      { t: 'Devis gratuit', d: 'Une proposition adaptée au type de vitrage et à la fréquence souhaitée.' },
      { t: 'Nettoyage méthodique', d: 'Dépoussiérage des encadrements puis nettoyage à la raclette pour un rendu sans traces.' },
      { t: 'Contrôle final', d: 'Vérification des reflets et des finitions avant notre départ.' },
    ],
    avantages: [
      { t: 'Un rendu net', d: 'Une technique à la raclette pensée pour éviter traces et auréoles.' },
      { t: 'Idéal pour les commerces', d: 'Passages avant l’ouverture pour une vitrine impeccable dès le matin.' },
      { t: 'Combinable', d: 'Associez les vitres à l’entretien de vos bureaux ou de votre domicile.' },
    ],
    pour: 'Particuliers, commerçants, restaurateurs, agences, bureaux et copropriétés souhaitant des vitres claires toute l’année.',
    faq: [
      { q: 'À quelle fréquence nettoyer une vitrine ?', a: 'Pour un commerce de rue, un passage toutes les une à deux semaines maintient une belle présentation. Nous ajustons selon l’exposition de votre vitrine.' },
      { q: 'Nettoyez-vous l’extérieur des vitres ?', a: 'Oui, pour les surfaces accessibles en sécurité. Précisez la hauteur et l’accès dans votre demande de devis.' },
      { q: 'Peut-on regrouper vitres et ménage ?', a: 'Oui, c’est même pratique : une seule demande pour le ménage et les vitres, à Paris ou en Île-de-France.' },
    ],
  },
  {
    slug: 'nettoyage-commerces-boutiques', name: 'Nettoyage de boutiques et commerces', navLabel: 'Boutiques et commerces', icon: 'store',
    h1: 'Nettoyage de boutiques et commerces à Paris et en Île-de-France',
    metaTitle: 'Nettoyage de boutiques et commerces Paris & IDF | Maison Cool',
    metaDescription: 'Nettoyage de boutiques, magasins, salons et restaurants à Paris et en Île-de-France. Passages avant ouverture, devis gratuit.',
    short: 'Magasins, restaurants et salons prêts à accueillir vos clients chaque matin.',
    intro: 'Pour un commerce, la propreté fait partie de l’accueil. Maison Cool entretient votre boutique, votre salon ou votre restaurant à Paris et en Île-de-France, avec des horaires calés sur les vôtres pour que vous ouvriez toujours dans un lieu irréprochable.',
    prestations: ['Sols de la surface de vente et de la réserve', 'Comptoirs, caisses, rayonnages et mobilier d’exposition', 'Cabines d’essayage, miroirs et vitrines', 'Sanitaires clients et personnel', 'Espaces de préparation et de pause', 'Vidage des poubelles et tri des cartons'],
    steps: [
      { t: 'Analyse de votre point de vente', d: 'Surface, type de sols, zones à forte fréquentation et horaires d’ouverture.' },
      { t: 'Devis gratuit adapté', d: 'Une proposition claire avec fréquence de passage et tâches détaillées.' },
      { t: 'Intervention hors ouverture', d: 'Avant l’arrivée de vos clients ou après la fermeture, sans gêner votre activité.' },
      { t: 'Suivi régulier', d: 'Nous ajustons les passages selon vos saisons, soldes et événements.' },
    ],
    avantages: [
      { t: 'Une image soignée', d: 'Un magasin propre rassure et valorise vos produits.' },
      { t: 'Souplesse', d: 'Passages supplémentaires avant les soldes, une ouverture ou un événement.' },
      { t: 'Offre complète', d: 'Boutique et vitrines nettoyées par la même équipe.' },
    ],
    pour: 'Boutiques de prêt-à-porter, salons de coiffure et d’esthétique, restaurants, boulangeries, concept stores, agences et showrooms.',
    faq: [
      { q: 'Pouvez-vous passer avant l’ouverture de ma boutique ?', a: 'Oui. Nous planifions les passages tôt le matin ou après la fermeture selon vos horaires.' },
      { q: 'Proposez-vous un nettoyage de remise en état ?', a: 'Oui, pour une ouverture, une reprise de local ou la fin d’un chantier. Précisez-le dans votre demande.' },
      { q: 'Intervenez-vous dans les centres commerciaux ?', a: 'Oui, sous réserve des conditions d’accès. Indiquez l’adresse dans votre demande de devis.' },
    ],
  },
  {
    slug: 'nettoyage-airbnb', name: 'Nettoyage Airbnb et locations courte durée', navLabel: 'Airbnb et locations', icon: 'key',
    h1: 'Ménage Airbnb à Paris et en Île-de-France : remise en état entre locataires',
    metaTitle: 'Ménage Airbnb Paris & Île-de-France | Maison Cool',
    metaDescription: 'Ménage Airbnb et locations courte durée à Paris et en Île-de-France : remise en état entre locataires, linge, check-list hôte. Devis gratuit.',
    short: 'Remise en état entre deux locataires : ménage, linge, check-list hôte.',
    intro: 'Entre un départ le matin et une arrivée l’après-midi, votre logement doit être parfait. Maison Cool assure le ménage Airbnb et la remise en état de vos locations courte durée à Paris et en Île-de-France : ménage complet, linge changé, vérifications et signalement de tout ce qui mérite votre attention.',
    photo: { file: 'menage-airbnb-paris-maison-cool.jpeg', alt: 'Agent Maison Cool faisant le lit d’un logement de location courte durée à Paris — ménage Airbnb' },
    prestations: ['Ménage complet de toutes les pièces entre deux séjours', 'Changement et mise en place du linge de lit et des serviettes', 'Désinfection de la cuisine, de la salle de bains et des WC', 'Vérification des consommables et de l’état du logement', 'Signalement des dégâts, oublis ou objets laissés', 'Remise des clés ou gestion de la boîte à clés selon vos consignes'],
    steps: [
      { t: 'Vous partagez vos règles', d: 'Check-list, emplacement du linge, accès au logement et créneaux de rotation.' },
      { t: 'Nous planifions les passages', d: 'Selon votre calendrier de réservations, en tenant compte des départs et des arrivées.' },
      { t: 'Remise en état', d: 'Ménage, linge, vérifications : le logement est prêt pour le prochain voyageur.' },
      { t: 'Compte rendu', d: 'Nous vous signalons toute anomalie constatée sur place.' },
    ],
    avantages: [
      { t: 'Réactivité', d: 'Une équipe parisienne qui s’adapte aux rotations parfois serrées.' },
      { t: 'Qualité constante', d: 'Une check-list identique à chaque passage pour des avis voyageurs soignés.' },
      { t: 'Tranquillité d’esprit', d: 'Vous gérez vos réservations, nous gérons la propreté.' },
    ],
    pour: 'Hôtes Airbnb et Booking, propriétaires de meublés de tourisme, conciergeries, gestionnaires de résidences et de gîtes en Île-de-France.',
    faq: [
      { q: 'Pouvez-vous fournir et laver le linge ?', a: 'Nous gérons le changement du linge. Précisez dans votre demande si vous souhaitez aussi un service de blanchisserie.' },
      { q: 'Comment organisez-vous les rotations ?', a: 'Nous convenons ensemble de créneaux types selon vos horaires de départ et d’arrivée, puis nous planifions chaque passage.' },
      { q: 'Travaillez-vous avec des conciergeries ?', a: 'Oui, pour un ou plusieurs logements, à Paris et dans toute l’Île-de-France.' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const serviceUrl = (s: Service) => `/services/${s.slug}`;
