export type StoreShot = {
  src: string;
  width: number;
  height: number;
};

export const STORE_SHOTS = {
  song: { src: "/store/song.webp", width: 900, height: 1021 },
  score: { src: "/store/score.webp", width: 900, height: 1067 },
  home: { src: "/store/home.webp", width: 900, height: 1065 },
  sequencer: { src: "/store/sequencer.webp", width: 900, height: 1065 },
  tuner: { src: "/store/tuner.webp", width: 900, height: 1182 },
  metronome: { src: "/store/metronome.webp", width: 900, height: 1054 },
  fifths: { src: "/store/fifths.webp", width: 900, height: 1182 },
  dictionary: { src: "/store/dictionary.webp", width: 900, height: 1066 },
  scales: { src: "/store/scales.webp", width: 900, height: 1065 },
  loops: { src: "/store/loops.webp", width: 900, height: 1044 },
} satisfies Record<string, StoreShot>;
