export type Screen = {
    src: string;
    width: number;
    height: number;
};

const tablet = (name: string): Screen => ({
    src: `/screens/${name}.webp`,
    width: 1032,
    height: 1376,
});
const phone = (name: string): Screen => ({
    src: `/screens/${name}.webp`,
    width: 660,
    height: 1434,
});

export const SCREENS = {
    score: { src: "/device-score.webp", width: 1032, height: 1376 },
    song: { src: "/device-song.webp", width: 1032, height: 1376 },
    home: { src: "/device-home.webp", width: 660, height: 1434 },
    interfaceTablet: tablet("interface-tablet"),
    interfacePhone: phone("interface-phone"),
    searchTablet: tablet("search-tablet"),
    searchPhone: phone("search-phone"),
    playlistsTablet: tablet("playlists-tablet"),
    playlistsPhone: phone("playlists-phone"),
    backupsPhone: phone("backups-phone"),
    settingsPhone: phone("settings-phone"),
    songPhone: phone("song-phone"),
    homeLightPhone: phone("home-light-phone"),
    dictionaryTablet: tablet("dictionary-tablet"),
    homeTablet: tablet("home-tablet"),
    rhythmTablet: tablet("rhythm-tablet"),
    backupsLightPhone: phone("backups-light-phone"),
    scorePhone: phone("score-phone"),
    chordsPhone: phone("chords-phone"),
    searchResultsTablet: tablet("search-results-tablet"),
    searchResultsPhone: phone("search-results-phone"),
    playlistsDarkTablet: tablet("playlists-dark-tablet"),
    localFilesPhone: phone("local-files-phone"),
} satisfies Record<string, Screen>;
