// The house's room sound, made here (8.0): the beds a room is mixed from and
// the passers behind the car park. No files - filtered noise and a few
// oscillators, like the rest of the game's own sounds (engine_audio.js). Each
// builder takes a context and the node it plays into and hands back the gain
// that sets its level, so the same graph plays in the game and renders in an
// OfflineAudioContext, where tools/bench measure what it is worth.
//
// WHAT IS HEARD WHERE is the stage's (stage/src/render/ears.js), by these ids.
// The week suite holds AMBIENCE_BEDS against the stage's BEDS.

/** The beds, in the stage's order. */
export const AMBIENCE_BEDS = ['air', 'hum', 'servers', 'fridge', 'buzz', 'wind', 'traffic', 'rain'];

// Seven seconds of stereo noise, each channel its own: a bed built on it is
// wide without a panner, and its loop is too long to be heard as one.
const NOISE_SECONDS = 7;
const noises = new WeakMap();
function noiseBuffers(ctx) {
    let n = noises.get(ctx);
    if (n) return n;
    const len = Math.floor(ctx.sampleRate * NOISE_SECONDS);
    const white = ctx.createBuffer(2, len, ctx.sampleRate), pink = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
        const w = white.getChannelData(ch), p = pink.getChannelData(ch);
        // pink by Paul Kellet's filter: the air of a room, wind, the town
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < len; i++) {
            const x = Math.random() * 2 - 1;
            w[i] = x;
            b0 = 0.99886 * b0 + x * 0.0555179; b1 = 0.99332 * b1 + x * 0.0750759; b2 = 0.96900 * b2 + x * 0.1538520;
            b3 = 0.86650 * b3 + x * 0.3104856; b4 = 0.55000 * b4 + x * 0.5329522; b5 = -0.7616 * b5 - x * 0.0168980;
            p[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362) * 0.11;
            b6 = x * 0.115926;
        }
    }
    n = { white, pink };
    noises.set(ctx, n);
    return n;
}

const source = (ctx, kind) => {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuffers(ctx)[kind];
    s.loop = true;
    return s;
};
const filter = (ctx, type, frequency, Q = 0.7071) => {
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = frequency; f.Q.value = Q;
    return f;
};
const gainOf = (ctx, value) => { const g = ctx.createGain(); g.gain.value = value; return g; };
const tone = (ctx, type, frequency) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = frequency; return o; };
/** a → b → c ..., returning the last. */
const chain = (...nodes) => { for (let i = 1; i < nodes.length; i++) nodes[i - 1].connect(nodes[i]); return nodes[nodes.length - 1]; };

/**
 * The beds. Each gets the context and the gain it ends in, connects into it
 * and returns what it started. Mains hum is 50 Hz here, so the lamps and the
 * transformers sing at 100 and its overtones.
 */
const BED_GRAPHS = {
    // the ventilation of an office, soft and low
    air: (ctx, out) => {
        const s = source(ctx, 'pink');
        chain(s, filter(ctx, 'highpass', 60), filter(ctx, 'lowpass', 900), out);
        return [s];
    },
    // the building's electricity, more felt than heard
    hum: (ctx, out) => {
        const parts = [[100, 1], [200, 0.35], [300, 0.15]].map(([f, g]) => { const o = tone(ctx, 'sine', f); chain(o, gainOf(ctx, g), out); return o; });
        return parts;
    },
    // rack fans: a broad hiss over a low roar, and the whine of one of them
    servers: (ctx, out) => {
        const hiss = source(ctx, 'white'), roar = source(ctx, 'pink'), whine = tone(ctx, 'sine', 2960);
        chain(hiss, filter(ctx, 'bandpass', 1400, 0.7), gainOf(ctx, 1), out);
        chain(roar, filter(ctx, 'lowpass', 400), gainOf(ctx, 0.8), out);
        chain(whine, gainOf(ctx, 0.012), out);
        return [hiss, roar, whine];
    },
    // a compressor at work in the corner
    fridge: (ctx, out) => {
        const low = tone(ctx, 'triangle', 50), mid = tone(ctx, 'sine', 100);
        chain(low, filter(ctx, 'lowpass', 180), gainOf(ctx, 1), out);
        chain(mid, gainOf(ctx, 0.4), out);
        return [low, mid];
    },
    // the basement's tube: a sawtooth's buzz through a narrow band
    buzz: (ctx, out) => {
        const saw = tone(ctx, 'sawtooth', 100), body = tone(ctx, 'sine', 100);
        chain(saw, filter(ctx, 'bandpass', 1200, 2), gainOf(ctx, 1), out);
        chain(body, gainOf(ctx, 0.5), out);
        return [saw, body];
    },
    // gusts: a band of noise that wanders, and swells and drops
    wind: (ctx, out) => {
        const s = source(ctx, 'pink'), band = filter(ctx, 'bandpass', 500, 0.6), swell = gainOf(ctx, 0.65);
        const sweep = tone(ctx, 'sine', 0.07), sweepDepth = gainOf(ctx, 250);
        const gust = tone(ctx, 'sine', 0.13), gustDepth = gainOf(ctx, 0.35);
        chain(sweep, sweepDepth, band.frequency);
        chain(gust, gustDepth, swell.gain);
        chain(s, band, swell, out);
        return [s, sweep, gust];
    },
    // the town at a distance: a low rumble
    traffic: (ctx, out) => {
        const s = source(ctx, 'pink');
        chain(s, filter(ctx, 'highpass', 30), filter(ctx, 'lowpass', 220), out);
        return [s];
    },
    // rain: a bright hiss over a little body
    rain: (ctx, out) => {
        const hiss = source(ctx, 'white'), body = source(ctx, 'pink');
        chain(hiss, filter(ctx, 'highpass', 2000), filter(ctx, 'lowpass', 9000), gainOf(ctx, 1), out);
        chain(body, filter(ctx, 'bandpass', 600, 0.8), gainOf(ctx, 0.3), out);
        return [hiss, body];
    }
};

/**
 * The trim that brings every bed at level 1 to BED_LUFS, so that a room's mix
 * is its levels and not the accident of a filter: measured in the browser,
 * K-weighted (tools/ambience-loudness.js), 18.12.2026. Untrimmed they ran
 * from -21.8 (the wind) to +0.5 LUFS (the hum, a sine at full scale).
 *
 * BED_LUFS is the room sound at an effects volume of 1: at the default of 0.5
 * a quiet office (air 0.5, hum 0.25) comes to about -45 LUFS and the server
 * room to about -40, under the band at its default (-38.4) and well under
 * the narrator (-23.6). Low hum measures louder than the ear hears it at
 * that level, which is right for a sound that is felt more than heard.
 */
export const BED_TRIM = { air: 0.11, hum: 0.019, servers: 0.055, fridge: 0.019, buzz: 0.039, wind: 0.245, traffic: 0.124, rain: 0.022 };
export const BED_LUFS = -34;

/** Builds bed `id` into `out`; returns its level gain and what was started. */
export function buildBed(ctx, id, out) {
    const level = gainOf(ctx, 0), trim = gainOf(ctx, BED_TRIM[id] ?? 1);
    chain(level, trim, out);
    const started = BED_GRAPHS[id](ctx, level);
    for (const s of started) s.start();
    return { level, started };
}

/** How a passer sounds: the band its tyres and engine sit in. */
export const CAR_VOICE = { car: 420, taxi: 440, police: 470, bus: 190, bike: 2500 };
/** The pitch a passer has coming and going, as a factor. */
export const CAR_DOPPLER = 0.06;
/** A passer at level 1 (the bus; ears.js CAR_LOUD sets the rest under it)
 *  comes to CAR_LUFS: measured untrimmed at -19.9 LUFS. Seven decibels over the
 *  car park's own beds, so that one going by is heard going by. */
export const CAR_TRIM = 0.394;
export const CAR_LUFS = -28;

/** One lane's voice behind the car park: noise in a band, panned. */
export function buildCar(ctx, out) {
    const s = source(ctx, 'pink'), band = filter(ctx, 'bandpass', CAR_VOICE.car, 0.9);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null, level = gainOf(ctx, 0);
    chain(s, band, filter(ctx, 'lowpass', 3000), ...(pan ? [pan] : []), level, gainOf(ctx, CAR_TRIM), out);
    s.start();
    return { level, band, pan, started: [s] };
}

/** Every bed's graph, so a test can see that the list and the graphs agree. */
export const BED_GRAPH_IDS = Object.keys(BED_GRAPHS);
