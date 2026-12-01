export type Category = "Désert" | "Culture" | "Océan" | "Ailleurs";

export interface Highlight {
  label: string;
  title: string;
  text: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  place: string;
  categories: Category[];
  persona: string;
  tagline: string;
  description: string;
  image: string;
  coordinates: string;
  duration: string;
  days: number;
  price: number;
  season: string;
  tags: string[];
  highlights: Highlight[];
  featured?: boolean;
}

const px = (id: number, file: string, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/${file}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const destinations: Destination[] = [
  {
    id: "merzouga",
    name: "Merzouga",
    country: "Maroc",
    place: "Sahara · Erg Chebbi",
    categories: ["Désert"],
    persona: "Pour les âmes nomades",
    tagline: "Là où les dunes avalent l'horizon.",
    description:
      "Un bivouac de toile et de bois au cœur des dunes dorées. On marche à l'aube, on boit le thé sous les tamaris, puis on laisse le silence faire son travail. Cinq jours pour ralentir pour de vrai.",
    image: px(17877123, "pexels-photo-17877123", 900, 1150),
    coordinates: "31.08° N · 4.01° O",
    duration: "5 jours · 4 nuits",
    days: 5,
    price: 1450,
    season: "Sept. — Avril",
    tags: ["Dunes", "Bivouac", "Étoiles"],
    highlights: [
      { label: "Jour 1", title: "Marrakech, la porte du sud", text: "Arrivée, riad discret dans la médina et dîner sur le toit, face à l'Atlas." },
      { label: "Jour 2", title: "La route des kasbahs", text: "Traversée des paysages ocre, vallée du Draa et pause chez une famille berbère." },
      { label: "Jour 3", title: "Le grand silence", text: "Dromadaires au coucher du soleil, bivouac dans l'Erg Chebbi et ciel à 360°." },
    ],
    featured: true,
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Maroc",
    place: "Médina · Palmeraie",
    categories: ["Culture"],
    persona: "Pour les esprits curieux",
    tagline: "Le rouge avant l'heure bleue.",
    description:
      "Une parenthèse dans un riad secret, des ateliers d'artisans ouverts rien que pour nous, et Marrakech racontée par ceux qui y vivent. Le soir, on monte sur les toits regarder la ville s'éteindre.",
    image: px(412050, "pexels-photo-412050", 900, 1150),
    coordinates: "31.62° N · 7.98° O",
    duration: "4 jours · 3 nuits",
    days: 4,
    price: 980,
    season: "Toute l'année",
    tags: ["Médina", "Riads", "Artisanat"],
    highlights: [
      { label: "Jour 1", title: "Le riad des amandiers", text: "Accueil dans une maison de famille, dîner végétal et premier thé à la menthe." },
      { label: "Jour 2", title: "Les mains qui font", text: "Matinée dans les ateliers de zellige et de cuir, déjeuner chez l'habitant." },
      { label: "Jour 3", title: "L'insolence du soir", text: "Jemaa el-Fna vue d'une terrasse privée, puis route vers la Palmeraie." },
    ],
    featured: true,
  },
  {
    id: "cappadoce",
    name: "Cappadoce",
    country: "Turquie",
    place: "Vallée de Göreme",
    categories: ["Ailleurs"],
    persona: "Pour celles et ceux qui lèvent les yeux",
    tagline: "Prendre de la hauteur, doucement.",
    description:
      "Des cheminées de fées sculptées par le vent, une nuit en chambre troglodyte et un vol en montgolfière au premier rayon. Un décor qui semble avoir été dessiné, et pourtant il est bien là.",
    image: px(6173322, "pexels-photo-6173322", 900, 1150),
    coordinates: "38.64° N · 34.82° E",
    duration: "5 jours · 4 nuits",
    days: 5,
    price: 1290,
    season: "Avril — Juin",
    tags: ["Montgolfière", "Vallées", "Aube"],
    highlights: [
      { label: "Jour 1", title: "La pierre comme maison", text: "Installation dans une chambre taillée dans la roche, dîner aux bougies." },
      { label: "Jour 2", title: "Tout la-haut", text: "Vol au lever du soleil, puis atelier de céramique dans la vieille ville." },
      { label: "Jour 3", title: "Les vallées rouges", text: "Randonnée douce dans les canyons, pique-nique et coucher de soleil au belvédère." },
    ],
    featured: true,
  },
  {
    id: "essaouira",
    name: "Essaouira",
    country: "Maroc",
    place: "Côte atlantique",
    categories: ["Océan", "Culture"],
    persona: "Pour les amoureux du vent",
    tagline: "Le vent, le sel et les mouettes.",
    description:
      "Les remparts battus par l'Atlantique, un port de bois bleu, des galeries d'art et de longues plages pour marcher sans but. Trois jours d'embruns, de poisson grillé et de lumière blanche.",
    image: px(31070248, "pexels-photo-31070248", 900, 1150),
    coordinates: "31.51° N · 9.77° O",
    duration: "3 jours · 2 nuits",
    days: 3,
    price: 690,
    season: "Mars — Octobre",
    tags: ["Océan", "Médina", "Slow"],
    highlights: [
      { label: "Jour 1", title: "Le bleu des barques", text: "Balade au port avec un pêcheur, grillade face aux mouettes et sieste en terrasse." },
      { label: "Jour 2", title: "Se perdre dans les ruelles", text: "Atelier de marqueterie de thuya, galeries cachées et hammam traditionnel." },
      { label: "Jour 3", title: "L'Atlantique pour soi", text: "Levé de soleil sur la plage, cours d'initiation au surf ou cheval au bord de l'eau." },
    ],
  },
  {
    id: "ait-ben-haddou",
    name: "Aït-Ben-Haddou",
    country: "Maroc",
    place: "Vallée de l'Ourika",
    categories: ["Culture", "Désert"],
    persona: "Pour les collectionneurs de lumière",
    tagline: "L'ocre sculpté par le temps.",
    description:
      "Un ksar fortifié debout depuis le XIe siècle, des ruelles de terre rouge et la palmeraie en contrebas. On installe sa table face au monument et on écoute les histoires du village.",
    image: px(14145449, "pexels-photo-14145449", 900, 1150),
    coordinates: "31.04° N · 7.13° O",
    duration: "4 jours · 3 nuits",
    days: 4,
    price: 1120,
    season: "Oct. — Avril",
    tags: ["Kasbah", "Palmeraie", "Art de vivre"],
    highlights: [
      { label: "Jour 1", title: "Ouarzazate, en douce", text: "Arrivée par la route des films, dîner dans une maison de terre et vue dégagée." },
      { label: "Jour 2", title: "Habiter le ksar", text: "Montée au sommet au petit matin avec un habitant, puis déjeuner dans une famille du village." },
      { label: "Jour 3", title: "L'atelier des couleurs", text: "Pigments, poterie et thé dans la palmeraie, avant le coucher du soleil sur les remparts." },
    ],
  },
  {
    id: "agafay",
    name: "Désert d'Agafay",
    country: "Maroc",
    place: "À 40 min de Marrakech",
    categories: ["Désert"],
    persona: "Pour les échappées belles",
    tagline: "Une échappée minérale, tout près du ciel.",
    description:
      "Un désert de pierres et de lumière, à deux pas de la ville. Une nuit sous tente, une table au feu de bois et un lever de soleil sur les collines — la version courte du grand ailleurs.",
    image: px(9349466, "pexels-photo-9349466", 900, 1150),
    coordinates: "31.38° N · 8.15° O",
    duration: "2 jours · 1 nuit",
    days: 2,
    price: 420,
    season: "Sept. — Mai",
    tags: ["Week-end", "Bivouac", "Feu de bois"],
    highlights: [
      { label: "Jour 1", title: "Piqûre de silence", text: "Départ de Marrakech, installation au camp, dîner sous les toiles et ciel étoilé." },
      { label: "Jour 2", title: "Un matin pour soi", text: "Café brûlant sur les roches, mousseux (ou pas), retour en fin de matinée." },
      { label: "Détail", title: "Le luxe, sans esbroufe", text: "Lits confortables, douches chaudes, aucun voisin : juste la lumière minérale." },
    ],
  },
];

export const getDestination = (id: string) =>
  destinations.find((destination) => destination.id === id);

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("fr-FR").format(price);
