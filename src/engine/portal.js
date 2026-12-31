/**
 * The company portal (8.2): its rules, without a word of its texts.
 *
 * The house writes about what Müller did. Every article hangs on one scene of
 * the game, and `state.answers` says whether that scene was played, which way
 * and at what minute - so the portal needs no record of its own of what
 * happened. Half an hour after an answer the article stands there in the
 * company's version, and in the hour after that the colleagues write under it
 * how it really was.
 *
 * The words are the pool `portal` (data_portal.js) in both trees; the ids here
 * and there are held together by lint-data. engine_portal.js books, the two
 * simulators play with the same functions (tools/portal-bot.mjs), and
 * intranet_pages.js puts a page together while it is drawn.
 *
 * Nothing in here draws a die: what a day shows follows from the career's turn
 * and the day (turn.js), so a page loaded again has the same survey and the
 * same posts, and the next run has others.
 */
import { CLOSING, PEOPLE, RIVAL } from './favours.js';
import { tellingOf } from './themes.js';
import { dayOf, inOrder, pickOf, shuffled, storyOf } from './turn.js';

export { pickOf };

/** An answer's minutes until the house has written about it. */
export const WRITTEN_AFTER = 35;
/** What the night leaves over stands there when the next day begins. */
const NEXT_MORNING = 8 * 60;
/** Minutes under an article until the first comment, and between two. */
const FIRST_COMMENT = 7, NEXT_COMMENT = 9;

/**
 * The articles: id -> [its picture, the scenes that lead to it]. A scene alone
 * means any of its answers, 'scene/answer' that one only. The pictures are the
 * drawings of assets/img/motifs.
 */
export const NEWS = {
    // the emergencies
    ransom:     ['skull', 'boss_ransomware'],
    ransomAll:  ['screen', 'boss_ransomware_2'],
    fire:       ['fire', 'boss_fire'],
    stream:     ['camera', 'boss_stream'],
    ddos:       ['crowd', 'boss_ddos', 'boss_ddos_1'],
    heat:       ['thermostat', 'boss_heat'],
    purge:      ['drive', 'boss_db_purge'],
    influencer: ['phone', 'boss_tiktok'],
    battery:    ['battery', 'boss_ups_battery'],
    doors:      ['door', 'boss_skynet_lock'],
    steam:      ['machine', 'boss_coffee_crisis'],
    printer:    ['printer', 'boss_printer_rage'],
    tuev:       ['tangle', 'boss_cable_mess'],
    pipe:       ['drip', 'boss_water_leak'],
    speech:     ['stage', 'boss_vga_fail'],
    privacy:    ['folder', 'boss_audit'],
    koi:        ['fish', 'boss_flood'],
    solitaire:  ['cctv', 'boss_demo_fail'],
    tab:        ['webcam', 'boss_ceo_stream_1'],
    rust:       ['puddle', 'boss_water_leak_1'],
    dismissed:  ['mail', 'boss_rogue_ai_1'],
    iso:        ['form', 'boss_audit_surprise_1'],
    locked:     ['lock', 'boss_lockdown_1'],
    warm:       ['heat', 'boss_ac_failure_1'],
    digger:     ['digger', 'boss_excavator_1'],
    books:      ['sheet', 'boss_db_corruption_1'],
    police:     ['police', 'boss_crypto_police_1'],
    parcel:     ['parcel', 'boss_phishing_ceo_1'],
    beans:      ['beans', 'boss_coffee_shortage_1'],
    cert:       ['warning', 'boss_cert_expired'],
    loop:       ['socket', 'boss_broadcast_storm'],
    recall:     ['smartplug', 'boss_recall'],
    generator:  ['lights', 'boss_generator_test'],
    frost:      ['cold', 'boss_frost'],
    cartons:    ['trolley', 'boss_delivery_block'],
    update:     ['floppy', 'boss_selbstlernend'],
    caller:     ['headset', 'boss_falsche_nummer'],
    // the kitchen
    descale:    ['machine', 'cof_descaling_1'],
    strong:     ['bolt', 'cof_entkalken_2a'],
    lastcup:    ['mug', 'cof_entkalken_2b'],
    grinder:    ['tools', 'cof_egon_fix_1'],
    gasket:     ['drip', 'cof_machine_broke_1'],
    xmas:       ['lights', 'cof_advent_july'],
    fund:       ['piggy', 'cof_kaffeekasse_2a'],
    sensor:     ['beans', 'cof_kaffeetrick_schlange/0', 'cof_kaffeetrick_schlange/3'],
    fourteen:   ['machine', 'cof_ceo_maschine_2b'],
    milk:       ['milk', 'cof_milk_2c'],
    sugar:      ['sugar', 'cof_sugar_2b/0'],
    mett:       ['mettigel', 'lunch_mettigel'],
    list:       ['fridge', 'cof_elster_razzia_2b'],
    decaf:      ['sleep', 'cof_deka_1'],
    grounds:    ['mug', 'cof_satz_1'],
    shadow:     ['badge', 'cof_schatten_1'],
    // the server room
    raccoons:   ['raccoon', 'srv_raccoon_2b'],
    odour:      ['mask', 'srv_raccoon_2c'],
    rat:        ['rat', 'srv_rat_cable_2a'],
    rig:        ['smoke', 'srv_mining_2a'],
    cloud:      ['cloud', 'srv_cloud_2a'],
    fans:       ['fan', 'srv_gabi_tipp_2b'],
    rackart:    ['trophy', 'srv_cable_spaghetti_2ab'],
    psu:        ['bolt', 'srv_consultant_fail_2b'],
    capsule:    ['clock', 'srv_kapsel_1'],
    choir:      ['music', 'srv_chor_1'],
    // the corridors
    toner:      ['toner', 'sq_printer_2a'],
    hub:        ['printer', 'sq_printer_2c'],
    carton:     ['parcel', 'sq_moving_box/0'],
    fruit:      ['fruit', 'sq_obstkorb_1'],
    chair:      ['chair', 'sq_boss_chair'],
    vest:       ['extinguisher', 'sq_fire_drill_2a'],
    gate:       ['robot', 'sq_smile_gate_2b'],
    rail:       ['door', 'sq_drafty_door_2a'],
    deskbook:   ['book', 'sq_desk_rise_2c'],
    seats:      ['chair', 'sq_furniture_1'],
    poster:     ['doener', 'rep_chantal_nemesis_1'],
    labels:     ['trolley', 'sq_cable_hunt_2c'],
    foil:       ['wifi', 'sq_alufolie_einkauf'],
    grey:       ['question', 'sq_berater_3'],
    ideas:      ['bulb', 'sq_ideen_1'],
    vibes:      ['heart', 'sq_gruppe_1'],
    // the telephone
    button:     ['warning', 'call_kevin_button_1'],
    bay:        ['parking', 'call_diskret_3'],
    pallet:     ['milk', 'call_fridge_2a'],
    survey:     ['form', 'call_chantal_umfrage'],
    soot:       ['toner', 'call_sekretary_2b'],
    rattle:     ['printer', 'call_printer_noise'],
    smart:      ['robot', 'call_skynet'],
    dial:       ['thermostat', 'call_climate_emergency'],
    arm:        ['screen', 'call_monitor_arm'],
    mother:     ['headset', 'call_mutter_1'],
    payroll:    ['money', 'call_fehler_1'],
    // the lunch hour
    trucks:     ['burger', 'lunch_foodtruck'],
    lunchfire:  ['sandwich', 'lunch_server_fire'],
    sweep:      ['coin', 'lunch_tipp_1'],
    offer:      ['handshake', 'lunch_angebot_1'],
};

/** Every drawing the portal's pages use beside those of the articles. */
export const PAGE_PICS = ['form', 'folder', 'sheet', 'chart', 'headset', 'badge', 'calendar', 'clock', 'mail', 'play', 'bulb', 'wifi',
                          'tray', 'trolley', 'paw', 'question', 'parcel', 'tools', 'binder', 'extinguisher', 'warning', 'heart', 'handshake',
                          'pen', 'fire', 'cloud', 'skull', 'plant', 'trophy', 'eye', 'stage', 'lock', 'password', 'globe', 'coin', 'moon',
                          'cookie', 'phone', 'door', 'bolt', 'burger', 'fish', 'note', 'stone', 'throne', 'key', 'mic',
                          'robot', 'drive', 'drip', 'music', 'parking', 'crowd', 'safe', 'printer', 'floppy'];

/** Somebody's face, or what stands in for one: id of a colleague, or a drawing. */
export const portalFace = (face) => (PEOPLE.includes(face) || face === 'mueller' ? `assets/img/chars/${face}.webp`
    : face === 'halgerd' ? 'assets/img/actions/act_halgerd.webp' : portalPicture(face));
export const portalPicture = (pic) => `assets/img/motifs/${pic}.svg`;

/** scene -> the articles it leads to: [{ id, key }], key null for any answer. */
const FROM_SCENE = {};
for (const [id, [, ...scenes]] of Object.entries(NEWS)) for (const s of scenes) {
    const [ev, key = null] = s.split('/');
    (FROM_SCENE[ev] ??= []).push({ id, key });
}

/** The day and the minute the portal is read at; 0 in the day mode, 1 to 5 in a week. */
export const nowOf = (state) => ({ day: state.week?.active ? state.week.dayIndex ?? 1 : 0, time: state.time ?? NEXT_MORNING });

/**
 * What the house has written so far, the newest first:
 * [{ id, ev, key, day, at }]. An article that would have come after closing
 * time stands there the next morning; an answer without a minute is from a
 * save before 8.1 and counts from eight.
 */
export function newsOf(answers, now) {
    const out = [];
    for (const [ev, a] of Object.entries(answers ?? {})) {
        for (const { id, key } of FROM_SCENE[ev] ?? []) {
            if (key != null && key !== String(a[1])) continue;
            let day = a[0], at = (a[2] ?? NEXT_MORNING) + WRITTEN_AFTER;
            if (at > CLOSING) { day++; at = NEXT_MORNING; }
            if (day < now.day || (day === now.day && at <= now.time)) out.push({ id, ev, key: String(a[1]), day, at });
        }
    }
    // The same article twice is one: the attack on the web page has two scenes.
    const seen = new Set();
    return out.sort((x, y) => y.day - x.day || y.at - x.at || (x.id < y.id ? -1 : 1)).filter(n => !seen.has(n.id) && seen.add(n.id));
}

/** The articles one day brought, whenever they were printed: [article, scene, answer]. For the diary's page (talk.js). */
export const articlesOn = (answers, day) => Object.entries(answers ?? {}).filter(([, a]) => a[0] === day)
    .flatMap(([ev, a]) => (FROM_SCENE[ev] ?? []).filter(({ key }) => key == null || key === String(a[1])).map(({ id }) => [id, ev, a[1]]));

/** How many of an entry's comments stand there: one after the other. */
export function commentsBy(entry, count, now) {
    if (entry.day < now.day) return count;
    const waited = now.time - entry.at - FIRST_COMMENT;
    return waited < 0 ? 0 : Math.min(count, 1 + Math.floor(waited / NEXT_COMMENT));
}

/** Is there an article he has not had before him? For the marks on the doors. */
export const portalNews = (state) => newsOf(state.answers, nowOf(state)).some(n => !(state.portal?.seen ?? []).includes(n.id));

/* ---------- what a day shows ---------- */

/** The stories in five parts, and the minute each part is posted at. */
export const SAGAS = {
    umbrella: [490, 560, 520, 675, 500],
    kitchen:  [545, 630, 710, 580, 610],
    smiles:   [505, 650, 570, 495, 905],
    parcel:   [515, 585, 640, 505, 720],
    beep:     [535, 495, 690, 615, 560],
    clock:    [500, 665, 555, 635, 880],
    goose:     [495, 570, 660, 530, 700],
    bust:      [540, 505, 625, 690, 575],
    holdmusic: [510, 600, 545, 670, 820],
    hole:      [525, 645, 505, 560, 740],
    step:      [555, 515, 680, 600, 850],
    pens:      [500, 580, 650, 540, 765]
};
/** So many of them are told side by side, for five days. */
export const SAGAS_AT_ONCE = 3;
/** A part's name in the pool: they were written for a week. */
export const PARTS = ['mon', 'tue', 'wed', 'thu', 'fri'];
/** The other posts of a day: two from before work, the rest over the hours. */
const POST_TIMES = [434, 466, 598, 742, 838];
/** A flag's minutes until somebody has posted about it. */
const POSTED_AFTER = 30;
/** So many headlines a day has, each for as many hours: the morning's, the one around noon and the afternoon's. */
const HEADLINES = 3, HEADLINE_HOURS = 3;

/**
 * The day's posts so far, the newest first: { saga, part, at } or { i, at }, i
 * the place in the pool's feed. `feed` is that pool; `flagAt` holds the minute
 * of every flag raised today. What comes when follows from the career's turn
 * (turn.js): neither a week nor the run after it tells a post twice.
 */
export function feedOf(feed, { turn, now, flagAt }) {
    const { nth, part } = storyOf(turn, now.day), names = Object.keys(SAGAS), day = dayOf(turn, now.day);
    const out = inOrder(turn, 'saga', names.length, nth * SAGAS_AT_ONCE, SAGAS_AT_ONCE)
        .map(i => ({ saga: names[i], part: PARTS[part], at: SAGAS[names[i]][part] }));
    feed.forEach((p, i) => { if (p.reqStory && flagAt?.[p.reqStory] != null) out.push({ i, at: flagAt[p.reqStory] + POSTED_AFTER }); });
    const general = feed.map((p, i) => (p.reqStory ? -1 : i)).filter(i => i >= 0);
    const today = inOrder(turn, 'feed', general.length, day * POST_TIMES.length, POST_TIMES.length);
    POST_TIMES.forEach((at, n) => out.push({ i: general[today[n]], at: at + pickOf(14, `${turn.seed}/${day}/${n}`) }));
    return out.filter(p => p.at <= now.time).sort((a, b) => b.at - a.at);
}

/** Which survey is asked today, as a place in the pool's list. */
export const surveyOf = (count, turn, day) => inOrder(turn, 'survey', count, dayOf(turn, day))[0];
/** The line over the page: a new one every few hours, and the next day goes on behind the last. */
export const breakingOf = (count, turn, now) => {
    const nth = Math.floor((now.time / 60 - 8) / HEADLINE_HOURS);
    return inOrder(turn, 'news', count, dayOf(turn, now.day) * HEADLINES + Math.min(HEADLINES - 1, Math.max(0, nth)))[0];
};
/** What a list that is kept by theme and telling says in this week, or null. */
export const themeWords = (list, week) => (week?.active && week.theme ? list?.[week.theme.id]?.[tellingOf(week.theme)] ?? null : null);
/** In a theme week the morning's line is about that: its words, or null. `themes` out of the portal's pool. */
export const themeLine = (themes, week, time) => (time < (8 + HEADLINE_HOURS) * 60 ? themeWords(themes, week)?.[week.dayIndex - 1] ?? null : null);
/**
 * While everybody moves, the directory has the wrong rooms, other ones every
 * morning: the place of the person whose room stands there, or null.
 */
export const roomsMixed = (count, week) => (week?.active && week.theme?.id === 'move'
    ? shuffled(count, `${week.theme.seed}/rooms/${week.dayIndex}`) : null);

/** The files behind the HR login: whoever has read all four has earned ach_files. */
export const HR_FILES = ['schnoesel', 'mueller', 'stefan', 'wichtig'];
/** Whom the house has interviewed, and what each may be asked beside the printed questions. */
export const ASKED_TOO = { wichtig: ['boss', 'good', 'bad'], markus: ['good', 'bad'], egon: ['good', 'bad'], chantal: ['good', 'bad'], sabine: ['talk'] };

/* ---------- what he can do there ---------- */

/** What an answer to the survey does, by its place: the honest one, the one they want, the odd one. */
export const VOTE_GIVES = [{ a: -4, b: 3 }, { a: 3, b: -4 }, { l: 3 }];
/** A booked room: how long nobody asks after him, and what it costs. */
export const ROOM_MINUTES = 30, ROOM_TICKETS = 1;
/** A ticket to himself looks like work. */
export const TICKET_GIVES = { tickets: 1, b: -5 };
/** What a nomination does, with the one nominated and with whoever cannot stand it. */
export const NOMINEE_GAIN = 3, NOMINEE_COST = 2;
/** With so many tickets open the forms take nothing more: a form must not end a day. */
export const TICKETS_FULL = 9;

/**
 * What Müller has done on the portal.
 *   votes     day -> [survey's place, answer's place], one a day
 *   nominee   whom he put forward, once a run
 *   room      { id, until }, the room of today
 *   ticket    which ticket he wrote himself today
 *   rated     how many stars the meal got today
 *   asked     the special words he searched for, by id; never what he typed
 *   applied   the jobs in the house he put himself down for, by id
 *   likes     the posts he liked, by their key
 *   seen      the articles he has had before him
 */
export const freshPortal = () => ({ votes: {}, nominee: null, room: null, ticket: null, rated: 0, asked: [], applied: [], likes: [], seen: [] });

/** A stored one made safe: what is missing or broken comes from a fresh one. */
export function mergePortal(saved) {
    const out = freshPortal();
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return out;
    if (saved.votes && typeof saved.votes === 'object' && !Array.isArray(saved.votes)) out.votes = saved.votes;
    if (PEOPLE.includes(saved.nominee)) out.nominee = saved.nominee;
    if (saved.room && Number.isFinite(saved.room.until)) out.room = saved.room;
    if (typeof saved.ticket === 'string') out.ticket = saved.ticket;
    if (Number.isFinite(saved.rated)) out.rated = saved.rated;
    for (const key of ['asked', 'applied', 'likes', 'seen']) if (Array.isArray(saved[key])) out[key] = saved[key].filter(x => typeof x === 'string');
    return out;
}
/** Over a night in the week: what is once a day is new, the rest stays. */
export const portalOvernight = (p) => ({ ...mergePortal(p), room: null, ticket: null, rated: 0 });

/** Is he in a meeting that was never called? */
export const inMeeting = (portal, time) => !!portal?.room && time < portal.room.until;
/** An answer's effect while the room is booked: nobody looks for him, so the radar rests. */
export const meeting = (portal, time, { a, b }) => ({ a, b: b > 0 && inMeeting(portal, time) ? 0 : b });

/** By how much a bar moves without ending the day: a form never fires anybody. */
export const softly = (value, by) => (by > 0 ? Math.max(0, Math.min(by, 99 - value)) : by);
/** Who takes a nomination badly. */
export const rivalOf = (id) => RIVAL[id];
