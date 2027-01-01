import { hooks } from '../core/hooks.js';
import { onFresh } from '../core/fresh.js';
import { DAY, GIVEN, given } from '../week/calendar.js';
import { THEME, caseWaits, themeChat } from '../week/theme.js';
import { env } from './state.js';
import { GALA } from './gala.js';
import { SCENE } from './scene.js';
import { PLACES, roomAt } from './places.js';

// What a theme week looks like between its scenes (src/week/theme.js). A
// deckchair hidden from the auditors on Monday stands on the roof until
// Friday, hens walk about it, and whoever looks for them can be watched
// looking; the visitor of the day waits in the foyer until Müller has said
// which badge they get.
//
// All of it is read off the week's answers and the clock: no die, nothing
// kept, so a day taken up from the save and the film of the week have it as
// well. It stands apart from traces/lines/days.js on purpose. Those lines
// share the rooms with each other and are held apart pixel by pixel; these
// have the four weeks to themselves and give way to anything else that wants
// the room (themeShown). Written from the chats' German texts: rewrite an
// answer and the house tells the old one.

/** A thing an answer leaves. `k` a painter of art/effects.js or `pic`, `w` how
 *  far it reaches to the right of x. `day`: only on the day of the answer, else
 *  to the end of the week; `later`: so many days after it; `from`, `until` in minutes of the day of the answer;
 *  `gives`: gone once that chat has its answer; `stands`: walked round; `side`: 1 where somebody's place is to its left, so
 *  that whoever looks at it stands on the right. */
const left = (by, k, floor, x, y, w, o = {}) => ({ by, k, floor, x, y, w, ...o });
export const THEME_LEFT = {
  visit: [
    left(['thermos', 'blue'], 'pic', 'og1', 190, 142, 11, { p: 'foldchair', depth: 141, day: true, until: 930 }),
    left(['thermos', 'yellow'], 'pic', 'eg', 868, 138, 11, { p: 'foldchair', depth: 137, day: true, until: 900 }),
    left(['hotel', 'gold'], 'sign', 'og5', 531, 96, 30, { text: ['NICHT\nSTÖREN', 'DO NOT\nDISTURB'], depth: 2, day: true }),
    left(['hotel', 'yellow'], 'pic', 'og2', 134, 101, 24, { p: 'mugorder', depth: 110, day: true }),
    left(['knitting', 'blue'], 'woodchair', 'og3', 236, 146, 14, { depth: 145, day: true, until: 930 }),
    left(['knitting', 'blue'], 'longknit', 'og3', 241, 143, 40, { len: 34, from: 34, depth: 147, day: true, until: 930 }),
    // two metres long, before the server room's door, from three o'clock on
    left(['knitting', 'yellow'], 'pic', 'ug', 512, 136, 42, { p: 'draughtsnake', depth: 134, from: 900 }),
    left(['ladder', 'yellow'], 'pic', 'og2', 772, 133, 8, { p: 'ladder', big: true, depth: 100, day: true, until: 840 }),
    left(['ladder', 'yellow'], 'bucket', 'og2', 756, 138, 10, { full: true, depth: 137, day: true, until: 840 }),
    // the border between two desks, four centimetres apart
    left(['rule', 'blue'], 'pic', 'og3', 152, 141, 14, { p: 'copypaper', depth: 141 }),
    left(['rule', 'blue'], 'pic', 'og3', 152, 134, 14, { p: 'copypaper', depth: 141 }),
    left(['cuff', 'yellow'], 'pic', 'ug', 128, 141, 10, { p: 'cuffcase', depth: 141, day: true })
  ],
  audit: [
    left(['hens', 'cellar'], 'hens', 'ug', 778, 143, 50, { n: 3, w: 34, depth: 143 }),
    left(['hens', 'cellar'], 'pic', 'ug', 824, 140, 12, { p: 'folders', depth: 140 }),
    left(['hens', 'cellar'], 'hens', 'ug', 825, 135, 12, { n: 1, w: 1, sits: true, depth: 141 }),
    left(['hens', 'roof'], 'hens', 'roof', 604, 138, 66, { n: 5, w: 56, cock: true, depth: 137 }),
    left(['hens', 'books'], 'hens', 'og1', 700, 143, 74, { n: 4, w: 64, depth: 143 }),
    left(['beach', 'cellar'], 'sandheap', 'ug', 840, 144, 50, { w: 50, h: 6, depth: 139 }),
    left(['beach', 'cellar'], 'pic', 'ug', 853, 141, 22, { p: 'beachchair', depth: 140, stands: true }),
    left(['beach', 'roof'], 'sandheap', 'roof', 676, 143, 52, { w: 52, h: 5, depth: 137 }),
    left(['beach', 'roof'], 'pic', 'roof', 688, 141, 22, { p: 'beachchair', depth: 138, stands: true }),
    left(['beach', 'books'], 'sandheap', 'og1', 190, 145, 54, { w: 54, h: 6, depth: 139 }),
    left(['beach', 'books'], 'pic', 'og1', 206, 141, 22, { p: 'beachchair', depth: 140, stands: true }),
    left(['beach', 'books'], 'sign', 'og1', 217, 117, 26, { text: ['RAUM 4', 'ROOM 4'], depth: 142 }),
    left(['powder', 'roof'], 'boxes', 'roof', 742, 138, 20, { n: 2, high: 2, depth: 129, stands: true }),
    left(['powder', 'roof'], 'boxes', 'roof', 768, 138, 30, { n: 3, high: 3, depth: 128, stands: true }),
    left(['powder', 'roof'], 'crumbs', 'roof', 786, 141, 24, { w: 24, cols: ['#fff6dc', '#f4e8c0', '#ffffff'], depth: 2 }),
    left(['powder', 'books'], 'plastered', 'og3', 811, 72, 16, { depth: 3 }),
    // three cents and eleven years, in the wind
    left(['cents', 'roof'], 'pic', 'roof', 757, 96, 9, { p: 'envelope', depth: 126 }),
    left(['niemann', 'cellar'], 'desk', 'ug', 242, 142, 40, { w: 40, depth: 141, stands: true }),
    left(['niemann', 'cellar'], 'pic', 'ug', 270, 127, 8, { p: 'desklamp', depth: 142 }),
    left(['niemann', 'cellar'], 'pic', 'ug', 262, 127, 8, { p: 'mug', depth: 142 }),
    left(['niemann', 'cellar'], 'note', 'ug', 246, 122, 6, { depth: 142, col: '#f2e27a' }),
    left(['niemann', 'cellar'], 'note', 'ug', 253, 121, 6, { depth: 143 }),
    // one more every day, and the plant Müller has put there to make it look real
    left(['niemann', 'cellar'], 'note', 'ug', 249, 116, 6, { depth: 143.1, col: '#f49ac8', later: 1 }),
    left(['niemann', 'cellar'], 'note', 'ug', 256, 115, 6, { depth: 143.2, col: '#a5e07f', later: 2 }),
    left(['niemann', 'cellar'], 'pic', 'ug', 230, 142, 10, { p: 'cactus', depth: 141, later: 1 }),
    left(['pinball', 'cellar'], 'pinball', 'ug', 434, 134, 28, { depth: 130, stands: true }),
    left(['pinball', 'roof'], 'pinball', 'roof', 804, 139, 30, { tarp: true, depth: 138, stands: true }),
    left(['pinball', 'books'], 'pinball', 'eg', 432, 129, 28, { depth: 123 }),
    left(['pool', 'cellar'], 'whirlpool', 'ug', 380, 146, 50, { whale: true, depth: 146, stands: true }),
    left(['pool', 'cellar'], 'steam', 'ug', 406, 124, 10, { much: 0.4, depth: 600 }),
    left(['pool', 'roof'], 'whirlpool', 'roof', 842, 144, 50, { depth: 143, stands: true }),
    left(['pool', 'roof'], 'steam', 'roof', 866, 124, 10, { much: 0.9, depth: 600 }),
    left(['pool', 'books'], 'whirlpool', 'ug', 612, 144, 50, { depth: 144, stands: true }),
    left(['pool', 'books'], 'sign', 'ug', 637, 141, 30, { text: ['LÖSCHWASSER', 'FIRE WATER'], col: '#c0392b', depth: 146 }),
    left(['gnomes', 'cellar'], 'gnomes', 'ug', 168, 145, 60, { n: 6, rows: 3, depth: 145, stands: true, side: 1 }),
    left(['gnomes', 'roof'], 'gnomes', 'roof', 226, 146, 66, { n: 6, rows: 3, depth: 146, stands: true }),
    left(['gnomes', 'books'], 'gnomes', 'og1', 604, 146, 56, { n: 5, rows: 2, depth: 146, stands: true })
  ],
  move: [
    left(['warm', 'egon'], 'warmbox', 'ug', 174, 141, 24, { depth: 140, hatched: 0, stands: true }),
    // 'Bitte nicht knallen'
    left(['warm', 'egon'], 'note', 'ug', 284, 88, 15, { big: true, depth: 3 }),
    left(['warm', 'chantal'], 'warmbox', 'og1', 208, 141, 24, { depth: 140, hatched: 0, stands: true }),
    left(['warm', 'kevin'], 'warmbox', 'og2', 566, 142, 24, { depth: 141, hatched: 0, stands: true, gives: 'end_1' }),
    // scart, and he calls it networking
    left(['heavy', 'boss'], 'cable', 'og5', 716, 90, 78, { len: 78, depth: 3 }),
    left(['heavy', 'boss'], 'cable', 'og5', 722, 98, 66, { len: 66, col: '#5aa9ff', depth: 3 }),
    left(['heavy', 'boss'], 'pic', 'og5', 748, 88, 14, { p: 'cablebox', depth: 4 }),
    left(['singing', 'markus'], 'singfish', 'og3', 288, 92, 30, { depth: 4, sings: true }),
    left(['singing', 'chantal'], 'singfish', 'og1', 196, 92, 30, { depth: 4, quiet: true }),
    left(['mirror', 'chantal'], 'bulbmirror', 'og1', 176, 117, 18, { depth: 137 }),
    left(['damp', 'markus'], 'movebox', 'og3', 128, 143, 24, { label: '13', opens: 0, wet: true, inside: 'sneakers', depth: 142, day: true }),
    left(['damp', 'markus'], 'steam', 'og3', 142, 120, 10, { much: 0.8, col: '190,214,120', depth: 600, day: true }),
    // 'Nächstes Jahr kommt da was'
    left(['damp', 'egon'], 'heap', 'eg', 604, 143, 30, { w: 30, depth: 141 }),
    left(['end_1', 'leave'], 'movebox', 'og2', 556, 143, 30, { label: '17', depth: 142, w: 30, h: 16, day: true, stands: true }),
    left(['end_1', 'leave'], 'pic', 'og2', 560, 127, 8, { p: 'mug', depth: 143, day: true }),
    left(['end_2', 'wall'], 'brickwall', 'ug', 226, 141, 44, { w: 44, rows: 7, depth: 131, day: true, stands: true })
  ],
  cuts: [
    // Arnold cannot get any further up, so he stands in the doorway
    left(['plants', 'sponsors'], 'palm', 'og1', 300, 143, 12, { tall: 74, sign: true, depth: 139 }),
    left(['plants', 'plastic'], 'pic', 'og2', 392, 146, 22, { p: 'plasticpalm', big: true, depth: 145, stands: true }),
    left(['lift', 'coins'], 'coinbox', 'og3', 360, 112, 11, { depth: 3 }),
    left(['lift', 'coins'], 'coinbox', 'eg', 352, 112, 11, { depth: 3 }),
    left(['water', 'rain'], 'pic', 'roof', 656, 143, 28, { p: 'raintub', big: true, depth: 142, stands: true }),
    left(['water', 'ration'], 'strokelist', 'og2', 456, 100, 16, { depth: 1 }),
    left(['biscuits', 'more'], 'pic', 'og2', 712, 115, 12, { p: 'finecookies', depth: 136, day: true }),
    left(['clean', 'robot'], 'norbert', 'og4', 366, 145, 112, { depth: 144, drives: [366, 462] })
  ]
};
/** The cartons nobody has sent on yet, before the IT office's radiator: five
 *  on Monday, one fewer for every one that has found somebody, none on Friday. */
const PILE = [[772, 131, '16'], [798, 131, '14'], [785, 113, '15'], [824, 133, '8'], [811, 113, '4']];
export const pileOf = done => PILE.slice(0, Math.max(0, PILE.length - 1 - done)).map(([x, y, label], i) => left(null, 'movebox', 'og2', x, y, 24, { label, depth: 129 + i * 0.1, stands: y > 120 }));

// ---------- what the company's own sheet says stands there ----------
// Nobody's answer: the sheet of the morning says it (src/data/de/data_weeks.js),
// so a sheet rewritten there wants this read again. Which of the two tellings
// the week has comes with the theme. What of a decision stands on the same spot
// is named in `yields` (tools/bench/theme.test.mjs paints them all); anything
// else may stand before it or behind.
/** Carton 17 goes round the house by itself, a place a day (`seventeen`), and
 *  on Friday stands outside the IT until Müller has said what becomes of it. */
const seventeen = (floor, x, y, o = {}) => left(null, 'movebox', floor, x, y, 24, { label: '17', depth: y - 1, stands: true, yields: [], ...o });
export const SEVENTEEN = [
  [seventeen('og2', 440, 140, { yields: ['coolerOpen'] }), seventeen('og3', 446, 142), seventeen('eg', 104, 141), seventeen('roof', 500, 142), seventeen('og2', 498, 143, { yields: ['tippedBin'] })],
  // damp in the cellar, at the meeting, on the boss's own place with a ticket, and with a note on it
  [seventeen('eg', 486, 146, { yields: ['milkPallets', 'siteHeater'] }), seventeen('ug', 430, 142, { wet: true, yields: ['raccoonColony'] }), seventeen('og1', 614, 146, { yields: ['koiBarrel'] }), seventeen('eg', 676, 152, { fined: true }), seventeen('og2', 498, 143, { noted: true, yields: ['tippedBin'] })]
];
/** One red carpet cut up for four doors, from Wednesday on. */
export const CARPETS = [['eg', 263, 120], ['eg', 488, 140, 'milkPallets'], ['eg', 866, 138, 'suvBlocked'], ['roof', 459, 121]].map(([floor, x, y, ...yields]) => left(null, 'shortcarpet', floor, x, y, 28, { depth: 2, yields }));
/** The forty folders, against the meeting room's wall from Tuesday on: one
 *  thing, or a barrel in front of them took two piles of the three away. */
export const FORTY = [left(null, 'folderpile', 'og1', 603, 123, 36, { piles: [13, 14, 13], depth: 105, yields: [] })];
/** His speech is finished, says the sheet of the second Friday: the lectern stands
 *  in the foyer from the morning on, and after the speech it still does. */
export const LECTERN = [left(null, 'rostrum', 'eg', 432, 150, 17, { depth: 149, stands: true, yields: [] })];
const announced = () => {
  if (THEME.id === 'move') return DAY === 4 && answeredAt(THEME.telling ? 'end_2' : 'end_1') ? [] : [SEVENTEEN[THEME.telling][DAY]];
  if (THEME.id === 'visit') return THEME.telling ? (DAY === 4 ? LECTERN : []) : DAY >= 2 ? CARPETS : [];
  if (THEME.id === 'audit') return !THEME.telling && DAY >= 1 ? FORTY : [];
  return [];
};
/** Whether carton 17 stands where the boss's car does; he has parked elsewhere
 *  (render/marks.js). Not while it gives way: then the car is there as ever. */
export const boxParks = () => THEME.id === 'move' && THEME.telling === 1 && DAY === 3 && themeShown(SEVENTEEN[1][3]);
/** In the week of cuts every second lamp is off, all day and in every row of
 *  the house. Which one a row begins with: Egon's in the corridor and the one
 *  over Müller burn, so does the boss's, and the one in sales that never goes
 *  out (render/house.js). Out of turn burns the one in the accounts: in the
 *  evening Frau Elster looks twice whether it is off (sim/evening.js). */
export const LAMPS_FROM = { og5: 1, og4: 1, og3: 1, og2: 0, og1: 0, eg: 0, ug: 1 }, LAMP_KEPT = { og1: 4 };
export const lampSaved = (floor, i) => THEME.id === 'cuts' && !(floor === 'eg' && GALA.on) && i % 2 === LAMPS_FROM[floor] && i !== LAMP_KEPT[floor];

// ---------- who stands about in such a week ----------
/** A place of somebody's: where, what they do there in turn (`does`: seconds,
 *  pose, prop, and `talk`), until when. `sit` on a chair of THEME_LEFT. */
const stay = (who, floor, x, y, dir, does, o = {}) => ({ who, floor, x, y, dir, does, ...o });
/** Where the visitor of the day waits, and those of the week on Friday. */
export const WAIT_AT = [[498, 146, -1], [478, 143, -1], [374, 141, 1], [350, 146, 1]];
/** What they do while they wait: as in the opening of their own scene. */
export const WAITING = {
  thermos: [['trainspotter', [[4, 'look', null], [1.4, 'drink', 'thermos'], [3, 'look', 'watch'], [2.4, 'write', 'notebook']]]],
  hotel: [['hotelguest', [[4, 'cross', null], [2.6, 'look', 'phone'], [3, 'idle', 'coin'], [2, 'cross', null, 1]]]],
  clipboard: [['asker', [[3.4, 'write', 'clipboard'], [2.6, 'look', null], [3, 'idle', 'clipboard', 1.2]]]],
  knitting: [['knitter', [[7, 'tinker', 'knitting'], [1.6, 'look', null], [6, 'tinker', 'knitting']]]],
  ladder: [['ladderman', [[6, 'carry', 'ladder'], [2, 'look', 'ladder'], [4, 'carry', 'ladder']]]],
  interpreter: [['quietman', [[3, 'idle', null, 1], [5, 'look', null], [3, 'cross', null]]], ['interpreter', [[3.4, 'look', null], [2.6, 'idle', null, 1.8], [3, 'write', 'notebook']]]],
  rule: [['measurer', [[3, 'inspect', 'foldingrule'], [2.4, 'write', 'notebook'], [4, 'look', 'foldingrule']]]],
  cuff: [['cuffman', [[7, 'idle', 'cuffcase'], [2, 'look', 'watch'], [5, 'idle', 'cuffcase']]]]
};
/** And where they are for the rest of the day, by the badge they got. */
export const STAYS = {
  'thermos/gold': [stay('trainspotter', 'eg', 364, 146, -1, [[4, 'look', null], [2.4, 'look', 'watch'], [3, 'write', 'notebook']], { until: 900 })],
  'thermos/blue': [stay('trainspotter', 'og1', 196, 142, 1, [[5, 'look', null], [2.6, 'write', 'notebook'], [1.4, 'drink', 'thermos'], [4, 'look', null]], { sit: true, until: 930 })],
  'thermos/yellow': [stay('trainspotter', 'eg', 860, 146, 1, [[4, 'look', 'watch'], [2, 'raise', null], [4, 'look', null], [2.6, 'write', 'notebook']], { until: 900 })],
  'hotel/yellow': [stay('hotelguest', 'og2', 146, 126, -1, [[4, 'wash', 'towel'], [2, 'look', null], [4, 'wash', 'towel'], [2, 'cross', null]], { until: 780 })],
  // he asks on, whoever comes by
  'clipboard/*': [stay('asker', 'og3', 384, 143, -1, [[4, 'write', 'clipboard'], [3, 'idle', 'clipboard', 1.4], [3, 'look', null]], { until: 960 })],
  'knitting/blue': [stay('knitter', 'og3', 236, 146, 1, [[7, 'tinker', 'knitting'], [1.6, 'nod', 'knitting'], [6, 'tinker', 'knitting'], [2, 'idle', 'knitting', 1]], { sit: true, until: 930 })],
  'knitting/yellow': [stay('knitter', 'ug', 560, 138, 1, [[7, 'tinker', 'knitting'], [2, 'look', null], [6, 'tinker', 'knitting']], { until: 900 })],
  'ladder/yellow': [stay('ladderman', 'og2', 766, 138, 1, [[5, 'wash', 'towel'], [2, 'look', null], [5, 'wash', 'towel'], [2, 'cheer', 'towel']], { until: 840 })],
  'rule/yellow': [stay('measurer', 'ug', 558, 138, -1, [[4, 'inspect', 'foldingrule'], [2.4, 'write', 'notebook'], [3, 'look', null]], { until: 900 })],
  'cuff/yellow': [stay('cuffman', 'ug', 116, 141, -1, [[5, 'idle', 'mug'], [1.4, 'drink', 'mug'], [4, 'idle', 'mug', 1.4], [1.4, 'drink', 'mug']], { until: 1020 })]
};
/** Frau Nagel and Herr Weich: before the day's case is settled in the corridor
 *  of the first floor over their plan; then where they look today, along it
 *  and back. Over what is hidden there they stand still. */
const NAGEL = [[3.4, 'write', 'clipboard'], [2.6, 'look', null], [3, 'idle', 'clipboard', 1.2]], WEICH = [[4, 'look', 'folder'], [2.4, 'idle', null, 1], [3, 'look', null]];
export const AUDITORS_AT = { floor: 'og1', nagel: [440, 142, 1], weich: [462, 142, -1] };
export const SEARCH = {
  cellar: { floor: 'ug', y: 144, nagel: [330, 372, 490, 330], weich: [352, 468, 506, 380] },
  roof: { floor: 'roof', y: 146, nagel: [560, 596, 668, 734], weich: [582, 640, 736, 668] },
  books: { floor: 'og1', y: 145, nagel: [648, 700, 764, 700], weich: [668, 748, 720, 780] }
};
/** How long over one spot before they go on to the next, in stage seconds. */
export const SEARCHES_FOR = 9;

// ---------- today ----------
const answeredAt = c => GIVEN.get(themeChat(THEME.id, c)) ?? null;
/** The things of the week's answers that stand by the calendar and the clock. */
export function themeThings() {
  if (!THEME.id) return [];
  const found = (THEME_LEFT[THEME.id] ?? []).filter(q => {
    const a = answeredAt(q.by[0]);
    if (!a || a.k !== q.by[1] || (q.day && a.ago > 0) || a.ago < (q.later ?? 0) || (q.gives && answeredAt(q.gives))) return false;
    return a.ago > 0 || ((q.from ?? 0) <= env.time && env.time < (q.until ?? Infinity));
  });
  found.push(...announced());
  if (THEME.id === 'move' && DAY < 4) found.push(...pileOf(THEME.cast.filter(c => answeredAt(c)).length));
  return found;
}
/** Who of the week stands where, by the calendar and the clock. */
export function themeStays() {
  const c = DAY < 4 ? THEME.cast[DAY] : null;
  if (THEME.id === 'visit') {
    if (DAY === 4) return env.time < 990 && given(themeChat('visit', THEME.telling ? 'end_2' : 'end_1')) === null ? THEME.cast.flatMap((id, i) => waitsAs(id, i)) : [];
    if (!c) return [];
    if (caseWaits()) return waitsAs(c, 0);
    const k = given(themeChat('visit', c));
    return (STAYS[`${c}/${k}`] ?? STAYS[`${c}/*`] ?? []).filter(q => env.time < q.until);
  }
  if (THEME.id === 'audit') {
    if (env.time > 1005 || (DAY === 4 && given(themeChat('audit', 'end_2')) !== null)) return [];
    const at = c && !caseWaits() ? THEME.audit[DAY] : null, search = SEARCH[at];
    if (!search) return ['nagel', 'weich'].map(id => stay(id, AUDITORS_AT.floor, ...AUDITORS_AT[id], id === 'nagel' ? NAGEL : WEICH));
    const hid = given(themeChat('audit', c)) === at ? THEME_LEFT.audit.find(q => q.by[0] === c && q.by[1] === at) : null;
    if (hid) { const [a, b] = beside(hid); return [stay('nagel', hid.floor, ...a, NAGEL), stay('weich', hid.floor, ...b, WEICH)]; }
    return ['nagel', 'weich'].map(id => stay(id, search.floor, search[id][0], search.y, 1, id === 'nagel' ? NAGEL : WEICH, { along: search[id] }));
  }
  return [];
}
/** Where the two stand over it: one on either side, or both on the one the
 *  wall leaves them. */
function beside({ floor, x, w, side }) {
  const inside = to => to > 8 && to < 890 && roomAt(floor, to - 6) === roomAt(floor, x + 1) && roomAt(floor, to + 6) === roomAt(floor, x + 1);
  const l = x - 12, r = x + w + 10;
  return !inside(r) ? [[l, 146, 1], [l - 20, 143, 1]] : side || !inside(l) ? [[r, 146, -1], [r + 20, 143, -1]] : [[l, 146, 1], [r, 146, -1]];
}
const waitsAs = (id, i) => (WAITING[id] ?? []).map(([who, does], n) => { const [x, y, dir] = WAIT_AT[i]; return stay(who, 'eg', x - n * 18 * dir * -1, y - n * 2, dir, does); });

// ---------- and gives way ----------
const aside = { scene: null, rooms: new Set() };
/** The room's own business goes first: a scene that plays there, and what
 *  another decision has put on the very spot (render/marks.js). Once out of
 *  the way it stays so until the scene is over. */
export function themeShown(q) {
  if (GALA.on && q.floor === 'eg') return false;
  if (aside.scene !== SCENE.id) { aside.scene = SCENE.id; aside.rooms.clear(); }
  const key = `${q.floor}.${roomAt(q.floor, q.x)}`, near = th => th.floor === q.floor && th.x > q.x - 60 && th.x < q.x + (q.w ?? 0) + 60;
  if (SCENE.id && !aside.rooms.has(key)) {
    const at = PLACES[SCENE.at];
    if ((at && at.floor === q.floor && roomAt(at.floor, at.x) === roomAt(q.floor, q.x)) || (hooks.actThings?.(q.floor) ?? []).some(near) || (hooks.actExtras?.(q.floor) ?? []).some(near)) aside.rooms.add(key);
  }
  if (aside.rooms.has(key)) return false;
  if (q.yields) return !q.yields.some(k => hooks.thingShown?.(k));
  return !hooks.markNear?.(q.floor, q.x - 8, q.x + (q.w ?? 12) + 8, q.depth < 10);
}
/** What of it is in the way of a walk (render/marks.js thingBlocks). */
export const themeBlocks = f => themeThings().filter(q => q.stands && q.floor === f && themeShown(q)).map(q => [q.x, q.x + q.w, q.y - 5, q.y + 1]);

// ---------- the people, step by step ----------
const base = id => ({ id, pose: 'idle', path: [], walkT: 0, blink: 0, red: 0, bob: 0, lift: 0, prop: null, sit: false, visible: true, emote: null, emoteT: 0, emoteAge: 1, emoteReal: false, talk: 0, floor: null, x: 0, y: 0, dir: 1, blinkAt: 2, theme: true });
export const THEME_PEOPLE = {};
export function resetThemePeople() { for (const k of Object.keys(THEME_PEOPLE)) delete THEME_PEOPLE[k]; Object.assign(aside, { scene: null }); aside.rooms.clear(); }
onFresh(resetThemePeople);
const PACE = 24;
let clock = 0;
/** The frame's step: who is there, what the hands do, and the next spot. */
export function tickTheme(dt) {
  if (!THEME.id) { if (Object.keys(THEME_PEOPLE).length) resetThemePeople(); return; }
  clock += dt;
  const now = themeStays(), here = new Set(now.map(q => q.who));
  for (const id of Object.keys(THEME_PEOPLE)) if (!here.has(id)) delete THEME_PEOPLE[id];
  for (const [n, q] of now.entries()) {
    const p = THEME_PEOPLE[q.who] ??= Object.assign(base(q.who), { floor: null });
    const t = clock + n * 3.3, to = q.along ? q.along[Math.floor(t / SEARCHES_FOR) % q.along.length] : q.x;
    if (p.floor !== q.floor || (!q.along && Math.abs(p.x - q.x) > 1)) Object.assign(p, { floor: q.floor, x: to, y: q.y, dir: q.dir });
    p.sit = !!q.sit; p.y = q.y;
    const d = to - p.x;
    if (Math.abs(d) > 1) {
      p.x += Math.sign(d) * Math.min(Math.abs(d), PACE * dt); p.dir = Math.sign(d); p.walkT += dt; p.path = [[to, q.y]]; Object.assign(p, { pose: 'idle', prop: q.does[0][2], talk: 0 });
      continue;
    }
    p.path = []; if (!q.along) p.dir = q.dir;
    let s = t % q.does.reduce((a, [secs]) => a + secs, 0);
    for (const [secs, pose, prop, talk = 0] of q.does) { if (s < secs) { Object.assign(p, { pose, prop, talk: talk > s ? talk - s : 0 }); break; } s -= secs; }
    if (dt && (p.blinkAt -= dt) < 0) { p.blink = 0.12; p.blinkAt = 2 + (n + Math.floor(clock)) % 4; } else p.blink = Math.max(0, p.blink - dt);
  }
}
/** Those of them on a floor, as far as nothing else has the room. */
export const themePeopleOn = f => Object.values(THEME_PEOPLE).filter(p => p.floor === f && themeShown({ floor: f, x: p.x - 8, w: 16 }));
