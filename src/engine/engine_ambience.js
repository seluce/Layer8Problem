import { AMBIENCE_BEDS, buildBed, buildCar, CAR_VOICE, CAR_DOPPLER } from './ambience_voices.js';
import { AMBIENCE_DIR, AMBIENCE_FILES } from './ambience_files.js';
import { stageRun } from './engine_stage.js';

/**
 * The house heard while the player looks around (8.0).
 *
 * Only then: between two scenes the terminal's music and the narrator have
 * the room, and a scene is read aloud. While the player watches, the narrator
 * is silent anyway, the band steps back (duckMusic 'watching') and the room
 * the camera is over is heard - its air and hum, the server fans, the wind on
 * the roof, the cars behind the car park as they pass. GlobalCorp FM may play
 * meanwhile (looking around is not a window) and the room goes down under it
 * as the band does. At the gala the band is the hall's sound and keeps its
 * level.
 *
 * WHAT is heard is the stage's to say (stage/src/render/ears.js, stageEars()),
 * by id; HOW it sounds is ambience_voices.js; this module only decides whether
 * and how loud, five times a second while the player watches. Its volume is
 * the effects slider's, and the effects switch turns it off: it is the
 * house's sound, like a poke's.
 *
 * Nothing of it is saved, and it writes nothing the game plays by.
 */

/** How often the picture is listened to while the player watches. */
export const AMBIENCE_TICK_MS = 200;
/** The whole room sound at an effects volume of 1. */
export const AMBIENCE_GAIN = 1;
/** Under a GlobalCorp FM spot and under the narrator: the band's rule. */
export const AMBIENCE_DUCK = { radio: 0.5, narration: 0.5 };
/** Time constants in seconds: the house comes up gently and goes quickly. */
export const AMBIENCE_FADE = { in: 0.6, out: 0.2 };
/** How fast a room's mix follows the camera, and a passer its place. */
export const AMBIENCE_TAU = { bed: 0.5, buzz: 0.05, car: 0.12 };
/** Quiet this long, the graph is taken down; it is built again when wanted. */
export const AMBIENCE_LINGER_MS = 2500;
/** The recordings the stage may ask for (stage/src/render/ears.js TEXTURES). */
export const AMBIENCE_TEXTURES = ['office', 'canteen', 'kitchen', 'workshop', 'roof'];

export const ambience = {
    // The graph while it stands: { ctx, master, level, beds, cars, textures }.
    ambienceRun: null,
    ambienceTimer: null,
    // whether the band is held down for the room right now
    ambienceDucked: false,
    // since when nothing has been wanted, on musicNow()'s clock
    ambienceQuietSince: null,
    // false once the graph would not build: the game plays on without it
    ambienceWorks: null,

    /** Whether the house is to be heard now: the player looks around in the
     *  pixel look and no window or mail stands over the picture, or the week's
     *  film is at its worst moment and the band is silent (engine_film.js);
     *  the effects are on and have a volume, and the tab is in sight. */
    ambienceWanted: function() {
        const s = this.state;
        const heard = s.film ? s.film.shot === 'slow' : s.stageWatching && !s.isEmailOpen && !this.windowOverTerminal?.();
        return !!(s.stageLive && heard && s.audioEffects && s.audioVolume > 0 && !globalThis.document?.hidden);
    },

    /** How loud the whole room sound is meant to be, 0 when not wanted. */
    ambienceLevel: function() {
        if (!this.ambienceWanted()) return 0;
        const s = this.state;
        let level = s.audioVolume * AMBIENCE_GAIN;
        if (s.fmStation === 'onair') level *= AMBIENCE_DUCK.radio;
        if (s.narrating) level *= AMBIENCE_DUCK.narration;
        return level;
    },

    /**
     * Brings the room sound in line with the moment. Called when watching
     * begins and ends (stageWatch), when the tab comes and goes, and on its
     * own timer while the player watches - every other way out of watching
     * (the end of the day, the look switched off) is found by that timer.
     */
    syncAmbience: function() {
        const s = this.state, watching = !!(s.stageLive && (s.stageWatching || s.film?.shot === 'slow'));
        const duck = this.ambienceWanted() && !s.isPartyMode;
        if (duck !== this.ambienceDucked) { this.ambienceDucked = duck; this.duckMusic?.(duck, 'watching'); }
        if (watching && !this.ambienceTimer) this.ambienceTimer = setInterval(() => this.syncAmbience(), AMBIENCE_TICK_MS);
        const level = this.ambienceLevel(), now = this.musicNow?.() ?? Date.now();
        if (level > 0) this.ambienceQuietSince = null;
        else this.ambienceQuietSince ??= now;
        if (level > 0 && !this.ambienceRun && this.ambienceWorks !== false) this.ambienceRun = this.ambienceBuild();
        const run = this.ambienceRun;
        if (run) this.ambienceApply(run, level);
        if (run && level === 0 && now - this.ambienceQuietSince >= AMBIENCE_LINGER_MS) this.ambienceTakeDown();
        if (!watching && !this.ambienceRun && this.ambienceTimer) { clearInterval(this.ambienceTimer); this.ambienceTimer = null; }
    },

    /** The graph: every bed and both lanes, silent until the first levels. */
    ambienceBuild: function() {
        try {
            const ctx = this.audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
            if (ctx.state === 'suspended') ctx.resume();
            const master = ctx.createGain();
            master.gain.value = 0;
            master.connect(ctx.destination);
            const beds = Object.fromEntries(AMBIENCE_BEDS.map(id => [id, buildBed(ctx, id, master)]));
            const cars = [buildCar(ctx, master), buildCar(ctx, master)];
            this.ambienceWorks = true;
            return { ctx, master, level: 0, beds, cars, textures: {} };
        } catch (err) {
            console.warn('Room sound unavailable:', err);
            this.ambienceWorks = false;
            return null;
        }
    },

    /** Sets the whole level, and while it is wanted the mix the picture asks for. */
    ambienceApply: function(run, level) {
        const t = run.ctx.currentTime;
        run.master.gain.setTargetAtTime(level, t, level > run.level ? AMBIENCE_FADE.in : AMBIENCE_FADE.out);
        run.level = level;
        // fading out, the room keeps the mix it had
        const ears = level > 0 ? stageRun.mod?.stageEars?.() : null;
        if (!ears) return;
        for (const id of AMBIENCE_BEDS) {
            run.beds[id].level.gain.setTargetAtTime(Math.min(1, ears.beds?.[id] ?? 0), t, id === 'buzz' ? AMBIENCE_TAU.buzz : AMBIENCE_TAU.bed);
        }
        run.cars.forEach((car, slot) => {
            const c = ears.cars?.find(x => x.slot === slot);
            car.level.gain.setTargetAtTime(c ? Math.min(1, c.level) : 0, t, AMBIENCE_TAU.car);
            if (!c) return;
            car.pan?.pan.setTargetAtTime(c.pan, t, AMBIENCE_TAU.car);
            car.band.frequency.setTargetAtTime((CAR_VOICE[c.kind] ?? CAR_VOICE.car) * (1 + (c.toward ? CAR_DOPPLER : -CAR_DOPPLER)), t, AMBIENCE_TAU.car);
        });
        for (const id of AMBIENCE_TEXTURES) this.ambienceTexture(run, id, Math.min(1, ears.textures?.[id] ?? 0));
    },

    /** A bought recording under the beds, loaded the first time it is wanted.
     *  Without its file (ambience_files.js) the room plays its beds alone. */
    ambienceTexture: function(run, id, level) {
        const file = AMBIENCE_FILES[id]?.file;
        if (!file) return;
        let tx = run.textures[id];
        if (!tx) {
            if (level <= 0) return;
            const gain = run.ctx.createGain();
            gain.gain.value = 0;
            gain.connect(run.master);
            tx = run.textures[id] = { gain, src: null };
            Promise.resolve(globalThis.fetch?.(`${AMBIENCE_DIR}/${file}`))
                .then(r => r.arrayBuffer())
                .then(bytes => run.ctx.decodeAudioData(bytes))
                .then(buffer => {
                    if (this.ambienceRun !== run) return;
                    const src = run.ctx.createBufferSource();
                    src.buffer = buffer;
                    src.loop = true;
                    src.connect(gain);
                    // somewhere in the loop, so two visits do not begin alike
                    src.start(0, Math.random() * buffer.duration);
                    tx.src = src;
                })
                .catch(err => console.warn(`Room texture ${id} unavailable:`, err));
        }
        tx.gain.gain.setTargetAtTime(level, run.ctx.currentTime, AMBIENCE_TAU.bed);
    },

    /** Stops every source and lets the graph go. */
    ambienceTakeDown: function() {
        const run = this.ambienceRun;
        if (!run) return;
        this.ambienceRun = null;
        const started = [...Object.values(run.beds).flatMap(b => b.started), ...run.cars.flatMap(c => c.started),
            ...Object.values(run.textures).map(x => x.src).filter(Boolean)];
        for (const s of started) { try { s.stop(); } catch { /* already stopped */ } }
        try { run.master.disconnect(); } catch { /* already gone */ }
    },
};
