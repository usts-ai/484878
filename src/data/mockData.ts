export interface Department {
  id: string;
  name: string;
  code: string;
  region: string;
  villages: number;
  image: string;
  description: string;
  mapX: number;
  mapY: number;
}

export interface Village {
  id: string;
  name: string;
  department: string;
  image: string;
  tag: string;
  rating: number;
}

export interface Experience {
  id: string;
  title: string;
  category: string;
  image: string;
  duration: string;
  price: string;
}

export const departments: Department[] = [
  {
    id: 'provence',
    name: 'Provence-Alpes-Côte d\'Azur',
    code: '13',
    region: 'Sud-Est',
    villages: 42,
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80',
    description: 'Lavandes, calanques et villages perchés baignés de lumière méditerranéenne.',
    mapX: 72,
    mapY: 78,
  },
  {
    id: 'alsace',
    name: 'Alsace',
    code: '68',
    region: 'Grand Est',
    villages: 28,
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80',
    description: 'Maisons à colombages, vignobles et traditions alsaciennes authentiques.',
    mapX: 78,
    mapY: 28,
  },
  {
    id: 'bretagne',
    name: 'Bretagne',
    code: '29',
    region: 'Ouest',
    villages: 35,
    image: 'https://images.unsplash.com/photo-1533196613982-0fe3d1c5d1c4?w=800&q=80',
    description: 'Côtes sauvages, menhirs et ports de pêche aux charmes intemporels.',
    mapX: 18,
    mapY: 32,
  },
  {
    id: 'loire',
    name: 'Loire',
    code: '37',
    region: 'Centre',
    villages: 31,
    image: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c4?w=800&q=80',
    description: 'Châteaux de la Loire, vignobles et villages de tuffeau.',
    mapX: 42,
    mapY: 48,
  },
  {
    id: 'dordogne',
    name: 'Dordogne',
    code: '24',
    region: 'Nouvelle-Aquitaine',
    villages: 38,
    image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80',
    description: 'Bastides médiévales, grottes préhistoriques et gastronomie du Périgord.',
    mapX: 38,
    mapY: 62,
  },
  {
    id: 'normandie',
    name: 'Normandie',
    code: '14',
    region: 'Nord-Ouest',
    villages: 26,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    description: 'Falaises d\'Étretat, plages du Débarquement et campagne verdoyante.',
    mapX: 32,
    mapY: 22,
  },
];

export const villages: Village[] = [
  {
    id: 'gordes',
    name: 'Gordes',
    department: 'Vaucluse',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    tag: 'Plus beau village',
    rating: 4.9,
  },
  {
    id: 'riquewihr',
    name: 'Riquewihr',
    department: 'Haut-Rhin',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
    tag: 'Vignoble',
    rating: 4.8,
  },
  {
    id: 'locronan',
    name: 'Locronan',
    department: 'Finistère',
    image: 'https://images.unsplash.com/photo-1467269206334-02f726ec8f8d?w=600&q=80',
    tag: 'Patrimoine',
    rating: 4.7,
  },
  {
    id: 'saint-emilion',
    name: 'Saint-Émilion',
    department: 'Gironde',
    image: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=600&q=80',
    tag: 'UNESCO',
    rating: 4.9,
  },
];

export const experiences: Experience[] = [
  {
    id: 'balade-lavande',
    title: 'Balade dans les champs de lavande',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600&q=80',
    duration: '3h',
    price: '45 €',
  },
  {
    id: 'degustation-vin',
    title: 'Dégustation de vins en cave voûtée',
    category: 'Gastronomie',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80',
    duration: '2h',
    price: '35 €',
  },
  {
    id: 'marche-nocturne',
    title: 'Marché nocturne en village médiéval',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    duration: '4h',
    price: 'Gratuit',
  },
  {
    id: 'kayak-calanques',
    title: 'Kayak dans les calanques',
    category: 'Aventure',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    duration: '5h',
    price: '65 €',
  },
];

export const stats = [
  { label: 'Départements', value: 101 },
  { label: 'Villages référencés', value: 2400 },
  { label: 'Expériences uniques', value: 850 },
  { label: 'Visiteurs par an', value: 3.2 },
];
