/**
 * The room textures for looking around (8.0): asks the provider for each
 * kind of room's recording, as a loop, in several takes to choose from by ear.
 *
 * Usage: node tools/make-ambience.mjs [options]   (npm run ambience:make)
 *
 *   --dry-run          what would be asked for and what it costs, no calls
 *   --only=<id>[,..]   only these textures (office, canteen, kitchen,
 *                      workshop, roof)
 *   --takes=<n>        takes per texture (default 2); a take already made
 *                      for the same description is not bought again
 *   --model=<id>       eleven_text_to_sound_v3 unless given
 *
 * The key comes from the environment variable ELEVENLABS_API_KEY and is never
 * written to a file, a log line or an error message. The operator starts the
 * real run; a dry run needs no key.
 *
 * The takes land in ambience/takes/ (gitignored, like the music's auditions)
 * with a ledger beside them: description, model and length per take, so a
 * changed description buys new takes and nothing else does. Listen to them,
 * then `npm run ambience:master -- --pick=office:1,canteen:2,...` levels the
 * chosen ones and puts them into the game (tools/master-ambience.mjs).
 *
 * WHY OPUS AND NOT MP3. An MP3 begins and ends with the encoder's silence,
 * and a loop played from it clicks at the seam. Ogg Opus says how much to
 * skip, so the take decodes to exactly the loop it is.
 *
 * WHICH ROOMS. Only what synthesis does badly: voices, cutlery, keyboards,
 * birds. The air, the hum, the fans, wind, rain and the town are made in the
 * game (src/engine/ambience_voices.js) and cost nothing. Which room carries
 * which texture is the stage's (stage/src/render/ears.js ROOM_SOUND); the
 * ids here are held against its TEXTURES by the stage's ears bench.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const TAKES_DIR = `${ROOT}ambience/takes/`;
const LEDGER = `${TAKES_DIR}ledger.json`;
const ENDPOINT = 'https://api.elevenlabs.io/v1/sound-generation';
const FORMAT = 'opus_48000_128';
/** What a second costs when the length is given (the provider's sound
 *  effects page, 18.12.2026). */
export const CREDITS_PER_SECOND = 40;
const MODEL = 'eleven_text_to_sound_v3';

// Every texture ends on the same request: a steady bed that loops, without
// music and without words anybody could make out - the scene's text is the
// narrator's, and a sentence in the room would talk over it. And no telephone:
// a ring is the game's signal (a call coming in, the open-plan phone poked),
// and a 20-second loop would ring every 20 seconds beside Müller's desk.
const STEADY = 'Steady, seamless background loop, no music, no clear words.';
/** The textures, by the stage's ids: what is asked for and for how long. */
export const AMBIENCE_TAKES = {
    office: { seconds: 20, text: `Open-plan office room tone: quiet keyboard typing from several desks, a mouse click now and then, soft indistinct murmur of colleagues further off, an office chair creaking, papers shuffled now and then. ${STEADY}` },
    canteen: { seconds: 20, text: `Company canteen at lunchtime: indistinct chatter of many people, cutlery on plates, trays set down, a chair scraping, dishes clinking behind a serving counter. ${STEADY}` },
    kitchen: { seconds: 20, text: `Small office kitchen: a fridge humming, a coffee machine gurgling and hissing now and then, a spoon stirring in a mug, a cupboard door closing softly. ${STEADY}` },
    workshop: { seconds: 20, text: `Caretaker's workshop in a basement: tools set down on a metal workbench now and then, a drawer of screws rattling, a short cordless drill far off, the low hum of a fluorescent lamp. ${STEADY}` },
    roof: { seconds: 20, text: `Flat rooftop of an office building in a city: pigeons cooing and fluttering now and then, rooftop ventilation fans whirring, distant traffic below, a light breeze. ${STEADY}` },
};

const sha = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);
const arg = (name) => process.argv.find(a => a.startsWith(`--${name}=`))?.split('=')[1];

function plan({ only, takes, model }) {
    const ledger = existsSync(LEDGER) ? JSON.parse(readFileSync(LEDGER, 'utf-8')) : {};
    const todo = [];
    for (const [id, t] of Object.entries(AMBIENCE_TAKES)) {
        if (only && !only.includes(id)) continue;
        for (let n = 1; n <= takes; n++) {
            const name = `${id}.${n}.opus`, want = { text: sha(t.text), model, seconds: t.seconds };
            const had = ledger[name];
            const done = had && existsSync(TAKES_DIR + name) && had.text === want.text && had.model === model && had.seconds === t.seconds;
            if (!done) todo.push({ id, n, name, ...t, want });
        }
    }
    return { ledger, todo };
}

async function main() {
    const dry = process.argv.includes('--dry-run');
    const only = arg('only')?.split(',');
    const takes = Number(arg('takes') ?? 2);
    const model = arg('model') ?? MODEL;
    if (only?.some(id => !AMBIENCE_TAKES[id])) { console.error(`No such texture: ${only.filter(id => !AMBIENCE_TAKES[id]).join(', ')}`); process.exit(1); }
    if (!(takes >= 1 && takes <= 5)) { console.error('--takes is 1 to 5'); process.exit(1); }

    const { ledger, todo } = plan({ only, takes, model });
    const seconds = todo.reduce((s, t) => s + t.seconds, 0);
    for (const t of todo) console.log(`${t.name.padEnd(16)} ${String(t.seconds).padStart(3)} s  ${t.seconds * CREDITS_PER_SECOND} credits`);
    console.log(`\n${todo.length} take(s), ${seconds} s, ${seconds * CREDITS_PER_SECOND} credits at ${CREDITS_PER_SECOND} per second (${model}).`);
    if (dry || !todo.length) return;

    const key = process.env.ELEVENLABS_API_KEY;
    if (!key) { console.error('ELEVENLABS_API_KEY is not set. The operator starts the real run.'); process.exit(1); }
    mkdirSync(TAKES_DIR, { recursive: true });
    for (const t of todo) {
        const res = await fetch(`${ENDPOINT}?output_format=${FORMAT}`, {
            method: 'POST',
            headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: t.text, duration_seconds: t.seconds, loop: true, prompt_influence: 0.5, model_id: model }),
        });
        if (!res.ok) {
            // the body is the provider's reason; the key is in no part of it
            console.error(`${t.name}: ${res.status} ${(await res.text()).slice(0, 400)}`);
            process.exit(1);
        }
        const bytes = Buffer.from(await res.arrayBuffer());
        writeFileSync(`${TAKES_DIR}${t.name}.part`, bytes);
        renameSync(`${TAKES_DIR}${t.name}.part`, TAKES_DIR + t.name);
        ledger[t.name] = { ...t.want, bytes: bytes.length, at: new Date().toISOString() };
        writeFileSync(LEDGER, JSON.stringify(ledger, null, 1) + '\n');
        console.log(`${t.name} written (${bytes.length} bytes)`);
    }
    console.log(`\nListen in ${TAKES_DIR}, then: npm run ambience:master -- --pick=<id>:<take>,...`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
