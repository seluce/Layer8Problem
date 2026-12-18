// The bought room textures (8.0): written by tools/master-ambience.mjs, never
// by hand. A texture the stage asks for (stage/src/render/ears.js TEXTURES)
// and that is missing here is not heard - the room plays its beds alone.
// Each file is levelled to TEXTURE_LUFS and named by the checksum of its
// bytes, like the music (music_files.js).
export const AMBIENCE_DIR = 'audio/ambience';
export const TEXTURE_LUFS = -34;
export const AMBIENCE_FILES = {
    canteen: { file: 'canteen.35dedfba.opus', take: 1, lufs: -34 },
};
