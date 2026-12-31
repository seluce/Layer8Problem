/**
 * Week simulator for v5.0 balancing (roguelike Monday-Friday run).
 *
 * Plays whole weeks against the real data pools. Shares the exact engine
 * formulas with tools/simulate-day.mjs (kept in sync by hand — change one,
 * check the other):
 *   - fl += l                                 (laziness unscaled)
 *   - al += a > 0 ? ceil(a * mult) : a
 *   - cr += b > 0 ? ceil(b * mult * (1 + fl/200)) : b
 *   - tickets: +1 per started 30 minutes (accrual capped at 16:30), -1 per call
 *   - mail chance per action: min(35%, 15% * mult + 4% * tickets), 25-min cooldown
 *     and none on the way out of an emergency, the lunch break or the meeting;
 *     a reply to an answered mail comes at once, without roll or cooldown
 *   - an excuse costs no time and puts its event back into the pool
 *   - end conditions in engine order: anger, tickets >= 10, 16:30, radar
 *
 * Week rules under test (see DESIGN-4.2-WOCHE.md):
 *   - difficulty = recovery quality: rested / fed up / in need of leave
 *   - day multiplier = base + RAMP * (dayIndex - 1), no Wednesday quirk
 *   - night carry-over: tickets and fl 1:1; al/cr recover by R_al/R_cr,
 *     capped at CAP absolute points, R degrades by WEAR pp per night (floor 10%)
 *   - anger valve and chef warning once per WEEK
 *   - excuses: pool with nightly +1, hard cap = start + 2 (5/4/3)
 *   - morning end-check (death at breakfast is allowed by design)
 *   - daily pool contingents so no pool can be emptied before Friday
 *   - inventory persists (counted, backpack cap 10 like the engine)
 *   - Friday: meeting placeholder (time cost only) when crossing 15:00
 *
 * Morning moods use the REAL distribution of data_moods.js (118 entries):
 * normal 60, aggro/radar/lazy/snack 10 each, tickets/excuse+/excuse- 6 each.
 *
 * Deliberate simplifications (same spirit as the day simulator):
 *   - no reputation encounters, no party/gala, no alcohol specials, no tutorial
 *   - meeting has no content yet: modelled as a 50-minute time cost
 *
 * CALIBRATION V1 FINDINGS (2026-08-08, baked into the defaults below):
 *   1. The ticket economy never nets to zero within a day (+17 accrual ticks
 *      vs ~12 possible calls), so a raw 1:1 overnight carry kills every week
 *      by Tuesday. Relief closes the economy; v2 made it proportional
 *      (ceil(t * 0.25) survives) because a flat subtraction leaves everything
 *      below it free and kills the late-day call incentive. Every four
 *      cleared tickets save one carried; worst carry is ceil(9*0.25)=3,
 *      worst morning +3 = 6 < 10: death at breakfast stays
 *      practically impossible, the edge risk lives in the day itself.
 *   2. Week days must sit BELOW their single-day counterparts: five days at
 *      day-normal intensity compound to 0.77^5 = 27 percent before any
 *      carry-over. Bases 0.75/0.85/0.95 with ramp +0.04/day land the mean of
 *      sensible+casual inside all three target corridors.
 *   Re-measured for 8.1 with mails and excuses as the game has them:
 *   sensible 83 / 63 / 27, casual 29 / 4 / 0 percent. The mean is 56 / 33 / 13,
 *   so the two harder levels sit just below their corridors.
 *
 * Usage: node tools/simulate-week.mjs [weeks per cell, default 600] [--lang=de|en]
 *   --lang=de|en    which data tree to play; both must produce the same numbers
 *   --wear=10       recovery degradation in pp per night (floor 10%)
 *   --cap=45     max absolute recovery points per night and stat (999 = off)
 *   --ramp=0.04     day multiplier ramp per day
 *   --rscale=1.0    scales all recovery rates (calibration knob)
 *   --meeting=50    Friday meeting time cost in minutes (0 = off)
 *   --contscale=1.0 scales the contingent MAX values
 *   --nocontingent  disable daily pool contingents (starvation experiment)
 *   --theme=visit   every week that theme (visit, audit, move, cuts), or `none`.
 *                   Without it as a career has them: every second week, in turns.
 *   --talk=1        a development talk in every week without a theme (0: none).
 *                   Without it in two of three of them.
 */
import { DB, ensure, loadCore, currentLanguage } from '../src/data.js';
import { OPEN_MAX, freshFavours, inTheHouse, overnight, pressed } from '../src/engine/favours.js';
import { favourBot } from './favour-bot.mjs';
import { flee, fledScene, fledSeen, freshLies } from './excuse-bot.mjs';
import { notTwoChats } from '../src/engine/chat.js';
import { portalBot } from './portal-bot.mjs';
import { talkAnswer, talkCalls } from './talk-bot.mjs';
import { freshPortal, meeting, portalOvernight } from '../src/engine/portal.js';
import { CASES, THEMES, THEME_IDS, chatOfDay, guestOf, offeredIn, outcomeOf, themed } from '../src/engine/themes.js';

// The count is read from the arguments that are NOT flags. Straight
// process.argv[2] would parse `--lang=en` as the week count and run NaN weeks.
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

const WEEKS = parseInt(positional[0] ?? '600', 10);
const ARG = (name, def) => {
    const hit = process.argv.find(a => a.startsWith(`--${name}=`));
    return hit ? parseFloat(hit.split('=')[1]) : def;
};
const WEAR      = ARG('wear', 10);      // calibrated v1
const CAP    = ARG('cap', 45);    // calibrated v1
const RAMP      = ARG('ramp', 0.04);    // calibrated v1
const RSCALE    = ARG('rscale', 1.0);
const MEET      = ARG('meeting', 50);
const CONTSCALE = ARG('contscale', 1.0);
const NO_CONT   = process.argv.includes('--nocontingent');
const CAREER    = ARG('career', 0);
const TALKS     = ARG('talk', 2 / 3);
const THEME     = process.argv.find(a => a.startsWith('--theme='))?.slice(8) ?? null;
if (THEME && THEME !== 'none' && !THEMES[THEME]) { console.error(`Unknown theme "${THEME}". Available: none, ${THEME_IDS.join(', ')}`); process.exit(1); }
const ONLY      = process.argv.find(a => a.startsWith('--only='))?.slice(7).split(',') ?? null;
const LEVEL     = ARG('level', 0), STRAT = process.argv.find(a => a.startsWith('--strat='))?.slice(8).split(',') ?? null;
// Overnight ticket relief. Finding from the first runs: the ticket economy
// never nets to zero within a day (+17 accrual ticks vs ~12 possible calls),
// so a raw 1:1 carry is mathematically lethal by Tuesday.
// Default model is PROPORTIONAL (calibration v2): the night shift clears a
// share of the backlog, the rest rounds UP - so no ticket is ever free and
// late-day calls stay worth making (a flat subtraction creates a dead zone
// below the subtraction amount that a system-savvy player would exploit).
//   default            tickets_new = ceil(tickets * NIGHT_KEEP)
//   --nightkeep=0.3    share of the backlog that survives the night
//   --nighttickets=N   flat subtraction instead (kept for comparison runs)
//   --nighthalf        halve, rounded down (comparison)
const NIGHT_KEEP  = ARG('nightkeep', 0.25); // calibrated v2
const NIGHT_T     = ARG('nighttickets', 0);
const NIGHT_T_SET = process.argv.some(a => a.startsWith('--nighttickets='));
const NIGHT_HALF  = process.argv.includes('--nighthalf');
// The idle click of an exhausted contingent (week_idle vector). Knobs kept
// from the 2026-08 starvation experiment that settled a-5 -> a0 and the
// raised caps (old wall: ~12 idle clicks/week for SENSIBLE play).
//   --idlem=20 --idlel=5 --idlea=0   (defaults = live data)
const IDLE_M = ARG('idlem', 20);
const IDLE_L = ARG('idlel', 5);
const IDLE_A = ARG('idlea', 0);
// --bases=0.85,0.95,1.05 overrides the three difficulty base multipliers.
// Calibration finding: five days at day-mode-normal intensity compound to
// ~0.77^5 = 27% before any carry-over — week days must sit BELOW their
// single-day counterparts for the week to land in the target corridors.
const BASES = (() => {
    const hit = process.argv.find(a => a.startsWith('--bases='));
    return hit ? hit.split('=')[1].split(',').map(Number) : null;
})();

const SHIFT_END = 16 * 60 + 30;
const ACTION_POOLS = ['coffee', 'server', 'calls', 'sidequests'];
const MAXC = { coffee: 20, server: 20, calls: 17, sidequests: 26 };
const MINC = 8;

// Calibrated v1 (2026-08-08). Anchor: the mean of sensible and casual
// hits the target corridors 55-65 / 35-45 / 15-25 percent.
// `tier` is engine.difficultyTier() for this level (engine_week.js): 1/2/3 by
// the level CHOSEN, which is what the overnight-tickets morning mood pays out.
// Derived from `base` it was always 1 here, because every week base is below
// 1.1 - so the hard week collected one ticket a bad morning instead of three.
const WDIFFS = [
    { name: 'rested (easy)',      tier: 1, base: 0.75, startTickets: 0, startAl: 0,  valveReset: 30, exStart: 3, rAl: 0.72, rCr: 0.60 },
    { name: 'fed up (medium)',     tier: 2, base: 0.85, startTickets: 1, startAl: 0,  valveReset: 50, exStart: 2, rAl: 0.60, rCr: 0.48 },
    { name: 'in need of leave (hard)', tier: 3, base: 0.95, startTickets: 2, startAl: 10, valveReset: 60, exStart: 1, rAl: 0.42, rCr: 0.30 },
];

const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** engine_events.FOLLOWUP_BY_DAY - keep the two in step. */
const FOLLOWUP_BY_DAY = [0.30, 0.30, 0.35, 0.45, 0.55];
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
const clamp = (lo, v, hi) => Math.max(lo, Math.min(v, hi));

/**
 * The engine clamps every stat to 0..100 where it is written
 * (engine_events.addStat); the simulators did not. A run could therefore bank
 * a reserve the game never grants - days ended at laziness -43 and boss radar
 * -72, states no bar can hold - and every week number measured before 6.4 was
 * taken against a kinder game than the one being played. Adding it costs the
 * casual bot 17 points on a rested week.
 */
const clampStats = (s) => {
    s.fl = clamp(0, s.fl, 100);
    s.al = clamp(0, s.al, 100);
    s.cr = clamp(0, s.cr, 100);
};

// ---------- counted inventory (the engine's backpack, cap 10) ----------
function invNormalCount(s) {
    let n = 0;
    for (const [id, cnt] of s.inv) {
        const db = DB.items[id];
        if (db && !db.quest) n += cnt;
    }
    return n;
}
function grant(s, id) {
    if (!id) return;
    const db = DB.items[id];
    const permanent = db && (db.keep || db.quest);
    if (permanent) { if (!s.inv.has(id)) s.inv.set(id, 1); return; }
    if (invNormalCount(s) >= 10) return;                    // backpack full, item left behind
    s.inv.set(id, (s.inv.get(id) ?? 0) + 1);
}
function consume(s, id) {
    const v = s.inv.get(id);
    if (!v) return;
    if (v <= 1) s.inv.delete(id); else s.inv.set(id, v - 1);
}

function unlocked(opts, s) {
    const shut = favours.shut(s);                           // Egon is taking stock
    return opts.filter(o => {
        if (shut && (o.req || o.rem)) return false;
        if (o.req && !s.inv.has(o.req)) return false;
        if (o.rem && !s.inv.has(o.rem)) return false;
        if (o.checkPool) return false;                      // party special cases
        return true;
    });
}

const lazyMult = (s) => 1 + s.fl / 200;

// ---------- favours and open accounts (rules: src/engine/favours.js) ----------
const favours = favourBot({
    grant, have: (s) => [...s.inv.keys()], lose: consume,
    off: process.argv.includes('--nofavours'), rivals: !process.argv.includes('--norivals'),
    along: !process.argv.includes('--noalong'), only: ONLY, tally: {}
});
// the company portal (rules: src/engine/portal.js)
const portal = portalBot({ answer: favours.answer, off: process.argv.includes('--noportal'), noBoard: process.argv.includes('--noboard'), tally: favours.tally });
if (process.argv.includes('--open3')) Object.assign(OPEN_MAX, { 1: 3, 2: 3, 3: 3 });

// ---------- danger score & strategies (same weights as the day simulator) ----------
function danger(o, s) {
    const a = (o.a ?? 0) > 0 ? Math.ceil(o.a * s.mult) : (o.a ?? 0);
    const bRaw = (o.b ?? 0) > 0 ? Math.ceil(o.b * s.mult * lazyMult(s)) : (o.b ?? 0);
    const wA = s.rageUsed ? 3 : (s.al >= 70 ? 2 : 1);
    const wB = s.chefUsed ? 3 : (s.cr >= 70 ? 2.5 : 2);
    return a * wA + bRaw * wB + (o.l ?? 0) * 0.6 + (o.m ?? 0) * 0.05;
}

const pickReason = (opts, s) => opts.reduce((a, b) => danger(a, s) <= danger(b, s) ? a : b);
const pickCasual = (opts, s) => {
    if (opts.length <= 1) return opts[0];
    const sorted = [...opts].sort((x, y) => danger(x, s) - danger(y, s));
    const rest = sorted.slice(0, -1);
    return rest[Math.floor(Math.random() * rest.length)];
};

const STRATEGIES = {
    // The calibration anchors from the day simulator:
    sensible:    pickReason,
    casual: pickCasual,

    // Thesis 6 (snowball): a casual who saves items until Thursday/Friday ...
    hoarder: (opts, s) => {
        if (s.dayIndex >= 4) return STRATEGIES.spender(opts, s);
        const noRem = opts.filter(o => !o.rem);
        return pickCasual(noRem.length ? noRem : opts, s);
    },
    // ... versus a casual who spends items the moment an option allows it.
    spender: (opts, s) => {
        const rem = opts.filter(o => o.rem);
        if (rem.length) return pickReason(rem, s);
        return pickCasual(opts, s);
    },

    // Thesis 2/3 (starvation): hammers the coffee button all week.
    coffeeAddict: pickCasual,
};

function actionFor(strat, s) {
    if (s.tickets >= (strat === 'sensible' ? 5 : 6)) return 'calls';
    if (strat === 'coffeeAddict') return 'coffee';
    if ((strat === 'sensible' || strat === 'casual' || strat === 'hoarder' || strat === 'spender') && s.al >= 70) return 'coffee';
    return rnd(ACTION_POOLS);
}

// ---------- applying effects (the exact engine formulas) ----------
function apply(s, o, poolType) {
    const m = o.m ?? 0, l = o.l ?? 0, a = o.a ?? 0, b = o.b ?? 0;

    if (poolType === 'calls') s.tickets = Math.max(0, s.tickets - 1);

    // The weekly meeting grants no tickets - compulsory, unanswerable and of a
    // length nobody can read off the screen. Mirrors the exemption in
    // engine_events.resolveTerminal(); the two formulas are a copy of each
    // other on purpose, so a change here has to be made there as well.
    // And neither does the development talk (talk-bot.mjs).
    if (poolType !== 'meeting' && poolType !== 'talk') {
        const oldChunk = Math.floor(s.time / 30);
        const capped = Math.min(s.time + m, SHIFT_END);
        s.tickets += Math.max(0, Math.floor(capped / 30) - oldChunk);
    }
    const { a: aEff, b: bEff } = meeting(s.portal, s.time, themed(s.theme, poolType, s.time, pressed(s.f, s.time, {
        a: a > 0 ? Math.ceil(a * s.mult) : a, b: b > 0 ? Math.ceil(b * s.mult * lazyMult(s)) : b
    })));
    s.time += m;

    s.fl += l;
    s.al += aEff;
    s.cr += bEff;
    clampStats(s);
    favours.answer(s, o.rep, s.tier);

    if (o.next) { s.flags.set(o.next, s.dayIndex); s.flagAt.set(o.next, s.time); }
    if (o.loot) grant(s, o.loot);
    if (o.rem) consume(s, o.rem);
}

function playNodes(s, ev, pick) {
    let node = ev.nodes[ev.startNode];
    for (let depth = 0; depth < 8 && node; depth++) {
        const av = unlocked(node.opts ?? [], s).filter(o => !ev.theme || offeredIn(s.theme, ev, o));
        let opt = pick(av.length ? av : node.opts, s);
        if (!opt) return;
        // whoever has read the hints knows who the visitor was
        if (ev.theme === 'visit' && s.sensible) opt = av.find(o => o.next === `${guestOf(s.theme)}_right`) ?? opt;
        const res = ev.results?.[ev.theme ? outcomeOf(s.theme, ev, opt.next) : opt.next];
        if (res) { apply(s, res, s.currentPool); return; }
        node = ev.nodes[opt.next];
    }
}

// ---------- end conditions in engine order, valves are WEEKLY ----------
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

// ---------- morning: real mood distribution, then the morning end-check ----------
function morning(s, cfg) {
    const roll = Math.random() * 118;
    const moodVal = Math.round(15 * s.mult);
    if (roll < 10) s.al += moodVal;                                        // aggro
    else if (roll < 20) s.cr += moodVal;                                   // radar
    else if (roll < 30) { s.fl += moodVal; s.time += 30; s.tickets += 1; } // lazy
    else if (roll < 40) grant(s, rnd(['energy', 'donut', 'sandwich', 'chocolate'])); // snack
    else if (roll < 46) {                                                  // tickets overnight
        s.tickets += cfg.tier;                 // engine: difficultyTier(), 1/2/3
    }
    else if (roll < 52) {                                                  // excuse_minus
        if (s.excusesLeft > 0) s.excusesLeft--;
        else s.cr += moodVal;
    }
    else if (roll < 58) {                                                  // excuse_plus, capped
        s.excusesLeft = Math.min(s.excusesLeft + 1, s.exCap);
    }
    // else: normal (60/118)
    clampStats(s);
    return checkEnd(s);                                                    // death at breakfast
}

// ---------- night carry-over ----------
function night(s, cfg, nightIndex) {
    const rAl = Math.max(0.10, cfg.rAl * RSCALE - WEAR / 100 * (nightIndex - 1));
    const rCr = Math.max(0.10, cfg.rCr * RSCALE - WEAR / 100 * (nightIndex - 1));
    s.al = Math.max(0, s.al - Math.min(s.al * rAl, CAP));
    s.cr = Math.max(0, s.cr - Math.min(s.cr * rCr, CAP));
    if (s.excusesLeft >= s.exCap) s.wastedRegen++;
    s.excusesLeft = Math.min(s.excusesLeft + 1, s.exCap);
    if (NIGHT_HALF) s.tickets = Math.floor(s.tickets / 2);
    else if (NIGHT_T_SET) s.tickets = Math.max(0, s.tickets - NIGHT_T);
    else s.tickets = Math.ceil(s.tickets * NIGHT_KEEP);
    s.carriedTickets.push(s.tickets);
}

/** engine_events.encounterEligible: both gates, where both are written. */
function encounterOpen(e, s) {
    if (e.reqStory && !(s.flags.has(e.reqStory) && !(e.blockStory && s.flags.has(e.blockStory))
        && (e.reqStoryAge == null || s.dayIndex - s.flags.get(e.reqStory) >= e.reqStoryAge)
        && (e.reqWeekDayMin == null || s.dayIndex >= e.reqWeekDayMin))) return false;
    for (const [who, at] of Object.entries(e.reqRep ?? {})) {
        const v = s.rep[who] ?? 0;
        if (at > 0 ? v < at : v > at) return false;
    }
    return !!(e.reqStory || e.reqRep);
}

// ---------- one workday inside the week ----------
function playWeekDay(s, cfg, strat, dayIndex) {
    const pick = (opts, st) => STRATEGIES[strat](opts, st) ?? opts[0];
    s.dayIndex = dayIndex;
    s.mult = cfg.base + RAMP * (dayIndex - 1);
    s.time = 8 * 60;
    s.lunchDone = false;
    s.chatLast = false;
    s.flagAt = new Map();                 // today's flags alone, as in the engine
    s.meetingDone = dayIndex !== 5 || MEET <= 0;
    s.talkDay = dayIndex === 2 && s.talkWeek;
    s.lastMail = -999;

    // Daily contingents from the remaining pool depth
    const cont = {};
    for (const p of ACTION_POOLS) {
        const rest = DB[p].filter(e => !s.used.has(e.id) && !e.webOnly && !e.theme).length;
        if (rest === 0) s.poolEmptySeen = true;
        cont[p] = NO_CONT ? Infinity
            : clamp(MINC, Math.ceil(rest / (6 - dayIndex) * 1.3), Math.round(MAXC[p] * CONTSCALE));
    }

    let end = morning(s, cfg);
    if (!end) { favours.morning(s); clampStats(s); end = checkEnd(s); }
    if (end) { s.morningDeath = true; return end; }

    while (true) {
        favours.idle(s, s.tier, dayIndex === 5);
        portal.idle(s, s.tier, strat === 'sensible');
        clampStats(s);
        const action = actionFor(strat, s);

        // Boss chance from 9:00 onwards (weekly usedIDs may thin the pool out)
        let ev = null, poolType = action;
        if (s.time > 540 && Math.random() < 0.05) {
            const bp = DB.bossfights.filter(e => !s.used.has(e.id));
            if (bp.length) { ev = rnd(bp); poolType = 'boss'; }
        }

        // A colleague gets in the way (engine_events.trigger, 10%): the only
        // events that ask how somebody feels about Müller.
        if (!ev && Math.random() < 0.10) {
            const ok = inTheHouse(s.f, s.time, DB.reputation.filter(e => !s.used.has(e.id) && encounterOpen(e, s)));
            if (ok.length) {
                const st = ok.filter(e => e.reqStory), ba = ok.filter(e => !e.reqStory);
                ev = fledScene(ok, s) ?? (st.length && Math.random() < FOLLOWUP_BY_DAY[s.dayIndex - 1] ? rnd(st) : ba.length ? rnd(ba) : rnd(ok));
                poolType = 'rep'; s.met++;
            }
        }

        if (!ev) {
            // Mirrors engine_events.storyGateOpen: flag set, old enough,
            // late enough in the week (Dreiteiler predicates), not ended.
            const gateOpen = (e) => !e.theme &&
                (!e.hours || (s.time >= e.hours[0] && s.time < e.hours[1])) &&
                !(e.blockStory && s.flags.has(e.blockStory)) &&
                (!e.reqStory || s.flags.has(e.reqStory)) &&
                (e.reqStoryAge == null || s.dayIndex - (s.flags.get(e.reqStory) ?? 99) >= e.reqStoryAge) &&
                (e.reqWeekDayMin == null || s.dayIndex >= e.reqWeekDayMin);
            const open = DB[action].filter(e => !s.used.has(e.id) && gateOpen(e) && !e.webOnly);
            const here = action === 'calls' ? open : inTheHouse(s.f, s.time, open);
            const pool = action === 'sidequests' ? notTwoChats(here, s.chatLast) : here;
            // what the week is about comes on the day's first errand (engine_themes.themeChat)
            const due = s.theme && action === 'sidequests' ? chatOfDay(s.theme, dayIndex) : null;
            const chat = due && !s.used.has(due) ? DB.sidequests.find(e => e.id === due) : null;
            if (cont[action] <= 0 || (!pool.length && !chat)) {
                // Contingent used up or pool dry: the week_idle fallback (time passes)
                s.starveClicks++;
                apply(s, { m: IDLE_M, l: IDLE_L, a: IDLE_A }, 'fallback');
                end = checkEnd(s);
                if (end) return end;
                continue;
            }
            cont[action]--;
            const fu = pool.filter(e => e.reqStory);
            const base = pool.filter(e => !e.reqStory);
            // engine: FOLLOWUP_BY_DAY, the week leans towards its open threads
            // as it runs out of days. Unseen events are preferred too
            // (engine.preferUnseen), which a single week cannot model - the
            // archive is a career, and a week here starts from nothing.
            ev = chat ?? dueFollowUp(pool, s) ?? fledScene(pool, s)
               ?? ((fu.length && Math.random() < FOLLOWUP_BY_DAY[s.dayIndex - 1]) ? rnd(fu)
               : (base.length ? rnd(base) : rnd(fu)));
            if (action === 'sidequests') s.chatLast = ev.kind === 'phone';
        }

        s.used.add(ev.id);
        fledSeen(s, ev.id);
        s.events++;
        s.currentPool = poolType;

        // Excuse: a thinking player escapes an event whose best answer is still bad
        const canExcuse = s.excusesLeft > 0 && poolType !== 'boss' && strat !== 'coffeeAddict';
        let ran = null;
        if (canExcuse && ev.opts?.length) {
            const avX = unlocked(ev.opts, s);
            const best = Math.min(...(avX.length ? avX : ev.opts).map(o => danger(o, s)));
            // it costs the minutes of what he claimed, and the event may come again (tools/excuse-bot.mjs)
            if (best >= 25) { ran = flee(s, ev, strat === 'sensible'); s.excusesSpent++; s.events--; }
        }

        if (ran) apply(s, ran, 'excuse');
        else if (ev.nodes) playNodes(s, ev, pick);
        else if (ev.opts?.length) {
            const av = unlocked(ev.opts, s);
            let o = pick(av.length ? av : ev.opts, s);
            // Egon has it with him: the answer without its item
            if (favours.usable(s, 'egon')) {
                const q = pickReason(ev.opts.map(x => x.req || x.rem ? { ...x, req: undefined, rem: undefined } : x), s);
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

        end = checkEnd(s);
        if (end) return end;

        // Whoever goes on from here into the lunch break or the meeting, or
        // comes out of an emergency, gets no mail (engine_events.checkRandomEmail)
        let quiet = poolType === 'boss';

        // Lunch break when passing 12:00 (weekly used-filter, see design 6.3)
        if (!s.lunchDone && s.time >= 720) {
            quiet = true;
            s.lunchDone = true;
            const served = DB.lunch.filter(e => !e.weekDay || e.weekDay === s.dayIndex);
            const lp = served.filter(e => !s.used.has(e.id));
            // a continuation the player is owed comes first (engine_events.triggerLunch)
            const owed = dueFollowUp(lp.filter(e => !e.reqStoryAge || s.dayIndex - (s.flags.get(e.reqStory) ?? 99) >= e.reqStoryAge), s);
            const lunch = owed ?? (lp.length ? rnd(lp) : rnd(served));
            s.used.add(lunch.id);
            if (lunch.opts?.length) {
                const av = unlocked(lunch.opts, s);
                apply(s, pick(av.length ? av : lunch.opts, s), 'lunch');
            }
            end = checkEnd(s);
            if (end) return end;
        }

        // Dr. Wichtig has asked him in (engine_talk.js)
        if (talkCalls(s)) {
            quiet = true;
            apply(s, talkAnswer(s, pick), 'talk');
            end = checkEnd(s);
            if (end) return end;
        }

        // Friday meeting when passing 15:00 (content placeholder: time cost only)
        if (!s.meetingDone && s.time >= 15 * 60) {
            quiet = true;
            s.meetingDone = true;
            apply(s, { m: MEET }, 'meeting');
            end = checkEnd(s);
            if (end) return end;
        }

        // Mail check as in the engine (per action, 25 in-game minutes apart)
        if (!quiet && s.time - s.lastMail >= 25) {
            const chance = Math.min(0.35, 0.15 * s.mult + s.tickets * 0.04);
            if (Math.random() < chance) {
                s.lastMail = s.time;
                // the mail draw asks the story gate too; a mail has no reqStory
                const mailOpen = (e) => !(e.blockStory && s.flags.has(e.blockStory));
                let mp = DB.emails.filter(e => !e.linked && !s.usedMails.has(e.id) && mailOpen(e));
                if (!mp.length) {                       // engine: exhausted set clears
                    s.usedMails.clear();
                    mp = DB.emails.filter(e => !e.linked && mailOpen(e));
                }
                // An answer that has a reply gets it at once, and the reply is
                // a mail like any other (engine_events.closeEmail). 63 of the
                // mails, 39% of the pool, come this way alone.
                for (let mail = rnd(mp); mail;) {
                    s.usedMails.add(mail.id);
                    s.mails++;
                    const av = unlocked(mail.opts ?? [], s);
                    if (!av.length) break;
                    const o = pickReason === STRATEGIES[strat] ? pickReason(av, s) : pick(av, s);
                    apply(s, o, 'email');
                    end = checkEnd(s);
                    if (end) return end;
                    mail = o.nextEmail ? DB.emails.find(e => e.id === o.nextEmail && mailOpen(e)) : null;
                }
            }
        }
    }
}

// ---------- one full week ----------
/** The theme of the n-th week: every second one has one, in turns, from anywhere in its cases. */
const any = (n) => Math.floor(Math.random() * n);
function themeOf(n) {
    const id = THEME ?? (n % 2 ? THEME_IDS[(n >> 1) % THEME_IDS.length] : 'none');
    return id === 'none' ? null : { id, nth: any(8), from: any(2 * CASES), career: any(1e9), seed: any(1e9) };
}
function playWeek(cfg, strat, rep = {}, n = 0) {
    const s = {
        theme: themeOf(n), sensible: strat === 'sensible', talkWeek: false,
        rep: { ...rep }, f: freshFavours(), tier: cfg.tier, met: 0,
        valveReset: cfg.valveReset, exCap: cfg.exStart + 2,
        fl: 0, al: cfg.startAl, cr: 0, tickets: cfg.startTickets,
        excusesLeft: cfg.exStart, ...freshLies(), portal: freshPortal(), board: portal.freshBoard(),
        rageUsed: false, chefUsed: false,
        flags: new Map(), used: new Set(), usedMails: new Set(),   // flag -> dayIndex, mirrors setStoryFlag
        inv: new Map(), mails: 0,
        events: 0, excusesSpent: 0, wastedRegen: 0, starveClicks: 0,
        carriedTickets: [], morningDeath: false, poolEmptySeen: false,
        disasterEvening: false, mult: cfg.base, dayIndex: 1,
        time: 8 * 60, currentPool: '',
    };
    s.talkWeek = !s.theme && Math.random() < TALKS;

    for (let day = 1; day <= 5; day++) {
        const end = playWeekDay(s, cfg, strat, day);
        if (end !== 'WIN') return { ...summarize(s), outcome: end, failDay: day };
        if (s.al >= 85) s.disasterEvening = true;
        if (day < 5) { night(s, cfg, day); s.f = overnight(s.f); s.portal = portalOvernight(s.portal); }
    }
    return { ...summarize(s), outcome: 'WIN', failDay: 0 };
}

function summarize(s) {
    return {
        morningDeath: s.morningDeath, poolEmptySeen: s.poolEmptySeen,
        starveClicks: s.starveClicks, events: s.events, mails: s.mails,
        excusesSpent: s.excusesSpent, wastedRegen: s.wastedRegen,
        carriedAvg: s.carriedTickets.length
            ? s.carriedTickets.reduce((a, b) => a + b, 0) / s.carriedTickets.length : 0,
        lazyFr: s.dayIndex === 5 ? 1 + s.fl / 200 : null,
        disasterEvening: s.disasterEvening, rep: s.rep, met: s.met,
    };
}

// ---------- evaluation ----------
if (BASES) WDIFFS.forEach((d, i) => d.base = BASES[i]);
console.log(`Week simulation (${lang}): ${WEEKS} weeks per cell | wear=${WEAR}pp cap=${CAP} ramp=${RAMP} rscale=${RSCALE} meeting=${MEET}min` +
    (THEME ? ` | theme=${THEME}` : '') + (NO_CONT ? " | QUOTAS OFF" : ` | contscale=${CONTSCALE}`) + (NIGHT_HALF ? " | night=halved" : NIGHT_T_SET ? ` | nighttickets=${NIGHT_T}` : ` | nightkeep=${NIGHT_KEEP}`) + '\n');

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
for (const cfg of WDIFFS) {
    if (LEVEL && cfg.tier !== LEVEL) continue;
    console.log(`=== ${cfg.name} (Basis x${cfg.base}, Fr x${(cfg.base + RAMP * 4).toFixed(2)}) ===`);
    for (const strat of STRAT ?? Object.keys(STRATEGIES)) {
        const R = { WIN: 0, RAGE: 0, TICKETS: 0, FIRED: 0 };
        const byDay = [0, 0, 0, 0, 0];
        const sum = {}; let met = 0;
        let morningDeaths = 0, poolEmpty = 0, starve = 0, events = 0, mails = 0,
            exSpent = 0, wasted = 0, carried = 0, carriedN = 0,
            lazySum = 0, lazyN = 0,
            disWeeks = 0, disWins = 0, bestDaySum = 0;
        for (let i = 0; i < WEEKS; i++) {
            let rep = {};
            for (let k = 0; k < CAREER; k++) rep = playWeek(cfg, strat, rep).rep;
            if (i === 0) for (const k of Object.keys(favours.tally)) delete favours.tally[k];
            const before = CAREER ? { ...favours.tally } : null;
            const w = playWeek(cfg, strat, rep, i);
            for (const k of Object.keys(favours.tally)) sum[k] = (sum[k] ?? 0) + favours.tally[k] - (before?.[k] ?? 0);
            if (!CAREER) for (const k of Object.keys(favours.tally)) delete favours.tally[k];
            met += w.met;
            R[w.outcome]++;
            if (w.failDay) byDay[w.failDay - 1]++;
            bestDaySum += w.failDay ? w.failDay - 1 : 5;
            if (w.morningDeath) morningDeaths++;
            if (w.poolEmptySeen) poolEmpty++;
            starve += w.starveClicks; events += w.events; mails += w.mails;
            exSpent += w.excusesSpent; wasted += w.wastedRegen;
            if (w.carriedAvg) { carried += w.carriedAvg; carriedN++; }
            if (w.lazyFr) { lazySum += w.lazyFr; lazyN++; }
            if (w.disasterEvening) { disWeeks++; if (w.outcome === 'WIN') disWins++; }
        }
        const pct = (n) => (100 * n / WEEKS).toFixed(1).padStart(5);
        const dayStr = byDay.map((n, i) => `${DAY_NAMES[i]} ${(100 * n / WEEKS).toFixed(0)}%`).join(' ');
        console.log(
            `  ${strat.padEnd(12)} week ${pct(R.WIN)}% | deaths: ${dayStr} (morning ${(100 * morningDeaths / WEEKS).toFixed(1)}%) | ` +
            `Rage ${pct(R.RAGE)}% Tickets ${pct(R.TICKETS)}% Chef ${pct(R.FIRED)}%`);
        console.log(
            `  ${''.padEnd(12)} avg day ${(bestDaySum / WEEKS).toFixed(2)} | avg ticket carry ${carriedN ? (carried / carriedN).toFixed(1) : '-'} | ` +
            `avg excuses ${(exSpent / WEEKS).toFixed(1)} (wasted ${(wasted / WEEKS).toFixed(1)}) | ` +
            `lazy Fri x${lazyN ? (lazySum / lazyN).toFixed(2) : '-'} | mails ${(mails / WEEKS).toFixed(1)}/wk | idle ${(starve / WEEKS).toFixed(1)}/wk | ` +
            `pool empty before Fri ${(100 * poolEmpty / WEEKS).toFixed(1)}% | win after a crisis evening ${disWeeks ? (100 * disWins / disWeeks).toFixed(0) : '-'}% (n=${disWeeks})`);
        const per = (k) => ((sum[k] ?? 0) / WEEKS).toFixed(1);
        console.log(`  ${''.padEnd(12)} favours earned ${per('owes')} used ${per('used')} (with a friend ${per('along')}) lost ${per('lost')} | accounts opened ${per('sore')} ` +
            `settled ${per('settled')} averted ${per('averted')} suffered ${per('billed')} | encounters ${(met / WEEKS).toFixed(1)}`);
    }
    console.log('');
}
