/**
 * The noticeboard (8.2): its rules, without a word of its texts.
 *
 * The company portal writes about the day in the company's version; the board
 * is where everybody else does. Whoever was there pins something up an hour
 * later, others tape an answer over it, and Müller can write one himself. The
 * words are the pool `board` (data_board.js) in both trees, and lint-data
 * holds the ids there and here together.
 *
 * As on the portal nothing draws a die: which notes hang on a day follows from
 * the career's turn (turn.js), the day and `state.answers`. A page loaded again
 * shows the same wall, a later look finds it as it was, with what has come
 * since, and the next run has other notes.
 *
 * engine_board.js books, components/BoardView.svelte draws, and both
 * simulators play it through tools/portal-bot.mjs.
 */
import { CLOSING } from './favours.js';
import { nowOf } from './portal.js';
import { tellingOf } from './themes.js';
import { NOTES_UP, dayOf, inOrder, noteOf, storyOf } from './turn.js';

/** An answer's minutes until somebody has pinned a note about it. */
export const PINNED_AFTER = 55;
/** What the night leaves over hangs there when the next day begins. */
const NEXT_MORNING = 8 * 60;

/**
 * Who reacts to what: note -> the scenes behind it. A scene alone means any of
 * its answers, 'scene/answer' that one only. The portal writes about other
 * scenes (NEWS in portal.js); what stands in both would be told twice.
 */
export const HUNG = {
    // the kitchen
    board_vinegar:      ['cof_entkalken/2'],
    board_instant:      ['cof_entkalken/1'],
    board_dancer:       ['cof_dance_1/0', 'cof_dance_1/1'],
    board_sprinkles:    ['cof_dance_1/2'],
    board_beans:        ['cof_empty_1/1'],
    board_kick:         ['cof_empty_1/2'],
    board_milk_gone:    ['cof_milk_1/0'],
    board_milk_floor:   ['cof_milk_1/1'],
    board_table_fixed:  ['cof_table_1/0'],
    board_coaster:      ['cof_table_1/1'],
    board_table_down:   ['cof_table_1/2'],
    board_cake_all:     ['cof_birthday_cake_1/2'],
    board_choc_gone:    ['cof_swiss_choc_1/0'],
    board_choc_all:     ['cof_swiss_choc_1/1'],
    board_pastrami:     ['cof_stolen_sandwich_1/0'],
    board_bread:        ['cof_stolen_sandwich_1/1'],
    board_fridge:       ['cof_mold_1/0'],
    board_feeding:      ['cof_mold_1/1'],
    board_confession:   ['cof_spill_1/1'],
    board_warning:      ['cof_spill_1/2'],
    board_camera:       ['cof_kaffeekasse/2'],
    board_piggy:        ['cof_kaffeekasse/0', 'cof_kaffeekasse/3'],
    board_last_sip:     ['cof_falle_letzte_tasse/1'],
    board_my_mug:       ['cof_tasse_1/1'],
    board_canapes:      ['cof_catering_1/1'],
    board_lift_dent:    ['cof_elevator_stuck_1/0'],
    board_lift_lunch:   ['cof_elevator_stuck_1/1'],
    board_lift_pitch:   ['cof_elevator_stuck_1/2'],
    board_slapped:      ['cof_grinder_1/0'],
    board_queue:        ['cof_grinder_1/1'],
    // the corridors
    board_meetingpoint: ['sq_kopierer_karton/0'],
    board_vibes:        ['sq_lichterkette/0'],
    board_phoenix:      ['sq_raum_phoenix/0'],
    board_audit:        ['sq_gemba_walk/0'],
    board_wiki:         ['sq_phone_kevin_voice/end_listen'],
    board_orgone_tray:  ['sq_orgone_parcel/2'],
    board_emergency:    ['sq_toilet_1/1'],
    board_sighting:     ['sq_toilet_1/2'],
    board_last_piece:   ['sq_cake_1/0'],
    board_cream:        ['sq_cake_1/1'],
    board_locusts:      ['sq_cake_1/2'],
    board_lucky_mouse:  ['sq_investigation/0'],
    board_barking:      ['sq_investigation/1'],
    board_crate:        ['sq_loot_crate_1'],
    board_scrap:        ['sq_chair_1/0'],
    board_wheels:       ['sq_chair_1/1'],
    board_tango:        ['sq_sad_manager/0'],
    board_wasp:         ['sq_fresh_air/1'],
    board_dog:          ['sq_dog_found_1/0'],
    board_taped_car:    ['sq_parking_1/1'],
    board_not_nice:     ['sq_parking_1/2'],
    board_mouse:        ['sq_sleeping_guard_1/1'],
    board_which_alarm:  ['sq_sleeping_guard_1/2'],
    board_carried:      ['sq_package_help/0'],
    board_other_end:    ['sq_loose_cable/0'],
    board_carpet:       ['sq_loose_cable/2'],
    // the server room
    board_egon_deal:    ['srv_egon_deal/1'],
    board_deputy:       ['srv_tool_desk/0'],
    board_shoe:         ['srv_tool_desk/2'],
    board_beep:         ['srv_usv_beep/0'],
    board_silence:      ['srv_usv_beep/2'],
    board_raccoon:      ['srv_raccoon_1/0'],
    board_cave:         ['srv_sleep_1/0'],
    board_techno:       ['srv_disco_led_1/0'],
    board_bucket:       ['srv_leak_1/1'],
    // the lunch hour
    board_sample:       ['lunch_fridge_thief/0'],
    board_culture:      ['lunch_tupper_gamble/2'],
    board_cod:          ['lunch_fish_microwave/2'],
    board_chicken:      ['lunch_microwave_queue'],
    board_chili:        ['lunch_chili_war/2'],
    board_gym:          ['lunch_gym/0'],
    board_page_214:     ['lunch_rooftop/1'],
    board_garage:       ['lunch_sleep_car/0'],
    board_walnut:       ['lunch_kicker_bros/0'],
    board_ten_nil:      ['lunch_kicker_bros/1'],
    board_low_e:        ['lunch_throat_singing/0']
};

/** The notes he can write himself, by what they are: honest, polite or odd. One a day. */
export const OWN = {
    honest: ['own_passwords', 'own_restart', 'own_printer', 'own_corridor', 'own_ticket',
             'own_under_desk', 'own_take_back', 'own_update', 'own_shared_screen', 'own_lunch'],
    polite: ['own_window', 'own_figures', 'own_tip', 'own_green', 'own_patience',
             'own_walk_by', 'own_report', 'own_welcome', 'own_vision', 'own_praise'],
    odd:    ['own_enter', 'own_evening', 'own_swap', 'own_haiku', 'own_hubert',
             'own_lonely_plug', 'own_riddle', 'own_forecast', 'own_museum', 'own_dictionary']
};
/** What a note of his own does: the honest one lets off steam, the polite one pleases, the odd one is fun. */
export const OWN_GIVES = { honest: { a: -3, b: 3 }, polite: { a: 3, b: -3 }, odd: { a: -1, l: 2 } };
/** The two answers under it, in minutes after he pinned it up. */
const OWN_ANSWERED = [35, 130];

/** The lists with an empty line: one a day. His own name, somebody else's, and the third idea. */
export const LISTS = ['list_cake', 'list_move', 'list_tennis', 'list_firstaid', 'list_lottery', 'list_outing',
    'list_coffee_duty', 'list_room_name', 'list_blood', 'list_chess', 'list_talent', 'list_station', 'list_dish', 'list_bike',
    'list_film', 'list_drill', 'list_jubilee', 'list_tools', 'list_chair_race', 'list_first_names'];
export const LIST_GIVES = [{ b: -1 }, { a: -1, l: 1 }, { a: -2, b: 2 }];
const LIST_ANSWERED = 65;

/** The notes with slips to tear off: one slip a day, whichever note it is on. */
export const SLIPS = ['board_shredder', 'board_chair', 'board_tango', 'board_english', 'board_desk', 'board_fax',
    'board_haircut', 'board_walkies', 'board_compliments', 'board_fractions'];
export const SLIP_GIVES = { a: -1 };
const SLIP_ANSWERED = 80;

/** A quarrel in five parts, one at a time: the note, then an answer more every day. */
export const SAGAS = ['saga_ban', 'saga_heating', 'saga_spoons', 'saga_chair', 'saga_biscuits', 'saga_quietly'];

/**
 * A theme week (themes.js) has a note of its own every other day: three in one
 * telling, three in the other. By theme, in the order of their days.
 */
export const THEMED = {
    visit: ['theme_visit_greeting', 'theme_visit_bet', 'theme_visit_card', 'theme_visit_wording', 'theme_visit_badge', 'theme_visit_handshake'],
    audit: ['theme_audit_punch', 'theme_audit_weich', 'theme_audit_gift', 'theme_audit_leaflet', 'theme_audit_pencil', 'theme_audit_wanted'],
    move:  ['theme_move_kitchen', 'theme_move_found', 'theme_move_swap', 'theme_move_labels', 'theme_move_man', 'theme_move_clock'],
    cuts:  ['theme_cuts_light', 'theme_cuts_coffee', 'theme_cuts_piggy', 'theme_cuts_leaflet', 'theme_cuts_mouse', 'theme_cuts_answer'],
};
/** The one of today, or null. */
export const themedNote = (week) => (week?.active && week.theme ? THEMED[week.theme.id]?.[tellingOf(week.theme) * 3 + Math.floor((week.dayIndex - 1) / 2)] ?? null : null);

/** What hangs there without a reason of the day's. A note on none of these lists never hangs. */
export const GENERAL = `
    gala_rumour yoghurt quantum sleep shredder paperless biohazard parking band plant printer_poem lost_mug
    ergonomics chair press_moor survey microwave carpool language found_key quiet cactus door_button
    guest_wifi collection silence_room back_course english desk fax
    lift_music silent_lunch stairs_light whiteboard third_chair bicycle speech the_data
    ladder teeth pen_chain headlights revolving cheesecake haircut crossword same_to_you stools
    wet_paint bet walkies typewriter robot manfred cleaning accident teabag font quince finnish
    noon_person night_shift inventor compliments bell time_course tie fractions open_door kind_soul
    computer twins canteen_hours fire_test password_dog long_corridor
`.trim().split(/\s+/).map(id => `board_${id}`);

/** So many general notes hang at least (NOTES_UP when nothing has happened), and so many reactions fit on the wall. */
const GENERAL_LEAST = 4, HUNG_MOST = 6;
/** From this minute on the colleagues have answered under each other's notes. */
const ANSWERED_FROM = 10 * 60 + 40;

/** scene -> the notes it leads to: [{ id, key }], key null for any answer. */
const FROM_SCENE = {};
for (const [id, scenes] of Object.entries(HUNG)) for (const s of scenes) {
    const [ev, key = null] = s.split('/');
    (FROM_SCENE[ev] ??= []).push({ id, key });
}

/** When something that comes `after` minutes later is there: past closing time it is the next morning. */
function dueAt(day, minute, after) {
    const at = minute + after;
    return at > CLOSING ? { day: day + 1, at: NEXT_MORNING } : { day, at };
}
const past = (due, now) => due.day < now.day || (due.day === now.day && due.at <= now.time);

/** What hangs there because of him, the newest first. A note hangs that day and the next. */
export function hungOf(answers, now) {
    const out = [], seen = new Set();
    for (const [ev, a] of Object.entries(answers ?? {})) for (const { id, key } of FROM_SCENE[ev] ?? []) {
        if (key != null && key !== String(a[1])) continue;
        const due = dueAt(a[0], a[2] ?? NEXT_MORNING, PINNED_AFTER);
        if (past(due, now) && now.day - due.day <= 1) out.push({ id, ...due });
    }
    return out.sort((x, y) => y.day - x.day || y.at - x.at || (x.id < y.id ? -1 : 1))
              .filter(n => !seen.has(n.id) && seen.add(n.id)).slice(0, HUNG_MOST);
}

/* ---------- what he did there ---------- */

/**
 * What Müller has done at the board.
 *   own     day -> [note, minute], one a day
 *   lists   day -> [list, the answer's place, minute], one a day
 *   slips   note -> [the slip's place, day, minute]
 *   seen    what he has had before him: a note, or 'note#n' for an answer to him
 */
export const freshBoard = () => ({ own: {}, lists: {}, slips: {}, seen: [] });

const isMap = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
/** A stored one made safe: what is missing or broken comes from a fresh one. */
export function mergeBoard(saved) {
    const out = freshBoard();
    if (!isMap(saved)) return out;
    const all = Object.values(OWN).flat();
    const keep = (map, good) => Object.fromEntries(Object.entries(isMap(map) ? map : {}).filter(([k, v]) => Array.isArray(v) && good(v, k)));
    out.own = keep(saved.own, v => all.includes(v[0]) && Number.isFinite(v[1]));
    out.lists = keep(saved.lists, v => LISTS.includes(v[0]) && !!LIST_GIVES[v[1]] && Number.isFinite(v[2]));
    out.slips = keep(saved.slips, (v, k) => SLIPS.includes(k) && v.every(Number.isFinite));
    if (Array.isArray(saved.seen)) out.seen = saved.seen.filter(x => typeof x === 'string');
    return out;
}

/** The three notes he could write today, one of each kind. */
export const ownOf = (turn, day) => Object.entries(OWN).map(([kind, ids]) =>
    ({ kind, id: ids[inOrder(turn, `own/${kind}`, ids.length, dayOf(turn, day))[0]] }));
export const kindOfOwn = (id) => Object.keys(OWN).find(k => OWN[k].includes(id));
/** Which list hangs there today, and which quarrel with how many answers under it. */
export const listOf = (turn, day) => LISTS[inOrder(turn, 'list', LISTS.length, dayOf(turn, day))[0]];
export const sagaOf = (turn, day) => {
    const { nth, part } = storyOf(turn, day);
    return { id: SAGAS[inOrder(turn, 'quarrel', SAGAS.length, nth)[0]], answers: part };
};

/** How many of the two answers stand under a note of his. */
const ownAnswers = (day, minute, now) => OWN_ANSWERED.filter(after => past(dueAt(day, minute, after), now)).length;

/* ---------- the wall ---------- */

/** This place on the wall is his own sheet, still empty. */
export const EMPTY = 'empty';

/**
 * The wall as it hangs now: [{ id, answers, ... }], `answers` how many of a
 * note's replies are taped to it. The newest reaction hangs in front, his own
 * sheet among the first three, then the list and the quarrel of the week, then
 * the rest.
 *   own    this one is Müller's own
 *   list   { opt, answered }, opt null while the line is empty
 *   torn   the place of the slip he tore off
 *
 * Nothing he does there moves a note: what he pins up hangs where the empty
 * sheet was, and a list or a slip stays where it is. A wall that rearranged
 * itself under the mouse would not be one.
 */
export function wallOf(pool, state) {
    const now = nowOf(state), turn = state.turn, mine = state.board ?? freshBoard();
    const known = new Set([EMPTY, ...pool.map(n => n.id)]), yesterday = now.day - 1;
    const slip = (id) => {
        const t = mine.slips[id];
        return t ? { torn: t[0], answers: past(dueAt(t[1], t[2], SLIP_ANSWERED), now) ? 1 : 0 } : { answers: 0 };
    };
    const own = (day) => { const o = mine.own[day]; return o && { id: o[0], own: true, answers: ownAnswers(day, o[1], now) }; };
    const list = (day) => { const l = mine.lists[day]; return l && { id: l[0], list: { opt: l[1], answered: past(dueAt(day, l[2], LIST_ANSWERED), now) }, answers: 0 }; };

    const out = hungOf(state.answers, now).map(n => ({ id: n.id, ...(SLIPS.includes(n.id) ? slip(n.id) : { answers: n.day < now.day || now.time >= n.at + 60 ? 9 : 0 }) }));
    // What he wrote or signed hangs for the day after as well, or what was
    // answered overnight would never be read.
    if (own(yesterday)) out.push(own(yesterday));
    const themed = themedNote(state.week);
    if (themed) out.push({ id: themed, answers: now.time >= ANSWERED_FROM ? 9 : 0 });
    const many = Math.max(GENERAL_LEAST, NOTES_UP - out.length);
    out.splice(Math.min(2, out.length), 0, own(now.day) ?? { id: EMPTY, answers: 0 });
    out.push(list(now.day) ?? { id: listOf(turn, now.day), list: { opt: null, answered: false }, answers: 0 });
    if (list(yesterday)) out.push(list(yesterday));
    out.push(sagaOf(turn, now.day));

    // One order for the career. In a week every day is a few further along in
    // it, and most of the wall is yesterday's, as walls are; the next run
    // begins behind it.
    for (const i of inOrder(turn, 'board', GENERAL.length, noteOf(turn, now.day), many)) {
        const id = GENERAL[i];
        out.push({ id, ...(SLIPS.includes(id) ? slip(id) : { answers: now.time >= ANSWERED_FROM ? 9 : 0 }) });
    }
    for (const [id, [, day]] of Object.entries(mine.slips)) if (day === yesterday) out.push({ id, ...slip(id) });
    const up = new Set();
    return out.filter(n => known.has(n.id) && !up.has(n.id) && up.add(n.id));
}

/** Everything that hangs there because of him, by the key `seen` keeps: a reaction by its id, an answer to him by 'note#n'. */
export function dueKeys(state) {
    const now = nowOf(state), mine = state.board ?? freshBoard(), fresh = (day) => now.day - day <= 1;
    const out = hungOf(state.answers, now).map(n => n.id);
    for (const [day, [id, minute]] of Object.entries(mine.own)) if (fresh(day)) for (let i = 0; i < ownAnswers(+day, minute, now); i++) out.push(`${id}#${i}`);
    for (const [day, [id, , minute]] of Object.entries(mine.lists)) if (fresh(day) && past(dueAt(+day, minute, LIST_ANSWERED), now)) out.push(`${id}#0`);
    for (const [id, [, day, minute]] of Object.entries(mine.slips)) if (fresh(day) && past(dueAt(day, minute, SLIP_ANSWERED), now)) out.push(`${id}#0`);
    return out;
}
/** Has he torn a slip off today? */
export const toreToday = (state) => Object.values(state.board?.slips ?? {}).some(t => t[1] === nowOf(state).day);
/** Is there something he has not read? For the marks on the doors. */
export const boardNews = (state) => dueKeys(state).some(k => !(state.board?.seen ?? []).includes(k));
