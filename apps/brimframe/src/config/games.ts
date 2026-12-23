import type { ImageMetadata } from 'astro';
import riffchargedArtwork from '../assets/games/riff-racers/grid-fights-back-frostfire-attack.webp';
import riffchargedLogo from '../assets/games/riff-racers/logo.png';

export interface Game {
  id: string;
  title: string;
  description: string;
  genre: string;
  status: string | null;
  gameSiteUrl: string | null;
  logo: ImageMetadata | null;
  artwork: ImageMetadata | null;
  artworkAlt: string;
}

export const games: readonly Game[] = [
  {
    // Internal id from before the rename; the devlog schema and the page anchor use it.
    id: 'riff-racers',
    title: 'Riffcharged Racing',
    description:
      'Riffcharged Racing is the arcade racer I’m working on. I’m building tracks with shortcuts and jumps, and tuning how the karts handle.',
    genre: 'Arcade Racing',
    status: 'In Development',
    gameSiteUrl: 'https://riffcharged-racing.brimframe.de/',
    logo: riffchargedLogo,
    artwork: riffchargedArtwork,
    artworkAlt:
      'A pack of karts racing past ice and snow on the Frostfire Run track.',
  },
];
