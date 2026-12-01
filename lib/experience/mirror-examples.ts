import type {Lang} from './content';

type Translated = Record<Lang, string>;
export type MirrorExample = {
  id: string;
  title: Translated;
  description: Translated;
  media: {type: 'image' | 'video'; src: string; poster?: string; alt: Translated} | null;
};

// Set media to activate an example. For video, provide a web-ready MP4 and poster.
// User-provided examples, kept in their original order and framing.
export const mirrorExamples: MirrorExample[] = [
  {id: 'scene', title: {fr: 'Toute l’image', en: 'The whole image'}, description: {
    fr: 'Le style choisi s’applique à toute l’image, personnages et décor compris.',
    en: 'The chosen style applies to the whole image, including the people and surroundings.',
  }, media: {type: 'video', src: '/media/magic-mirror/example-1.mp4', poster: '/media/magic-mirror/example-1.jpg', alt: {fr: 'La scène et le participant transformés en dessin animé.', en: 'The scene and participant transformed into a cartoon.'}}},
  {id: 'character', title: {fr: 'Les personnages principaux', en: 'The main characters'}, description: {
    fr: 'La transformation cible uniquement les personnages principaux, en conservant le décor.',
    en: 'The transformation targets only the main characters, preserving the surroundings.',
  }, media: {type: 'video', src: '/media/magic-mirror/example-2.mp4', poster: '/media/magic-mirror/example-2.jpg', alt: {fr: 'Le participant transformé en poupée textile, dans le décor original.', en: 'The participant transformed into a textile doll, in the original surroundings.'}}},
  {id: 'outfit', title: {fr: 'Les costumes', en: 'The costumes'}, description: {
    fr: 'La transformation cible uniquement les costumes, en conservant les personnages et le décor.',
    en: 'The transformation targets only the costumes, preserving the characters and surroundings.',
  }, media: {type: 'video', src: '/media/magic-mirror/example-3-outfit.mp4', poster: '/media/magic-mirror/example-3-outfit.jpg', alt: {fr: 'Le participant vêtu d’un smoking dans le décor original.', en: 'The participant wearing a tuxedo in the original surroundings.'}}},
];
