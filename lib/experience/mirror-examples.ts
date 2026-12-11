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
  {id: 'scene', title: {fr: 'Un reflet, un autre univers', en: 'One reflection, another world'}, description: {
    fr: 'Un exemple d’univers animé pour illustrer la transformation du reflet. La direction artistique se construit avec vous pour votre événement.',
    en: 'An animated-world example illustrating a transformed reflection. We develop the artistic direction with you for your event.',
  }, media: {type: 'video', src: '/media/magic-mirror/example-1.mp4', poster: '/media/magic-mirror/example-1.jpg', alt: {fr: 'La scène et le participant transformés en dessin animé.', en: 'The scene and participant transformed into a cartoon.'}}},
];
