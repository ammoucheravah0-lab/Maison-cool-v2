export type Zone = { slug: string; name: string; code: string; flavor: string; cities: string[] };

export const ZONES: Zone[] = [
  { slug: 'paris-75', name: 'Paris', code: '75', flavor: 'Appartements, bureaux, boutiques et locations touristiques des 20 arrondissements.',
    cities: ['Paris 1er à 20e', 'Le Marais', 'Montmartre', 'Belleville', 'Bastille', 'Batignolles', 'Montparnasse', 'Buttes-Chaumont', 'Bercy'] },
  { slug: 'hauts-de-seine-92', name: 'Hauts-de-Seine', code: '92', flavor: 'Sièges d’entreprises, bureaux et logements de l’ouest parisien.',
    cities: ['Boulogne-Billancourt', 'Nanterre', 'Courbevoie', 'Levallois-Perret', 'Issy-les-Moulineaux', 'Neuilly-sur-Seine', 'Puteaux', 'Colombes', 'Asnières-sur-Seine', 'Clichy'] },
  { slug: 'seine-saint-denis-93', name: 'Seine-Saint-Denis', code: '93', flavor: 'Locaux professionnels, commerces et logements du nord-est francilien.',
    cities: ['Saint-Denis', 'Montreuil', 'Pantin', 'Aubervilliers', 'Bobigny', 'Saint-Ouen-sur-Seine', 'Bondy', 'Noisy-le-Sec', 'Le Bourget', 'Rosny-sous-Bois'] },
  { slug: 'val-de-marne-94', name: 'Val-de-Marne', code: '94', flavor: 'Ménage à domicile, commerces de proximité et bureaux du sud-est parisien.',
    cities: ['Créteil', 'Vincennes', 'Saint-Maur-des-Fossés', 'Vitry-sur-Seine', 'Ivry-sur-Seine', 'Maisons-Alfort', 'Charenton-le-Pont', 'Villejuif', 'Choisy-le-Roi', 'Champigny-sur-Marne'] },
  { slug: 'yvelines-78', name: 'Yvelines', code: '78', flavor: 'Maisons, résidences et locaux d’activité de l’ouest francilien.',
    cities: ['Versailles', 'Saint-Germain-en-Laye', 'Poissy', 'Sartrouville', 'Mantes-la-Jolie', 'Rambouillet', 'Les Mureux', 'Conflans-Sainte-Honorine', 'Chatou', 'Le Vésinet'] },
  { slug: 'essonne-91', name: 'Essonne', code: '91', flavor: 'Logements, bureaux et commerces du sud de l’Île-de-France.',
    cities: ['Évry-Courcouronnes', 'Massy', 'Palaiseau', 'Savigny-sur-Orge', 'Corbeil-Essonnes', 'Les Ulis', 'Étampes', 'Athis-Mons', 'Orsay', 'Draveil'] },
  { slug: 'seine-et-marne-77', name: 'Seine-et-Marne', code: '77', flavor: 'Maisons individuelles, locaux professionnels et locations de l’est francilien.',
    cities: ['Meaux', 'Melun', 'Chelles', 'Pontault-Combault', 'Fontainebleau', 'Torcy', 'Chessy', 'Savigny-le-Temple', 'Lagny-sur-Marne', 'Montereau-Fault-Yonne'] },
  { slug: 'val-d-oise-95', name: 'Val-d’Oise', code: '95', flavor: 'Logements, bureaux et commerces du nord-ouest francilien.',
    cities: ['Cergy', 'Argenteuil', 'Sarcelles', 'Pontoise', 'Enghien-les-Bains', 'Montmorency', 'Gonesse', 'Taverny', 'Franconville', 'Roissy-en-France'] },
];

export const zoneLabel = (z: Zone) => `${z.name} (${z.code})`;
export const getZone = (slug: string) => ZONES.find((z) => z.slug === slug);
