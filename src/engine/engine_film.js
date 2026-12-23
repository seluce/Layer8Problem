import { KEYS } from './keys.js';
import { DB } from '../data.js';
import { t, tf } from '../i18n/i18n.svelte.js';
import { MUSIC_DIR, MUSIC_FILES } from './music_files.js';
import { answerInfo, poolOf, stageRun } from './engine_stage.js';

/**
 * The day in a film (8.1): what the player did, seen once more from outside.
 *
 * After FEIERABEND MACHEN the interface slides off the picture, the house
 * plays the answer that went best and the one that went worst, shows what is
 * left of it all and puts the lights out; then the day's window comes in as it
 * always did. The picture is the stage's (stage/src/film.js); here is what the
 * game adds: which answers those are, the words, the music, and when it runs.
 *
 * IT CHANGES NOTHING. The day has been booked, sent to its board and cleared
 * before the first picture (finishGame), so a page closed in the middle of the
 * film has lost nothing.
 *
 * On its own it runs after a day that was survived, in the pixel look, unless
 * the switch is off, the system asks for less motion or nobody is looking.
 * The button beside "share" shows it whenever there is something to see.
 */

// The piece the film is cut to, and the bar it ends with: the final chord comes
// an eighth ahead of bar 76, as the day's window lands. `phase` is where the
// first bar begins in the file, `bar` a bar in seconds (stage/src/film.js
// FILM_BAR; film.test.mjs holds the two together).
export const FILM_MUSIC = { id: 'day_3', bar: 60 / 107.8 * 4, phase: 0.01, last: 76, landing: 0.5 };
/** How long the picture waits for the piece, and how long the interface
 *  takes to slide away (src/stage.css). */
export const FILM_WAIT_MS = 900, FILM_AWAY_MS = 460;
// A key still held from the click that ended the day does not skip its film.
const FILM_DEAF_MS = 400;
// A picture that never comes, or stops coming, does not hold the day's window
// back: so long after it was due.
const FILM_LATE_MS = 6000;

// The second scene of a kind says so.
// i18n-uses: film.good, film.bad, film.okay, film.goodToo, film.badToo, film.okayToo, film.left, film.quiet
const HEAD = {
    good: 'film.good', bad: 'film.bad', okay: 'film.okay',
    goodToo: 'film.goodToo', badToo: 'film.badToo', okayToo: 'film.okayToo',
};
/** What an answer says, in quotation marks. Speech stands in single ones in
 *  the data and loses them. */
const quoted = (text) => tf('film.quote', { text: /^'[^']*'$/.test(text) ? text.slice(1, -1) : text });

/** The two answers the film shows, as { id: tone }. The better one is the one
 *  that took the most aggro and radar away, the worse one the one that brought
 *  the most, an emergency run out before anything else. An answer that is acted
 *  out is preferred to one that is only talked about. */
export function filmPicks(scenes) {
    const weigh = s => s.info.a + s.info.b + (s.step === 'fail' ? 20 : 0);
    const seen = scenes.filter(s => s.plays && s.open.pool !== 'party').map(s => ({ s, w: weigh(s) }));
    const best = (list, value) => list.reduce((a, b) => (a && value(a) >= value(b) ? a : b), null);
    const good = o => -o.w + 12 * o.s.plays, bad = o => o.w + 12 * o.s.plays;
    const up = seen.filter(o => o.w <= 0), down = seen.filter(o => o.w > 0);
    let one = best(up, good), two = best(down, bad);
    one ??= best(down.filter(o => o !== two), good);
    two ??= best(up.filter(o => o !== one), bad);
    const tone = o => (o.w < 0 ? 'good' : o.w > 0 ? 'bad' : 'okay');
    return Object.fromEntries([one, two].filter(Boolean).map(o => [o.s.id, tone(o)]));
}

export const film = {
    filmTrack: null,
    filmThen: null,
    filmReel: null,
    filmStart: 0,
    filmLimit: 0,

    /** The answers of the day in their order, with what the stage needs to play
     *  them again. One whose minute was not written down (a day begun before
     *  8.1) or whose pool is not loaded is left out. */
    filmScenes: function() {
        const { answers, week } = this.state, today = week?.active ? week.dayIndex : 0;
        const scenes = [];
        for (const [id, [day, key, minute]] of Object.entries(answers ?? {})) {
            if (day !== today || !Number.isFinite(minute)) continue;
            const pool = poolOf(id), ev = pool && DB[pool].find(e => e.id === id);
            const opt = !ev ? null : key === 'fail' ? ev.fail : typeof key === 'number' ? ev.opts?.[key] : ev.results?.[key];
            if (!opt) continue;
            const fail = key === 'fail';
            scenes.push({
                id, minute, next: opt.next ?? null, step: fail ? 'fail' : 'answer',
                open: { pool, char: ev.char ?? null, loc: ev.loc ?? null },
                info: answerInfo(opt, fail ? {} : typeof key === 'number' ? { index: key } : { result: key }),
                plays: stageRun.mod?.stagePlays?.(id, key) ?? 0,
                // the answer in the player's words; a chain's or chat's end has none
                said: fail ? t('film.tooLate') : typeof key === 'number' ? quoted(opt.t) : ev.title ?? t('event.title.call'),
                title: ev.title ?? t('event.title.call'),
            });
        }
        scenes.sort((a, b) => a.minute - b.minute);
        const picks = filmPicks(scenes);
        let before = null;
        for (const s of scenes) {
            s.pick = picks[s.id] ?? null;
            if (!s.pick) continue;
            s.head = HEAD[s.pick === before ? `${s.pick}Too` : s.pick];
            before = s.pick;
        }
        return scenes;
    },

    /** Whether there is a film to be seen: the pixel look, and a scene. */
    filmReady: function() {
        return !!this.state.stageLive && !!stageRun.mod?.playFilm && !this.state.isPartyMode && this.filmScenes().some(s => s.pick);
    },

    /** Whether it runs on its own. */
    filmWanted: function() {
        return this.state.dayFilm && !globalThis.document?.hidden
            && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches && this.filmReady();
    },

    toggleDayFilm: function(isOn) {
        this.state.dayFilm = !!isOn;
        try { localStorage.setItem(KEYS.dayFilm, !!isOn); } catch { /* the session keeps it */ }
    },

    /** Plays the day's film, and `then` whatever comes after it. */
    playFilm: function(then) {
        const scenes = this.filmReel = this.filmScenes(), marks = document.body.classList;
        this.filmThen = then;
        this.state.film = { shot: 'away', since: Date.now() };
        marks.remove('film-end'); marks.add('film-on');
        this.loadFilmMusic();
        this.filmDue(0);
        this.filmStart = setTimeout(() => {
            try { stageRun.mod.playFilm({ start: { ...this.stageDayOf(), answers: [], storyFlags: {}, seen: [] }, scenes }, info => this.filmTells(info)); }
            catch (err) { console.error('The film did not begin:', err); this.filmTells({ kind: 'end' }); }
        }, FILM_AWAY_MS);
    },

    /** What the picture has come to. */
    filmTells: function({ kind, bars, id = null }) {
        if (!this.state.film) return;
        if (kind === 'ready') { this.filmDue(bars * FILM_MUSIC.bar * 1000); this.rollFilmMusic(bars); return; }
        if (kind === 'end') { this.endFilm(); return; }
        const scene = this.filmReel.find(s => s.id === id);
        const { since } = this.state.film;
        if (kind === 'title') this.state.film = { shot: 'title', since };
        else if (kind === 'scene') this.state.film = { shot: 'scene', since, minute: scene.minute, tone: scene.pick, head: t(scene.head), text: scene.said };
        else this.state.film = { shot: 'left', since, minute: 16 * 60 + 30, tone: 'okay', head: t(scene ? 'film.left' : 'film.quiet'), text: scene ? scene.title : t('film.quietText') };
    },

    /** The film has `ms` to go. */
    filmDue: function(ms) {
        clearTimeout(this.filmLimit);
        this.filmLimit = setTimeout(() => this.skipFilm(true), ms + FILM_LATE_MS);
    },

    /** Space, Escape, the button: straight to the day's window. `now` for
     *  what is not a key: a tab gone out of sight, a window grown narrow. */
    skipFilm: function(now = false) {
        const f = this.state.film;
        if (!f || (!now && Date.now() - f.since < FILM_DEAF_MS)) return;
        clearTimeout(this.filmStart);
        this.hushFilmMusic();
        try { stageRun.mod?.skipFilm?.(); } catch (err) { console.error('The film did not stop:', err); }
        // before the picture had begun there is nothing for it to report
        if (this.state.film) this.endFilm();
    },

    endFilm: function() {
        this.state.film = null;
        clearTimeout(this.filmLimit);
        clearTimeout(this.filmStart);
        const marks = document.body.classList, then = this.filmThen;
        marks.remove('film-on'); marks.add('film-end');
        this.filmThen = this.filmReel = null;
        then?.();
        this.easeFilmMusic();
    },

    /** The button in the day's window: the film again, and the window again. */
    watchFilm: function() {
        if (this.state.film || !this.filmReady()) return;
        this.hushNarration();
        this.hushFilmMusic();
        this.hideOverlay('modal-overlay');
        this.playFilm(() => this.showOverlay('modal-overlay'));
    },

    // ------------------------------------------------------------ the music
    // An element of its own: the band's pieces hand over to the next one when
    // they end (engine_audio.js), and this one ends with the film.
    loadFilmMusic: function() {
        this.filmTrack = null;
        if (!this.state.musicEnabled || !(this.state.musicVolume > 0) || typeof Audio === 'undefined') return;
        const el = new Audio(MUSIC_DIR + MUSIC_FILES[FILM_MUSIC.id].stereo);
        // where a browser refuses a volume it would play at full blast
        if (!this.canSetVolume(el)) return;
        el.preload = 'auto';
        this.filmTrack = el;
    },

    /** The piece from the bar that leaves as many as the film has, and the
     *  picture with its first sound - or without it, if it does not come. */
    rollFilmMusic: function(bars) {
        const el = this.filmTrack, { bar, phase, last, landing } = FILM_MUSIC;
        let rolled = false;
        const roll = () => { if (rolled) return; rolled = true; clearTimeout(late); if (this.state.film) stageRun.mod?.rollFilm?.(); };
        const late = setTimeout(() => { this.hushFilmMusic(); roll(); }, el ? FILM_WAIT_MS : 0);
        if (!el) return;
        el.volume = Math.min(1, this.musicTarget(FILM_MUSIC.id));
        el.currentTime = phase + (last - landing - bars) * bar;
        el.addEventListener('playing', roll, { once: true });
        el.play().catch(() => { if (this.filmTrack === el) this.filmTrack = null; roll(); });
    },

    /** The last chord rings on under the day's window, and makes room for the
     *  narrator like the band does. */
    easeFilmMusic: function() {
        const el = this.filmTrack;
        if (!el) return;
        const follow = setInterval(() => {
            if (this.filmTrack !== el || el.paused || el.ended) { clearInterval(follow); return; }
            el.volume += (Math.min(1, this.musicTarget(FILM_MUSIC.id)) - el.volume) * 0.2;
        }, 40);
    },

    hushFilmMusic: function() {
        const el = this.filmTrack;
        this.filmTrack = null;
        if (!el) return;
        const from = el.volume, began = Date.now();
        const down = setInterval(() => {
            const u = (Date.now() - began) / 300;
            if (u >= 1) { clearInterval(down); el.pause(); } else el.volume = from * (1 - u);
        }, 20);
    },
};
