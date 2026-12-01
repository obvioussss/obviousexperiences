import type {Lang} from './content';

// Replace a null artwork with a web-sized image and translated alt text to
// activate its explorer. Keep large TIFF masters out of the browser.
export type MuralExample = {
  id: string;
  title: Record<Lang, string>;
  artwork: {src: string; origin?: {x: number; y: number; size: number; width: number; height: number}; alt: Record<Lang, string>} | null;
};
export const muralExamples: MuralExample[] = [
  {id: 'illustration', title: {fr: 'Illustration naïve', en: 'Naïve illustration'}, artwork: {
    src: '/media/fresques/mural.webp',
    origin: {x: 498, y: 451, size: 203, width: 1265, height: 1010},
    alt: {fr: 'Fresque illustrée : une ville, ses jardins, ses personnages et son ciel.', en: 'Illustrated mural: a city, its gardens, people and sky.'},
  }},
  {id: 'style-02', title: {fr: 'Univers 02', en: 'World 02'}, artwork: null},
  {id: 'style-03', title: {fr: 'Univers 03', en: 'World 03'}, artwork: null},
];
