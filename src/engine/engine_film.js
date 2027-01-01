import { KEYS } from './keys.js';
import { DB, ensure } from '../data.js';
import { t, tf } from '../i18n/i18n.svelte.js';
import { levelOf } from './standing.js';
import { idOf } from './favours.js';
import { MOTIFS } from './motifs.js';
import { dayName } from './engine_week.js';
import { MUSIC_DIR, MUSIC_FILES } from './music_files.js';
import { answerInfo, poolOf, stageRun } from './engine_stage.js';
import { stagedTheme } from './themes.js';

/**
 * The day in a film (8.1): what the player did, seen once more from outside.
 *
 * After FEIERABEND MACHEN the interface slides off the picture, the house
 * plays the answer that went best and the one that went worst, shows what is
 * left of it all and puts the lights out; then the day's window comes in as it
 * always did. The picture is the stage's (stage/src/film.js); here is what the
 * game adds: which answers those are, the words, the music, and when it runs.
 *
 * AND THE WEEK IN A LONGER ONE: a moment of every day, the worst of them in
 * slow motion while the band is silent, then everybody with what they think of
 * the player, and the credits. A week that was lost ends with the answer that
 * ended it, and has no cast. After a gala the cast stands in its hall.
 *
 * IT CHANGES NOTHING. The run has been booked, sent to its board and cleared
 * before the first picture (finishGame, finishWeek, finishParty), so a page
 * closed in the middle of the film has lost nothing. A week is over by then:
 * what the film needs of it comes with the end the window shows (`of`: isWin,
 * cause, weekDay, balance, theme), and without one the film is the day's.
 *
 * On its own it runs after a day that was survived and after every week, in
 * the pixel look, unless the switch is off, the system asks for less motion or
 * nobody is looking. The button beside "share" shows it whenever there is
 * something to see.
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
 *  the data and loses them, an apostrophe within it or not. */
const quoted = (text) => tf('film.quote', { text: /^'(?:[^']|\b'\b)*'$/.test(text) ? text.slice(1, -1) : text });

/** What an answer brought, aggro and radar together. */
const weigh = s => s.info.a + s.info.b + (s.step === 'fail' ? 20 : 0);
const toneOf = o => (o.w < 0 ? 'good' : o.w > 0 ? 'bad' : 'okay');
const best = (list, value) => list.reduce((a, b) => (a && value(a) >= value(b) ? a : b), null);

/** The two answers the film shows, as { id: tone }. The better one is the one
 *  that took the most aggro and radar away, the worse one the one that brought
 *  the most, an emergency run out before anything else. An answer that is acted
 *  out is preferred to one that is only talked about. */
export function filmPicks(scenes) {
    const seen = scenes.filter(s => s.plays && s.open.pool !== 'party').map(s => ({ s, w: weigh(s) }));
    const good = o => -o.w + 12 * o.s.plays, bad = o => o.w + 12 * o.s.plays;
    const up = seen.filter(o => o.w <= 0), down = seen.filter(o => o.w > 0);
    let one = best(up, good), two = best(down, bad);
    one ??= best(down.filter(o => o !== two), good);
    two ??= best(up.filter(o => o !== one), bad);
    return Object.fromEntries([one, two].filter(Boolean).map(o => [o.s.id, toneOf(o)]));
}

/**
 * The moments of a week, one a day, as { id: { tone, slow } }. `days` holds
 * the answers of each day. The worst of the week is the slow one, or in a week
 * that was lost the answer it ended with; the days around it take turns, so a
 * good one stands beside it. A room seen already counts for less. A week that
 * did not last a day shows a second moment of it.
 */
export function weekPicks(days, lost = false) {
    const all = days.map(scenes => scenes.filter(s => s.plays && s.open.pool !== 'party').map(s => ({ s, w: weigh(s) })));
    const bad = o => o.w + 12 * o.s.plays, good = o => -o.w + 12 * o.s.plays, any = all.flat();
    const slow = (lost ? all.at(-1)?.at(-1) : null) ?? best(any.filter(o => o.w > 0), bad) ?? best(any, good);
    if (!slow) return {};
    const at = all.findIndex(day => day.includes(slow)), picks = {}, rooms = [slow.s.open.pool];
    const take = (o, how = {}) => { picks[o.s.id] = { tone: toneOf(o), slow: false, ...how }; rooms.push(o.s.open.pool); };
    const from = (list, how) => best(list, o => how(o) - (rooms.includes(o.s.open.pool) ? 10 : 0));
    all.forEach((day, n) => {
        if (n === at) { take(slow, { slow: true }); return; }
        const up = from(day.filter(o => o.w <= 0), good), down = from(day.filter(o => o.w > 0), bad);
        const one = (n - at) % 2 ? up ?? down : down ?? up;
        if (one) take(one);
    });
    const second = Object.keys(picks).length === 1 && from(all[at].filter(o => o !== slow), good);
    if (second) take(second);
    return picks;
}

/**
 * The credits as pages of three { part, who }. `facts` is { ends, seen, no,
 * figures, friends }: how the week ended, the ids answered in it, which week
 * it is - the lines take turns by it, so the same film twice reads the same -,
 * its numbers, and who helped him or settled an account. One of those has a
 * line on the first page, from two on they have a page of their own. A week
 * that was lost gets one page, and there whoever had it in for him goes first.
 */
export function filmCredits(list, { ends, seen, no = 0, figures = {}, friends = null }) {
    const of = slot => (list ?? []).filter(c => c.slot === slot);
    const turned = (all) => all.map((_, i) => all[(i + no) % all.length]);
    const scenes = turned(of('scene').filter(c => c.seen.some(id => seen.includes(id)))), crew = turned(of('crew'));
    const counts = of('figure').filter(c => (figures[c.of] ?? 0) >= c.min);
    const last = of('last').filter(c => c.ends === ends), free = () => scenes.shift() ?? crew.shift();
    const won = ends === 'won', own = slot => (friends?.[slot] ?? []).flatMap(id => of(slot).filter(c => c.whom === id));
    const helped = own('helped'), hurt = own('hurt'), three = [...helped.slice(0, hurt.length ? 2 : 3), ...hurt].slice(0, 3);
    const theirs = won ? three : [...hurt, ...helped], page = won && theirs.length > 1 ? theirs.splice(0) : null;
    const pages = won
        ? [[...of('first'), theirs.shift() ?? free(), free()], ...(page ? [[...page, ...(page.length < 3 ? [free()] : [])]] : []), [counts.shift() ?? free(), counts.shift() ?? free(), ...last]]
        : [[...of('first'), theirs.shift() ?? free(), ...last]];
    return pages.map(page => page.filter(Boolean).map(({ part, who, of: key }) => ({ part, who: who.replace('{n}', figures[key]) })));
}

export const film = {
    filmTrack: null,
    filmThen: null,
    filmReel: null,
    // the end of the week it shows, null for a day; and its credits
    filmOf: null,
    filmPages: null,
    filmStart: 0,
    filmLimit: 0,
    filmFade: 0,
    filmMute: false,

    /** The answers of a day in their order, with what the stage needs to play
     *  them again. One whose minute was not written down (a day begun before
     *  8.1) or whose pool is not loaded is left out. */
    filmAnswers: function(of) {
        const scenes = [];
        for (const [id, [day, key, minute]] of Object.entries(this.state.answers ?? {})) {
            if (day !== of || !Number.isFinite(minute)) continue;
            const pool = poolOf(id), ev = pool && DB[pool].find(e => e.id === id);
            const opt = !ev ? null : key === 'fail' ? ev.fail : typeof key === 'number' ? ev.opts?.[key] : ev.results?.[key];
            if (!opt) continue;
            const fail = key === 'fail';
            scenes.push({
                id, minute, next: opt.next ?? null, step: fail ? 'fail' : 'answer',
                open: { pool, char: ev.char ?? null, loc: ev.loc ?? null, about: MOTIFS[id] ?? null },
                info: answerInfo(opt, fail ? {} : typeof key === 'number' ? { index: key } : { result: key }),
                plays: stageRun.mod?.stagePlays?.(id, key) ?? 0,
                // the answer in the player's words; a chain's or chat's end has none
                said: fail ? t('film.tooLate') : typeof key === 'number' ? quoted(opt.t) : ev.title ?? t('event.title.call'),
                title: ev.title ?? t('event.title.call'),
            });
        }
        return scenes.sort((a, b) => a.minute - b.minute);
    },

    /** The day's answers, those the film shows marked and under a heading. */
    filmScenes: function() {
        const { week } = this.state, scenes = this.filmAnswers(week?.active ? week.dayIndex : 0), picks = filmPicks(scenes);
        let before = null;
        for (const s of scenes) {
            s.pick = picks[s.id] ?? null;
            if (!s.pick) continue;
            s.head = HEAD[s.pick === before ? `${s.pick}Too` : s.pick];
            before = s.pick;
        }
        return scenes;
    },

    /** The answers of the week `of` came from, a list for every day of it, the
     *  moments the film shows marked. */
    filmWeek: function(of) {
        const days = Array.from({ length: of.weekDay }, (_, n) => this.filmAnswers(n + 1)), picks = weekPicks(days, !of.isWin);
        for (const s of days.flat()) Object.assign(s, { pick: picks[s.id]?.tone ?? null, slow: !!picks[s.id]?.slow });
        return days;
    },

    /** What the stage plays: the day, or the days of the week `of` came from as
     *  they began, with who was in it. */
    filmReelOf: function(of) {
        const today = this.stageDayOf();
        if (!of?.isWeek) return { days: [{ start: { ...today, answers: [], storyFlags: {}, seen: [] }, scenes: this.filmScenes() }] };
        const s = this.state, given = Object.entries(s.answers ?? {}), { rows = [] } = of.balance ?? {};
        // the house of a theme week, which the state has forgotten by now
        const theme = stagedTheme({ active: true, theme: of.theme ?? null });
        const days = this.filmWeek(of).map((all, n) => {
            const day = n + 1, before = given.filter(([, [on]]) => on < day), row = rows.find(r => r.win && r.day === n);
            return {
                scenes: all.filter(x => x.open.pool !== 'party'),
                start: {
                    ...today, dayIndex: day, run: `week${s.archive?.stats?.weeksStarted ?? 0}`, theme,
                    career: { ...today.career, day: today.career.day - of.weekDay + day },
                    answers: before.map(([id, [on, k]]) => ({ id, k, ago: day - on })), seen: before.map(([id]) => id),
                    storyFlags: Object.fromEntries(Object.entries(s.storyFlags ?? {}).filter(([, on]) => on < day)),
                },
                // how the day closed, or how it broke off
                values: { l: row?.l ?? s.fl, a: row?.a ?? s.al, b: row?.b ?? s.cr, tickets: row?.tickets ?? s.tickets },
                night: all.filter(x => x.open.pool === 'party'),
            };
        });
        const last = days.at(-1), lost = !of.isWin;
        if (last.night.length) days.push({ ...last, scenes: last.night.slice(0, 1), gala: true });
        // whoever thinks least of him first, his best friend last, and then he
        const cast = DB.chars.filter(c => !c.player).map(c => ({ name: c.name, like: s.reputation?.[c.name] ?? 0, helped: !!of.friends?.helped.includes(idOf(c.name)) })).sort((a, b) => a.like - b.like);
        this.filmPages = filmCredits(DB.credits, {
            ends: lost ? of.cause : 'won', friends: of.friends, no: s.archive?.stats?.weeksStarted ?? 0, seen: given.map(([id]) => id),
            figures: { coffee: of.balance?.coffee, mails: of.balance?.mails, tickets: days[of.weekDay - 1].values.tickets, emergencies: given.filter(([id]) => poolOf(id) === 'bossfights').length },
        });
        return { days, week: { lost, cast: lost ? [] : [...cast, { name: null, like: 0 }], pages: this.filmPages.length } };
    },

    /** Whether there is a film to be seen: the pixel look, and a scene. A
     *  single day that ended at the gala has none. */
    filmReady: function(of = null) {
        return !!this.state.stageLive && !!stageRun.mod?.playFilm && !this.state.isPartyMode
            && !(of?.cause === 'party' && !of.isWeek)
            && (of?.isWeek ? this.filmWeek(of).flat() : this.filmScenes()).some(s => s.pick);
    },

    /** Whether it runs on its own. */
    filmWanted: function(of = null) {
        return this.state.dayFilm && !globalThis.document?.hidden
            && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches && this.filmReady(of);
    },

    toggleDayFilm: function(isOn) {
        this.state.dayFilm = !!isOn;
        try { localStorage.setItem(KEYS.dayFilm, !!isOn); } catch { /* the session keeps it */ }
    },

    /** Plays the film of the day, or of the week `of` came from, and `then`
     *  whatever comes after it. */
    playFilm: function(then, of = null) {
        const marks = document.body.classList;
        // the finale of a gala is still being read out when its button comes
        this.hushNarration();
        // The picture is the film's: a chat's last word ends the day on a timer
        // of its own, under an open menu, and a mail's under a notice.
        this.closeEveryWindow?.();
        if (this.state.modal?.open && !this.state.modal.isEnd) this.dismissModal();
        this.filmThen = then;
        this.filmOf = of?.isWeek ? of : null;
        // the credits have the time the interface takes to slide away; without
        // them the film runs all the same
        if (this.filmOf) ensure('credits').catch(() => {});
        this.state.film = { shot: 'away', since: Date.now() };
        marks.remove('film-end'); marks.add('film-on');
        // an achievement just announced waits for the window behind the film,
        // like those that are still to come (showToast)
        for (const { title, desc, upgrade, img } of this.state.toasts.splice(0)) this.showToast({ title, desc, upgrade, img });
        this.loadFilmMusic();
        this.filmDue(0);
        this.filmStart = setTimeout(() => {
            // the film has an ending of its own, the evening behind the card is over
            this.stageEveningOn?.(false);
            try { stageRun.mod.playFilm(this.filmReel = this.filmReelOf(this.filmOf), info => this.filmTells(info)); }
            catch (err) { console.error('The film did not begin:', err); this.filmTells({ kind: 'end' }); }
        }, FILM_AWAY_MS);
    },

    /** What the picture has come to, in words. */
    filmTells: function({ kind, bars, ...shot }) {
        if (!this.state.film) return;
        if (kind === 'ready') { this.filmDue(bars * FILM_MUSIC.bar * 1000); this.rollFilmMusic(bars); return; }
        if (kind === 'end') { this.endFilm(); return; }
        const { since } = this.state.film;
        this.state.film = { shot: kind, since, ...this.filmWords[kind].call(this, shot) };
        // The band falls silent for the worst of the week, and the room is
        // heard. The room first: it holds the band down while it is heard, and
        // the band came back at less than half for the rest of the film.
        this.syncAmbience?.();
        this.muteFilmMusic(kind === 'slow');
    },
    filmWords: {
        title() { return { title: t(this.filmOf ? 'film.week' : 'film.title'), text: t('film.sub') }; },
        scene({ id }) {
            const n = this.filmReel.days.findIndex(d => d.scenes.some(s => s.id === id)), scene = this.filmReel.days[n].scenes.find(s => s.id === id);
            return this.filmOf ? { minute: null, tone: scene.slow ? scene.pick : 'okay', head: dayName(n).toUpperCase(), text: scene.said }
                : { minute: scene.minute, tone: scene.pick, head: t(scene.head), text: scene.said };
        },
        slow(shot) { return this.filmWords.scene.call(this, shot); },
        left({ id }) {
            const scene = this.filmReel.days[0].scenes.find(s => s.id === id);
            return { minute: 16 * 60 + 30, tone: 'okay', head: t(scene ? 'film.left' : 'film.quiet'), text: scene ? scene.title : t('film.quietText') };
        },
        halt() { return { title: t('film.halt'), text: tf('film.haltDay', { day: dayName(this.filmOf.weekDay - 1) }) }; },
        cast({ name }) {
            const who = DB.chars.find(c => (name ? c.name === name : c.player)), level = name ? levelOf(this.state.reputation?.[name] ?? 0).key : null;
            // over their name what they did for him or to him, instead of "Cast"
            const { helped = [], hurt = [] } = this.filmOf?.friends ?? {}, id = name && idOf(name), did = [helped.includes(id) && 'helped', hurt.includes(id) && 'hurt'].filter(Boolean);
            // i18n-uses: film.helped, film.hurt, film.both
            const deed = did.length > 1 ? 'both' : did[0] ?? null;
            return { name: name ?? t('film.player'), role: who.role, level, deed, did: t(deed ? `film.${deed}` : 'film.cast'), says: name ? tf('film.like', { level: t(`team.level.${level}`) }) : t('film.you') };
        },
        credits({ page }) { return { lines: this.filmPages[page] }; },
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
        this.filmThen = this.filmReel = this.filmOf = this.filmPages = null;
        this.syncAmbience?.();
        then?.();
        this.easeFilmMusic();
    },

    /** Away with it, and with the window it was to lead to: a new run begins
     *  (softReset, softResetWeek). Its marks went only with the next film, and
     *  a day started anew from the menu stood there without its interface. */
    dropFilm: function() {
        this.filmThen = null;
        if (this.state.film) this.skipFilm(true);
        this.hushFilmMusic();
        globalThis.document?.body?.classList?.remove('film-on', 'film-end');
    },

    /** The button in the window of a day or a week: the film again, and the
     *  window again. */
    watchFilm: function() {
        const { modal } = this.state;
        if (this.state.film || !this.filmReady(modal)) return;
        this.hushFilmMusic();
        this.stopMusic();
        this.hideOverlay('modal-overlay');
        this.playFilm(() => this.showOverlay('modal-overlay'), modal);
    },

    // ------------------------------------------------------------ the music
    // An element of its own: the band's pieces hand over to the next one when
    // they end (engine_audio.js), and this one ends with the film.
    loadFilmMusic: function() {
        this.filmTrack = null;
        this.filmMute = false;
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

    /** Silent where the picture wants it, and back on the bar. */
    muteFilmMusic: function(off) {
        const el = this.filmTrack;
        if (!el || this.filmMute === off) return;
        this.filmMute = off;
        clearInterval(this.filmFade);
        if (!off) { el.volume = Math.min(1, this.musicTarget(FILM_MUSIC.id)); return; }
        this.filmFade = setInterval(() => { if (this.filmTrack === el && el.volume > 0.02) el.volume *= 0.6; else { clearInterval(this.filmFade); if (this.filmTrack === el) el.volume = 0; } }, 20);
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
        this.filmMute = false;
        clearInterval(this.filmFade);
        if (!el) return;
        const from = el.volume, began = Date.now();
        const down = setInterval(() => {
            const u = (Date.now() - began) / 300;
            if (u >= 1) { clearInterval(down); el.pause(); } else el.volume = from * (1 - u);
        }, 20);
    },
};
