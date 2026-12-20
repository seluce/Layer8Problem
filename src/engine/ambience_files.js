// The bought room textures (8.0): written by tools/master-ambience.mjs, never
// by hand. A texture the stage asks for (stage/src/render/ears.js TEXTURES)
// and that is missing here is not heard - the room plays its beds alone.
// Each file is levelled to TEXTURE_LUFS and named by the checksum of its
// bytes, like the music (music_files.js).
export const AMBIENCE_DIR = 'audio/ambience';
export const TEXTURE_LUFS = -34;
export const AMBIENCE_FILES = {
    canteen: { file: 'canteen.35dedfba.opus', take: 1, lufs: -34 },
    kitchen: { file: 'kitchen.52b0a0d6.opus', take: 2, lufs: -34 },
    office: { file: 'office.3d4c1662.opus', take: 2, lufs: -34.1 },
    roof: { file: 'roof.404a6895.opus', take: 2, lufs: -34 },
    workshop: { file: 'workshop.66c3aab0.opus', take: 2, lufs: -34.1 },
};
