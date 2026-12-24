export type StoreShot = {
    src: string;
    width: number;
    height: number;
};

export const STORE_SHOTS = {
    song: { src: "/store/song.webp", width: 900, height: 1041 },
    score: { src: "/store/score.webp", width: 900, height: 1041 },
    home: { src: "/store/home.webp", width: 900, height: 1041 },
    sequencer: { src: "/store/sequencer.webp", width: 900, height: 1041 },
    tuner: { src: "/store/tuner.webp", width: 900, height: 1041 },
    metronome: { src: "/store/metronome.webp", width: 900, height: 1041 },
    fifths: { src: "/store/fifths.webp", width: 900, height: 1041 },
    dictionary: { src: "/store/dictionary.webp", width: 900, height: 1041 },
    scales: { src: "/store/scales.webp", width: 900, height: 1041 },
    loops: { src: "/store/loops.webp", width: 900, height: 1041 },
    strumming: { src: "/store/strumming.webp", width: 900, height: 1041 },
} satisfies Record<string, StoreShot>;
