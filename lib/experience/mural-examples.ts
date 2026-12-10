import type {Lang} from './content';

// Replace a null artwork with a web-sized image and translated alt text to
// activate its explorer. Keep large TIFF masters out of the browser.
export type MuralOrigin = {x: number; y: number; boxWidth: number; boxHeight: number; width: number; height: number};

export type MuralExample = {
  id: string;
  title: Record<Lang, string>;
  artwork: {src: string; preview?: string; origin?: MuralOrigin; alt: Record<Lang, string>} | null;
};
export const muralExamples: MuralExample[] = [
  {id: 'illustration', title: {fr: 'Illustration naïve', en: 'Naïve illustration'}, artwork: {
    src: '/media/fresques/mural.webp',
    origin: {x: 498, y: 451, boxWidth: 203, boxHeight: 203, width: 1265, height: 1010},
    alt: {fr: 'Fresque illustrée : une ville, ses jardins, ses personnages et son ciel.', en: 'Illustrated mural: a city, its gardens, people and sky.'},
  }},
  {id: 'isometric', title: {fr: 'Illustration isométrique', en: 'Isometric illustration'}, artwork: {
    src: '/media/fresques/isometric-mural.webp',
    preview: '/media/fresques/isometric-preview.webp',
    // Source image matched inside the 7172 × 3709 original export.
    origin: {x: 2485, y: 1842, boxWidth: 1849, boxHeight: 908, width: 7172, height: 3709},
    alt: {fr: 'Fresque isométrique : une île, ses bâtiments, ses plages et un océan peuplé de bateaux et d’orques.', en: 'Isometric mural: an island with buildings and beaches, surrounded by boats and orcas.'},
  }},
  {id: 'medieval', title: {fr: 'Univers médiéval', en: 'Medieval world'}, artwork: {
    src: '/media/fresques/medieval-mural.webp',
    preview: '/media/fresques/medieval-preview.webp',
    // Source image located inside the 5798 × 3812 original export.
    origin: {x: 1258, y: 1256, boxWidth: 1424, boxHeight: 848, width: 5798, height: 3812},
    alt: {fr: 'Fresque médiévale : une tour de garde, un pont et une rivière traversent une forêt peuplée de chevaliers et d’animaux.', en: 'Medieval mural: a watchtower, a bridge and a river in a forest populated by knights and animals.'},
  }},
];
