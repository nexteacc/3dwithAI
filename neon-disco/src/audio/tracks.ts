export interface DiscoTrack {
  id: string;
  title: string;
  bpm: number;
  url: string;
  accent: string;
}

export const AI_DISCO_TRACKS: DiscoTrack[] = [
  {
    id: '70s-funk',
    title: '70s Funk',
    bpm: 122,
    url: './tracks/70s-funk.mp3',
    accent: '#ff5eb8',
  },
  {
    id: 'french-house',
    title: 'French House',
    bpm: 124,
    url: './tracks/french-house.mp3',
    accent: '#5e8dff',
  },
  {
    id: 'city-pop',
    title: '80s City Pop',
    bpm: 118,
    url: './tracks/city-pop.mp3',
    accent: '#ff9b54',
  },
  {
    id: '85-tokyo-neon',
    title: '85 Tokyo Neon',
    bpm: 121,
    url: './tracks/85-tokyo-neon.mp3',
    accent: '#3be8ff',
  },
  {
    id: 'italo-disco',
    title: 'Italo Disco',
    bpm: 126,
    url: './tracks/italo-disco.mp3',
    accent: '#a970ff',
  },
];
