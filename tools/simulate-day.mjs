/**
 * Day simulator for balancing.
 *
 * Plays whole workdays (8:00 to 16:30) against the real data pools and
 * reproduces the engine formulas exactly:
 *   - fl += l                                (laziness unscaled)
 *   - al += a > 0 ? ceil(a * diff) : a       (a rise in anger scales)
 *   - cr += b > 0 ? ceil(b * diff * (1 + fl/200)) : b   (radar scales twice)
 *   - tickets: +1 per started 30 minutes (capped at 16:30), -1 per call
 *   - mail chance per action: min(35%, 15% * diff + 4% * tickets), 25-min cooldown
 *     and none on the way out of an emergency, the lunch break or the meeting;
 *     a reply to an answered mail comes at once, without roll or cooldown
 *   - an excuse costs no time and puts its event back into the pool
 *   - valves: anger and radar reset once each to 30/50/60, a loss after that
 *   - end conditions in engine order: anger, tickets >= 10, 16:30, radar
 *
 * Deliberate simplifications, all of them for comparability:
 *   - no reputation encounters (hardly reachable on a fresh profile anyway)
 *   - no alcohol or special effects, no tutorial, no party
 *
 * Usage: node tools/simulate-day.mjs [days per cell, default 1500] [--lang=de|en]
 *        node tools/simulate-day.mjs 3000 --lang=en
 *        node tools/simulate-day.mjs --talk=1    every day with a development talk (0: none)
 *        node tools/simulate-day.mjs --music [--tenseon=65 --tenseoff=50]
 *
 * --music adds what the house band would hear: at every scene the terminal
 * shows, the mood the music engine reads (nextMood, with its hysteresis), the
 * pool it would draw from (housePool) and the pressure that sets the rhythm
 * layer (pressure). Both are the game's own functions out of
 * src/engine/music_cues.js, not copies, so the share this prints is the
 * share the game produces for the same values.
 *
 * Both trees must produce the same numbers: only prose differs between them, so
 * a deviation means a number was touched while translating.
 */
import { DB, ensure, loadCore, currentLanguage } from '../src/data.js';
import { freshFavours, inTheHouse, overnight, pressed } from '../src/engine/favours.js';
import { favourBot } from './favour-bot.mjs';
import { flee, fledScene, fledSeen, freshLies } from './excuse-bot.mjs';
import { notTwoChats } from '../src/engine/chat.js';
import { portalBot } from './portal-bot.mjs';
import { talkAnswer, talkCalls } from './talk-bot.mjs';
import { freshPortal, meeting } from '../src/engine/portal.js';
import { nextMood, housePool, pressure, TENSE_ON, TENSE_OFF, PULL_FROM } from '../src/engine/music_cues.js';

// The count is read from the arguments that are NOT flags. Straight
// process.argv[2] would parse `--lang=en` as the day count and run NaN days.
const args = process.argv.slice(2);
const positional = args.filter(a => !a.startsWith('-'));

const langArg = args.find(a => a.startsWith('--lang='));
const lang = langArg ? langArg.slice('--lang='.length) : 'de';
if (lang !== 'de' && lang !== 'en') {
    console.error(`Unknown language "${lang}". Available: de, en`);
    process.exit(1);
}

// loadCore BEFORE ensure: ensure() files each pool under whatever language is
// current when it runs, so loading first and switching after leaves German
// pools on DB under an English label.
await loadCore(lang);
await ensure('coffee', 'server', 'calls', 'sidequests', 'emails', 'bossfights', 'lunch', 'reputation');

// loadCore falls back to German when a tree cannot be read. Without this an
// English run would quietly report German numbers — and matching numbers are
// exactly what this tool is for.
if (currentLanguage() !== lang) {
    console.error(`Language "${lang}" could not be loaded - the simulation is reading "${currentLanguage()}".`);
    process.exit(1);
}

const DAYS = parseInt(positional[0] ?? '1500', 10);

// Experiment parameters for counter-variants (defaults = current state):
//   --lazydiv=300     lazyMult = 1 + fl/300 instead of fl/200
//   --lazycap=1.3     cap lazyMult
//   --nolazyeasy      disable lazyMult on easy
//   --mailbase=0.12   lower the base mail chance
const ARG = (name, def) => {
    const hit = process.argv.find(a => a.startsWith(`--${name}=`));
    return hit ? parseFloat(hit.split('=')[1]) : def;
};
const LAZY_DIV  = ARG('lazydiv', 200);
const LAZY_CAP  = ARG('lazycap', 99);
const MAIL_BASE = ARG('mailbase', 0.15);
const NO_LAZY_EASY = process.argv.includes('--nolazyeasy');
//   --valves=25,40,50 override the valve resets per difficulty
//   --decay=1         radar drops by N every 30 minutes (the boss calms down)
const VALVES = (() => {
    const hit = process.argv.find(a => a.startsWith('--valves='));
    return hit ? hit.split('=')[1].split(',').map(Number) : null;
})();
const DECAY = ARG('decay', 0);
//   --music           tally the music's mood, pools and pressure per scene
//   --tenseon=65      try another threshold for the tense mood
//   --tenseoff=50     and for letting go of it again
const MUSIC = process.argv.includes('--music');
const TENSE_ON_AT = ARG('tenseon', TENSE_ON);
const TENSE_OFF_AT = ARG('tenseoff', TENSE_OFF);
//   --normmult=1.1    override the difficulty multiplier for Wednesday
//   --excuses=3,1,1   override the number of excuses per difficulty
const NORM_MULT = ARG('normmult', 1.1);   // engine state: Wednesday hardening x1.1
const EXCUSES = (() => {
    const hit = process.argv.find(a => a.startsWith('--excuses='));
    return hit ? hit.split('=')[1].split(',').map(Number) : null;
})();
const lazyMult = (s) => (NO_LAZY_EASY && s.diff < 1.0) ? 1
    : Math.min(LAZY_CAP, 1 + s.fl / LAZY_DIV);
const SHIFT_END = 16 * 60 + 30;

const DIFFS = [
    { name: 'Friday (easy)',     mult: 0.8,  startTickets: 0, valveReset: 30 },
    { name: 'Wednesday (normal)', mult: 1.0,  startTickets: 0, valveReset: 50 },
    { name: 'Monday (hard)',     mult: 1.25, startTickets: 2, valveReset: 60 },
];

const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Favours and open accounts, with the rules of src/engine/favours.js. In the
// day mode they pass from one day to the next (archive.desk), so a day of a
// career begins with what the last one left: --career=N plays N days before it.
const CAREER = ARG('career', 0);
const ONLY = process.argv.find(a => a.startsWith('--only='))?.slice(7).split(',') ?? null;
const STRAT = process.argv.find(a => a.startsWith('--strat='))?.slice(8).split(',') ?? null;
const favours = favourBot({
    grant: (s, id) => s.inv.add(id), have: (s) => [...s.inv], lose: (s, id) => s.inv.delete(id),
    off: process.argv.includes('--nofavours'), rivals: !process.argv.includes('--norivals'),
    along: !process.argv.includes('--noalong'), only: ONLY, tally: {}
});
// the company portal (rules: src/engine/portal.js)
const portal = portalBot({ answer: favours.answer, off: process.argv.includes('--noportal'), noBoard: process.argv.includes('--noboard'), tally: favours.tally });
const NO_CARRY = process.argv.includes('--nocarry');
// The development talk comes about every ninth day; --talk=1 is a day with one, --talk=0 none.
const TALKS = ARG('talk', 1 / 9);
// --tension: how a day FEELS, beside whether it is won. `hits` are answers the
// screen shakes at (engine_ui.reportImpact, 30 and more on aggro or radar),
// `felt` those of 15 and more, `peak` the highest either bar stood, `high` the
// share of the scenes that began with a bar at 60 or more.
const TENSION = process.argv.includes('--tension');

/**
 * The engine clamps every stat to 0..100 where it is written
 * (engine_events.addStat); this simulator did not, so a run could bank a
 * reserve the game never grants - see the longer note in simulate-week.mjs.
 */
const clampStats = (s) => {
    s.fl = Math.max(0, Math.min(100, s.fl));
    s.al = Math.max(0, Math.min(100, s.al));
    s.cr = Math.max(0, Math.min(100, s.cr));
};

/**
 * engine_events.dueFollowUp - keep the two in step. A follow-up marked `due`
 * comes for certain once its flag is DUE_GAP minutes old (or from an earlier
 * day: flagAt holds today's flags alone); several at once, the oldest.
 */
const DUE_GAP = 40;
const dueFollowUp = (pool, s) => {
    const age = (e) => s.flagAt.has(e.reqStory) ? s.time - s.flagAt.get(e.reqStory) : Infinity;
    const due = pool.filter(e => e.due && e.reqStory && s.flags.has(e.reqStory) && age(e) >= DUE_GAP);
    return due.length ? due.reduce((a, b) => age(b) > age(a) ? b : a) : null;
};

// ---------- how the three player types choose ----------
function unlocked(opts, inv, shut = false) {
    return opts.filter(o => {
        if (shut && (o.req || o.rem)) return false;     // Egon is taking stock
        if (o.req && !inv.has(o.req)) return false;
        if (o.rem && !inv.has(o.rem)) return false;
        if (o.checkPool) return false;              // party special cases
        return true;
    });
}

// Danger score of an option, seen from the current state.
function danger(o, s) {
    const a = (o.a ?? 0) > 0 ? Math.ceil(o.a * statMult(s)) : (o.a ?? 0);
    const bRaw = (o.b ?? 0) > 0 ? Math.ceil(o.b * statMult(s) * lazyMult(s)) : (o.b ?? 0);
    const wA = s.rageUsed ? 3 : (s.al >= 70 ? 2 : 1);
    const wB = s.chefUsed ? 3 : (s.cr >= 70 ? 2.5 : 2);
    return a * wA + bRaw * wB + (o.l ?? 0) * 0.6 + (o.m ?? 0) * 0.05;
}

const STRATEGIES = {
    // Clicks anything - the lower bound of understanding the game.
    random: (opts, s) => rnd(opts),

    // Weighs the real danger: radar counts double, triple once the valve is
    // spent; laziness counts as a future radar amplifier.
    sensible: (opts, s) => opts.reduce((a, b) => danger(a, s) <= danger(b, s) ? a : b),

    // Reads along, avoids only the obviously worst answer and picks randomly
    // among the rest - the realistic casual player.
    casual: (opts, s) => {
        if (opts.length <= 1) return opts[0];
        const sorted = [...opts].sort((x, y) => danger(x, s) - danger(y, s));
        const rest = sorted.slice(0, -1);
        return rest[Math.floor(Math.random() * rest.length)];
    },

    // Always takes the fastest answer - time is everything.
    speed: (opts, s) => opts.reduce((a, b) => ((a.m ?? 99) <= (b.m ?? 99) ? a : b)),
};

// ---------- applying effects (the exact engine formulas) ----------
function apply(s, o, poolType) {
    const m = o.m ?? 0, l = o.l ?? 0, a = o.a ?? 0, b = o.b ?? 0;

    if (poolType === 'calls') s.tickets = Math.max(0, s.tickets - 1);

    const oldChunk = Math.floor(s.time / 30);
    const capped = Math.min(s.time + m, SHIFT_END);
    // nobody can decide against the development talk: its minutes bring no ticket
    const chunks = poolType === 'talk' ? 0 : Math.max(0, Math.floor(capped / 30) - oldChunk);
    s.tickets += chunks;
    if (DECAY > 0) s.cr = Math.max(0, s.cr - DECAY * chunks);
    const { a: aEff, b: bEff } = meeting(s.portal, s.time, pressed(s.f, s.time, {
        a: a > 0 ? Math.ceil(a * statMult(s)) : a, b: b > 0 ? Math.ceil(b * statMult(s) * lazyMult(s)) : b
    }));
    s.time += m;
    if (aEff >= 30 || bEff >= 30) s.feel.hits++;
    if (aEff >= 15 || bEff >= 15) s.feel.felt++;

    s.fl += l;
    s.al += aEff;
    s.cr += bEff;
    clampStats(s);
    s.feel.peak = Math.max(s.feel.peak, s.al, s.cr);
    favours.answer(s, o.rep, s.tier);
    s.radarPaid += Math.max(0, bEff);
    s.radarBase += Math.max(0, b);

    if (o.next) { s.flags.add(o.next); s.flagAt.set(o.next, s.time); }
    if (o.loot) s.inv.add(o.loot);
    if (o.rem) s.inv.delete(o.rem);
}

// Node conversations (call chains, phone): pick nodes until a result.
function playNodes(s, ev, pick) {
    let node = ev.nodes[ev.startNode];
    for (let depth = 0; depth < 8 && node; depth++) {
        const opt = pick(node.opts, s);
        const res = ev.results?.[opt.next];
        if (res) { apply(s, res, s.currentPool); return; }
        node = ev.nodes[opt.next];
    }
}

// ---------- end conditions in engine order ----------
function checkEnd(s) {
    if (s.al >= 100) {
        if (!s.rageUsed) { s.rageUsed = true; s.al = s.valveReset; }
        else return 'RAGE';
    }
    if (s.tickets >= 10) return 'TICKETS';
    if (s.time >= SHIFT_END) return 'WIN';
    if (s.cr >= 100) {
        if (!s.chefUsed) { s.chefUsed = true; s.cr = s.valveReset; }
        else return 'FIRED';
    }
    return null;
}

// ---------- one full workday ----------
/** engine_events.encounterEligible: both gates, where both are written. */
function encounterOpen(e, s) {
    if (e.reqStory && !(s.flags.has(e.reqStory) && !(e.blockStory && s.flags.has(e.blockStory)))) return false;
    if (e.reqStoryAge || e.reqWeekDayMin) return false;            // for the week alone
    for (const [who, at] of Object.entries(e.reqRep ?? {})) {
        const v = s.rep[who] ?? 0;
        if (at > 0 ? v < at : v > at) return false;
    }
    return !!(e.reqStory || e.reqRep);
}

function playDay(diffCfg, stratName, rep = {}, ledger = freshFavours()) {
    const pick = (opts, s) => STRATEGIES[stratName](opts, s) ?? opts[0];
    const s = {
        diff: diffCfg.mult, valveReset: diffCfg.valveReset,
        rep: { ...rep }, f: overnight(ledger), tier: DIFFS.indexOf(diffCfg) + 1, met: 0,
        time: 8 * 60, fl: 0, al: 0, cr: 0,
        tickets: diffCfg.startTickets,
        rageUsed: false, chefUsed: false, lunchDone: false,
        excusesLeft: EXCUSES ? EXCUSES[DIFFS.indexOf(diffCfg)] : (diffCfg.mult < 1.0 ? 3 : (diffCfg.mult > 1.0 ? 1 : 2)),
        flags: new Set(), flagAt: new Map(), used: new Set(), usedMails: new Set(), ...freshLies(), portal: freshPortal(), board: portal.freshBoard(),
        inv: new Set(), lastMail: -999, talkDay: Math.random() < TALKS,
        radarPaid: 0, radarBase: 0, feel: { hits: 0, felt: 0, peak: 0, high: 0, scenes: 0 },
        mails: 0, callsDone: 0, events: 0, currentPool: '',
        mood: 'calm', music: { scenes: 0, tense: 0, flips: 0, bands: [0, 0, 0], drivers: [0, 0, 0], pools: {} },
    };

    // What the music engine reads when the terminal shows a scene
    // (renderTerminal -> playMusic): the mood moves first, then the pool.
    const hearScene = (type) => {
        if (!MUSIC) return;
        const was = s.mood;
        s.mood = nextMood(s.mood, s.al, s.cr, TENSE_ON_AT, TENSE_OFF_AT);
        const m = s.music;
        m.scenes++;
        if (s.mood === 'tense') m.tense++;
        if (s.mood !== was) m.flips++;
        // The rhythm layer in three bands: at its floor, in the lower half
        // of its way in, in the upper half. And which of the three values
        // set the pressure (the largest one does).
        const p = pressure({ tickets: s.tickets, al: s.al, cr: s.cr });
        const pull = (p - PULL_FROM) / (1 - PULL_FROM);
        m.bands[pull <= 0 ? 0 : (pull < 0.5 ? 1 : 2)]++;
        const shares = [s.tickets / 10, s.al / 100, s.cr / 100];
        m.drivers[shares.indexOf(Math.max(...shares))]++;
        const pool = housePool({ boss: type === 'boss', lunch: type === 'lunch',
                                 tense: s.mood === 'tense', minute: s.time });
        m.pools[pool] = (m.pools[pool] ?? 0) + 1;
    };

    // Morning mood, with the distribution of data_moods.js (118 entries):
    // normal 60, aggro/radar/lazy/snack 10 each, tickets/excuse+/excuse- 6
    // each. The snack is an item, which this simulator does not play.
    const mood = Math.random() * 118, moodVal = Math.round(15 * s.diff);
    if (mood < 10) s.al += moodVal;
    else if (mood < 20) s.cr += moodVal;
    else if (mood < 30) { s.fl += moodVal; s.time += 30; s.tickets += 1; }
    else if (mood < 36) s.tickets += DIFFS.indexOf(diffCfg) + 1;       // engine: difficultyTier()
    else if (mood < 42) { if (s.excusesLeft > 0) s.excusesLeft--; else s.cr += moodVal; }
    else if (mood < 48) s.excusesLeft++;
    clampStats(s);

    // engine_events.storyGateOpen: the flag it needs, not the flag that ends it
    // (a theme week's chat is no errand of a day: `theme`, themes.js)
    const gateOpen = (ev) => !ev.theme && (!ev.hours || (s.time >= ev.hours[0] && s.time < ev.hours[1])) && (!ev.reqStory || s.flags.has(ev.reqStory)) && !(ev.blockStory && s.flags.has(ev.blockStory));
    const poolFor = (type) => DB[type].filter(ev =>
        !s.used.has(ev.id) && gateOpen(ev) && !ev.webOnly);

    favours.morning(s);
    clampStats(s);
    { const early = checkEnd(s); if (early) { s.end = early; return s; } }

    while (true) {
        favours.idle(s, s.tier, NO_CARRY);
        portal.idle(s, s.tier, stratName === 'sensible');
        clampStats(s);
        // Action choice per player type
        let action;
        if (s.tickets >= (stratName === 'sensible' ? 5 : 6)) action = 'calls';
        else if ((stratName === 'sensible' || stratName === 'casual') && s.al >= 70) action = 'coffee';
        else action = rnd(['coffee', 'server', 'sidequests', 'calls']);

        // Boss chance from 9:00 onwards
        let ev = null, poolType = action;
        if (s.time > 540 && Math.random() < 0.05) {
            const bp = DB.bossfights.filter(e => !s.used.has(e.id));
            if (bp.length) { ev = rnd(bp); poolType = 'boss'; }
        }

        // A colleague gets in the way (engine_events.trigger, 10%)
        if (!ev && Math.random() < 0.10) {
            const ok = inTheHouse(s.f, s.time, DB.reputation.filter(e => !s.used.has(e.id) && encounterOpen(e, s)));
            if (ok.length) {
                const st = ok.filter(e => e.reqStory), ba = ok.filter(e => !e.reqStory);
                ev = fledScene(ok, s) ?? (st.length && Math.random() < 0.30 ? rnd(st) : ba.length ? rnd(ba) : rnd(ok));
                poolType = 'rep'; s.met++;
            }
        }

        if (!ev) {
            const open = action === 'calls' ? poolFor(action) : inTheHouse(s.f, s.time, poolFor(action));
            const pool = action === 'sidequests' ? notTwoChats(open, s.chatLast) : open;
            if (!pool.length) { s.time += 5; if (checkEnd(s)) break; continue; }
            const fu = pool.filter(e => e.reqStory);
            const base = pool.filter(e => !e.reqStory);
            ev = dueFollowUp(pool, s) ?? fledScene(pool, s)
               ?? ((fu.length && Math.random() < 0.30) ? rnd(fu)
               : (base.length ? rnd(base) : rnd(fu)));
            if (action === 'sidequests') s.chatLast = ev.kind === 'phone';
        }

        s.used.add(ev.id);
        fledSeen(s, ev.id);
        s.events++;
        s.currentPool = poolType;
        hearScene(poolType);
        s.feel.scenes++;
        if (s.al >= 60 || s.cr >= 60) s.feel.high++;
        if (poolType === 'calls') s.callsDone++;

        // Excuse: a thinking player escapes an event whose best answer is
        // still bad.
        const canExcuse = s.excusesLeft > 0 && poolType !== 'boss'
            && (stratName === 'sensible' || stratName === 'casual');
        let ran = null;
        if (canExcuse && ev.opts?.length) {
            const avX = unlocked(ev.opts, s.inv, favours.shut(s));
            const best = Math.min(...(avX.length ? avX : ev.opts).map(o => danger(o, s)));
            // it costs the minutes of what he claimed, and the event may come again (tools/excuse-bot.mjs)
            if (best >= 25) { ran = flee(s, ev, stratName === 'sensible'); s.events--; }
        }

        if (ran) apply(s, ran, 'excuse');
        else if (ev.nodes) playNodes(s, ev, pick);
        else if (ev.opts?.length) {
            const av = unlocked(ev.opts, s.inv, favours.shut(s));
            let o = pick(av.length ? av : ev.opts, s);
            // Egon has it with him: the answer without its item
            if (favours.usable(s, 'egon')) {
                const q = STRATEGIES.sensible(ev.opts.map(x => x.req || x.rem ? { ...x, req: undefined, rem: undefined } : x), s);
                if (danger(o, s) - danger(q, s) >= (poolType === 'boss' ? 5 : 12)) { o = q; favours.use(s, 'egon', s.tier); }
            }
            const was = { al: s.al, cr: s.cr };
            apply(s, o, poolType);
            // Frau Elster cancels it - unless it was already the last straw
            const cost = Math.max(0, s.al - was.al) + Math.max(0, s.cr - was.cr);
            if (cost >= (s.time > 14 * 60 ? 13 : 22) && s.al < 100 && s.cr < 100 && favours.usable(s, 'elster')) {
                s.al = Math.min(s.al, was.al); s.cr = Math.min(s.cr, was.cr);
                favours.use(s, 'elster', s.tier);
            }
            clampStats(s);
        }

        let end = checkEnd(s);
        if (end) { s.end = end; break; }

        // Whoever goes on from here into the lunch break, or comes out of an
        // emergency, gets no mail (engine_events.checkRandomEmail)
        let quiet = poolType === 'boss';

        // Lunch break when passing 12:00
        if (!s.lunchDone && s.time >= 720) {
            quiet = true;
            s.lunchDone = true;
            // a continuation the player is owed comes first (engine_events.triggerLunch)
            const lunch = dueFollowUp(DB.lunch.filter(e => !s.used.has(e.id) && gateOpen(e)), s) ?? rnd(DB.lunch);
            s.used.add(lunch.id);
            hearScene('lunch');
            if (lunch.opts?.length) apply(s, pick(unlocked(lunch.opts, s.inv), s) ?? lunch.opts[0], 'lunch');
            end = checkEnd(s);
            if (end) { s.end = end; break; }
        }

        // Dr. Wichtig has asked him in (engine_talk.js)
        if (talkCalls(s)) {
            quiet = true;
            apply(s, talkAnswer(s, pick), 'talk');
            end = checkEnd(s);
            if (end) { s.end = end; break; }
        }

        // Mail check as in the engine (per action, 25 in-game minutes apart)
        if (!quiet && s.time - s.lastMail >= 25) {
            const chance = Math.min(0.35, MAIL_BASE * s.diff + s.tickets * 0.04);
            if (Math.random() < chance) {
                s.lastMail = s.time;
                const mp = DB.emails.filter(e => !e.linked && !s.usedMails.has(e.id) && gateOpen(e));
                // An answer that has a reply gets it at once, and the reply is
                // a mail like any other (engine_events.closeEmail).
                for (let mail = mp.length ? rnd(mp) : null; mail;) {
                    s.usedMails.add(mail.id);
                    s.mails++;
                    const av = unlocked(mail.opts ?? [], s.inv);
                    if (!av.length) break;
                    const o = pick(av, s);
                    apply(s, o, 'email');
                    end = checkEnd(s);
                    if (end) break;
                    mail = o.nextEmail ? DB.emails.find(e => e.id === o.nextEmail && gateOpen(e)) : null;
                }
                if (end) { s.end = end; break; }
            }
        }
    }
    return s;
}

// ---------- evaluation ----------
console.log(`Simulation (${lang}): ${DAYS} days per cell, 3 difficulties x 3 player types\n`);
if (VALVES) DIFFS.forEach((d, i) => d.valveReset = VALVES[i]);
// Stat multiplier as in engine_events: formulas only, not identity (mail
// chance, tickets and excuses still go through mult).
const statMult = (s) => s.diff === 1.0 ? NORM_MULT : s.diff;
const musicLines = [];
for (const diff of DIFFS) {
    console.log(`=== ${diff.name} (x${diff.mult}) ===`);
    if (MUSIC) musicLines.push(`=== ${diff.name} ===`);
    for (const strat of STRAT ?? Object.keys(STRATEGIES)) {
        const sum = {};
        const R = { WIN: 0, RAGE: 0, TICKETS: 0, FIRED: 0 };
        const mus = { scenes: 0, tense: 0, flips: 0, bands: [0, 0, 0], drivers: [0, 0, 0], pools: {} };
        let valveA = 0, valveC = 0, mails = 0, calls = 0, events = 0,
            endFl = 0, endAl = 0, endCr = 0, lossTime = [], lazyShare = 0;
        const feel = { hits: 0, felt: 0, high: 0, scenes: 0, peak: 0, close: 0, dull: 0 };
        for (let i = 0; i < DAYS; i++) {
            let rep = {}, ledger = freshFavours();
            for (let k = 0; k < CAREER; k++) { const d = playDay(diff, strat, rep, ledger); rep = d.rep; ledger = NO_CARRY ? freshFavours() : d.f; }
            for (const k of Object.keys(favours.tally)) delete favours.tally[k];
            const s = playDay(diff, strat, rep, ledger);
            for (const [k, n] of Object.entries(favours.tally)) sum[k] = (sum[k] ?? 0) + n;
            R[s.end]++;
            for (const k of ['hits', 'felt', 'high', 'scenes', 'peak']) feel[k] += s.feel[k];
            if (s.end === 'WIN' && s.feel.peak >= 80) feel.close++;
            if (s.feel.peak < 50) feel.dull++;
            if (s.rageUsed) valveA++;
            if (s.chefUsed) valveC++;
            mails += s.mails; calls += s.callsDone; events += s.events;
            if (s.end === 'WIN') { endFl += s.fl; endAl += s.al; endCr += s.cr; }
            else lossTime.push(s.time);
            lazyShare += s.radarBase > 0 ? (s.radarPaid / s.radarBase) : 1;
            mus.scenes += s.music.scenes; mus.tense += s.music.tense; mus.flips += s.music.flips;
            s.music.bands.forEach((n, i) => mus.bands[i] += n);
            s.music.drivers.forEach((n, i) => mus.drivers[i] += n);
            for (const [k, n] of Object.entries(s.music.pools)) mus.pools[k] = (mus.pools[k] ?? 0) + n;
        }
        if (MUSIC) {
            const pc = (n) => `${(100 * n / (mus.scenes || 1)).toFixed(1).padStart(5)}%`;
            const order = ['morning', 'day', 'afternoon', 'tense', 'lunch', 'emergency'];
            musicLines.push(
                `  ${strat.padEnd(8)} tense ${pc(mus.tense)} of ${(mus.scenes / DAYS).toFixed(1)} scenes a day, ` +
                `${(mus.flips / DAYS).toFixed(2)} mood changes a day | rhythm floor ${pc(mus.bands[0])} ` +
                `lower ${pc(mus.bands[1])} upper ${pc(mus.bands[2])} | set by tickets ${pc(mus.drivers[0])} ` +
                `anger ${pc(mus.drivers[1])} radar ${pc(mus.drivers[2])} | ` +
                order.map(k => `${k} ${pc(mus.pools[k] ?? 0)}`).join(' '));
        }
        const wins = R.WIN || 1;
        lossTime.sort((a, b) => a - b);
        const medLoss = lossTime.length ? lossTime[Math.floor(lossTime.length / 2)] : 0;
        const fmt = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
        console.log(
            `  ${strat.padEnd(8)} win ${(100 * R.WIN / DAYS).toFixed(1).padStart(5)}% | ` +
            `Rage ${(100 * R.RAGE / DAYS).toFixed(1).padStart(4)}% Tickets ${(100 * R.TICKETS / DAYS).toFixed(1).padStart(4)}% Fired ${(100 * R.FIRED / DAYS).toFixed(1).padStart(4)}% | ` +
            `valve A/B ${(100 * valveA / DAYS).toFixed(0)}%/${(100 * valveC / DAYS).toFixed(0)}% | ` +
            `avg mails ${(mails / DAYS).toFixed(1)} calls ${(calls / DAYS).toFixed(1)} events ${(events / DAYS).toFixed(1)} | ` +
            `end values on a win L/A/B ${(endFl / wins).toFixed(0)}/${(endAl / wins).toFixed(0)}/${(endCr / wins).toFixed(0)} | ` +
            `radar surcharge x${(lazyShare / DAYS).toFixed(2)} | median loss ${fmt(medLoss)}`
        );
        if (TENSION) console.log(`  ${''.padEnd(8)} tension: ${(feel.hits / DAYS).toFixed(2)} answers of 30+ a day, ${(feel.felt / DAYS).toFixed(1)} of 15+ | highest bar ${(feel.peak / DAYS).toFixed(0)} | scenes with a bar at 60+ ${(100 * feel.high / feel.scenes).toFixed(0)}% | won after 80+ ${(100 * feel.close / DAYS).toFixed(0)}%, never past 50 ${(100 * feel.dull / DAYS).toFixed(0)}%`);
        const per = (k) => ((sum[k] ?? 0) / DAYS).toFixed(2);
        console.log(`  ${''.padEnd(8)} favours earned ${per('owes')} used ${per('used')} | accounts opened ${per('sore')} averted ${per('averted')} suffered ${per('billed')} | portal votes ${per('vote')} rooms ${per('room')} tickets ${per('ticket')}`);
    }
    console.log('');
}
if (MUSIC) {
    console.log(`Music (tense from ${TENSE_ON_AT}, calm again below ${TENSE_OFF_AT}; share of the scenes shown):`);
    for (const line of musicLines) console.log(line);
}
