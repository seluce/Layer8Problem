import { onFresh } from '../core/fresh.js';
import { DAY, GIVEN, TR, age, given } from '../week/calendar.js';
import { clock } from './state.js';
import { SCENE } from './scene.js';

// Hubert, the ficus in the corridor of the second floor: the noticeboard has
// looked for somebody to look after him for a long time (data_board.js). On
// Monday he is green, and nobody waters him, so he hangs by Wednesday and has
// withered by Friday - unless the player clicks him while looking around.
// Then Müller comes with the can, or the can comes by itself, and whoever
// does it day after day has a tree. He does not like being talked about
// while he can hear it, and turns away.
//
// In the game only (src/embed.js). The days he was watered on are the
// career's, kept by the game (hooks.kept, src/engine/engine_stage.js) and
// handed back with the day; everything else is worked out from them. What the
// player has decided about him in his own event goes first: with coffee, on
// his own or as plastic he is drawn by render/traces/sq_plant_1.js.

/** Where he stands: the foot of his pot. */
export const HUBERT_AT = { floor: 'og2', x: 503, y: 126 };
/** How dry he is from Monday to Friday if nobody comes (art/finds.js). */
const DRY = [0, 1, 2, 3, 3];
/** New leaves for a day on which he had water, the most of them, and how many
 *  days in a row he may go without before he loses some. */
const CARE = { leaves: 3, most: 12, spares: 3 };
/** Seconds from the water until his leaves begin to rise, and until they stand. */
export const DRINKS = { pours: 2.4, soaks: 1.4, rises: 3.6 };
/** Seconds Müller has to find a hand free, or the can tips by itself; and to
 *  get there, or the water has come without anybody seeing it. */
const WAITS = 8, LATE = 19;
/** The poke in a row that is one too many, and how long the puddle lies. */
const TOO_MUCH = 4;
export const PUDDLE = 5;

/** `day` the career's number of today, `watered` the days before it; `asked`
 *  when the player clicked, `at` when the water came, `hand` who poured it,
 *  `over` when it ran over; `turn` how far he has turned away, `side` and
 *  `until` where to and how long. Seconds of the stage's clock. */
export const HUBERT = {};
export function resetHubert() { Object.assign(HUBERT, { day: null, watered: [], asked: null, at: null, hand: null, over: null, turn: 0, side: 0, until: -1 }); }
resetHubert(); onFresh(resetHubert);

/** A day begins. `career` as the game hands it over: without a number of the
 *  day nobody counts, and he is green. */
export function beginHubert(career) {
  resetHubert();
  const day = career?.day ?? null, days = career?.watered ?? [];
  Object.assign(HUBERT, { day, watered: days.filter(d => d < day).sort((a, b) => a - b) });
  if (days.includes(day)) HUBERT.at = -1e6;   // watered today already, before the page was loaded
}

/** What has become of him: 'own' is he himself, watered or not. */
export function hubertIs() {
  const left = age('path_plant_ignore');
  if (TR.ficusGone) return left >= 4 || (left === 3 && TR.plasticIn) ? 'plastic' : 'gone';
  return left ? 'bare' : age('path_plant_coffee') ? 'tree' : 'own';
}
const today = id => GIVEN.get(id)?.ago === 0;
/** Chantal's matcha is in the pot, or he was left to himself this very day:
 *  water does nothing any more. */
const past = () => given('cof_chantal_tiktok_2a') === 0 || (given('sq_plant_1') === 2 && today('sq_plant_1'));
/** How dry he would be without today's water. */
function dryDue() {
  const { day, watered } = HUBERT;
  if (day === null) return 0;
  const since = watered.length ? day - watered.at(-1) - 1 : Infinity;
  const due = Math.max(0, Math.min(DRY[DAY] ?? 0, since));
  // 'lässt die Blätter hängen. Die Erde ist staubtrocken' (sq_plant_1)
  return past() || SCENE.id === 'sq_plant_1' || today('sq_plant_1') ? Math.max(2, due) : due;
}
/** How dry he is now, 0 to 3: his leaves rise in the seconds after the water. */
export function dryNow() {
  const due = dryDue();
  if (HUBERT.at === null || past()) return due;
  const k = (clock - HUBERT.at - DRINKS.soaks) / DRINKS.rises;
  return Math.ceil(due * (1 - Math.max(0, Math.min(1, k))));
}
/** How many new leaves he has, from the mornings after he had water. */
export function grownNow() {
  const { day, watered } = HUBERT;
  let n = 0, last = null;
  const fades = d => { if (last !== null) n = Math.max(0, n - CARE.leaves * Math.max(0, d - last - 1 - CARE.spares)); };
  for (const d of watered) { fades(d); n = Math.min(CARE.most, n + CARE.leaves); last = d; }
  if (day !== null) fades(day);
  return n;
}
/** Whether somebody looks after him: from the first water on his name is on the pot. */
export const isCaredFor = () => HUBERT.watered.length > 0 || HUBERT.at !== null;
export const soilWet = () => HUBERT.at !== null && clock > HUBERT.at;
/** Asked for and not here yet. */
export const thirsty = () => (HUBERT.asked !== null && HUBERT.at === null ? clock - HUBERT.asked : null);
/** Whether water is running into the pot just now. */
export const pouring = () => HUBERT.at !== null && clock - HUBERT.at < DRINKS.pours;
export const ranOver = () => HUBERT.over !== null && clock - HUBERT.over < PUDDLE;

/** The player clicks him, the `streak`th time in a row. The sound he answers
 *  with; `keep()` once, when that is the day's water. */
export function askHubert(streak, keep) {
  const H = HUBERT;
  if (hubertIs() !== 'own') return 'rustle';
  if (H.asked === null && H.at === null) { H.asked = clock; keep?.(); return 'rustle'; }
  if (H.at === null || streak < TOO_MUCH || pouring()) return 'rustle';
  H.over = clock;
  return 'glug';
}
function pour(say) { HUBERT.at = clock; say?.('trickle'); }
/** What Müller does, in the house's step words. */
const withTheCan = say => [['stand'], ['hands', 'idle', 'wateringcan'], ['at', HUBERT_AT.x - 21, HUBERT_AT.y + 2], ['face', 1], ['wait', 0.3], ['hands', 'inspect', 'wateringcan'],
  ['do', () => { if (HUBERT.at === null) pour(say); }], ['wait', DRINKS.pours], ['hands', 'idle', 'wateringcan'], ['wait', 1.2], ['emote', 'heart'], ['wait', 1.4]];

/** Every step of the day, in a leap as well: his own scene has him dry
 *  whatever he had before it, and water asked for has come in the end. */
export function stepHubert() {
  const H = HUBERT;
  if (SCENE.id === 'sq_plant_1') { H.asked = H.at = H.over = null; H.hand = null; return; }
  if (H.asked !== null && H.at === null && clock - H.asked > LATE) H.at = clock;
}
/** How near two have to stand for it to be about him, and how long he sulks. */
const HEARS = { x: 58, sulks: 2.6, turns: 2.4 };
/** The frame the player sees: `people` on his floor, `fetch(steps)` sends
 *  Müller if he has a hand free, `say(name)` makes a sound of the house. */
export function tickHubert(dt, { people, fetch, say }) {
  const H = HUBERT;
  if (H.asked !== null && H.at === null && !H.hand) { if (fetch(withTheCan(say))) H.hand = 'mueller'; else if (clock - H.asked > WAITS) { H.hand = 'none'; pour(say); } }
  const near = people.filter(p => Math.abs(p.x - HUBERT_AT.x) < HEARS.x && !p.path.length);
  if (near.length > 1 && near.some(p => p.talk > 0)) {
    H.side = near.reduce((n, p) => n + p.x, 0) / near.length < HUBERT_AT.x ? 1 : -1;
    H.until = clock + HEARS.sulks;
  }
  const to = clock < H.until ? H.side : 0, step = HEARS.turns * dt;
  H.turn = Math.abs(to - H.turn) <= step ? to : H.turn + Math.sign(to - H.turn) * step;
}
/** The film shows the day as it was. */
export function hubertStill() { HUBERT.turn = 0; HUBERT.until = -1; }
