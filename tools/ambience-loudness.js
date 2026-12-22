// How loud the room sound's beds and passers are (src/engine/ambience_voices.js),
// measured in the browser: there is no Web Audio in Node. Each is rendered
// offline at level 1 and an effects volume of 1, K-weighted as BS.1770 has it
// (the shelf and the high-pass), and its loudness taken over the seconds after
// the first, ungated - the beds are steady.
//
// With `npm run dev` running, in the page's console:
//   const m = await import('/tools/ambience-loudness.js'); console.table(await m.measureAmbience());
// The trims that bring every bed to BED_LUFS are `trim`; BED_TRIM takes them.
import { AMBIENCE_BEDS, BED_LUFS, BED_TRIM, CAR_VOICE, buildBed, buildCar } from '../src/engine/ambience_voices.js';

const RATE = 48000, SECONDS = 8, SKIP = 1;

async function kWeighted(buffer) {
    const ctx = new OfflineAudioContext(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const shelf = ctx.createBiquadFilter();
    shelf.type = 'highshelf'; shelf.frequency.value = 1681.97; shelf.gain.value = 4;
    const high = ctx.createBiquadFilter();
    high.type = 'highpass'; high.frequency.value = 38.13; high.Q.value = 0.5003;
    src.connect(shelf); shelf.connect(high); high.connect(ctx.destination);
    src.start();
    return ctx.startRendering();
}

/** Loudness in LUFS of a rendered buffer, ungated, after SKIP seconds. */
export async function lufs(buffer) {
    const k = await kWeighted(buffer), from = Math.floor(SKIP * k.sampleRate);
    let sum = 0;
    for (let ch = 0; ch < k.numberOfChannels; ch++) {
        const d = k.getChannelData(ch);
        let ms = 0;
        for (let i = from; i < d.length; i++) ms += d[i] * d[i];
        sum += ms / (d.length - from);
    }
    return -0.691 + 10 * Math.log10(sum);
}

async function render(build) {
    const ctx = new OfflineAudioContext(2, RATE * SECONDS, RATE);
    build(ctx);
    return ctx.startRendering();
}

/** Every bed and every kind of passer: its loudness now, and the trim to BED_LUFS. */
export async function measureAmbience() {
    const rows = [];
    for (const id of AMBIENCE_BEDS) {
        const buffer = await render(ctx => { buildBed(ctx, id, ctx.destination).level.gain.value = 1; });
        const now = await lufs(buffer);
        rows.push({ id, lufs: +now.toFixed(1), trim: +((BED_TRIM[id] ?? 1) * 10 ** ((BED_LUFS - now) / 20)).toFixed(3) });
    }
    for (const kind of Object.keys(CAR_VOICE)) {
        const buffer = await render(ctx => { const car = buildCar(ctx, ctx.destination); car.level.gain.value = 1; car.band.frequency.value = CAR_VOICE[kind]; });
        rows.push({ id: `car:${kind}`, lufs: +(await lufs(buffer)).toFixed(1) });
    }
    return rows;
}
