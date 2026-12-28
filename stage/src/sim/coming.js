import { clock } from './state.js';
import { emote, later } from './life.js';
import { OUTSIDE, PLACES } from './places.js';
import { WEATHER, weatherHash } from './weather.js';
import { snowLies } from './snow.js';
import { HOUSE } from './offstage.js';
import { hooks } from '../core/hooks.js';

// How Müller gets to work this morning: the first half of his arrival
// (sim/arrival.js), as far as Gabi. Up to 7.x he stood by his car and walked
// in, every day the same twelve seconds. Now there are five ways, each of a
// week's five mornings gets another, and what he does on the way goes with
// what the morning screen is about to say of it.
//
// The game's only, like the arrival itself, and without a die: everything is
// read off the run, the day and the morning's mood, so a day taken up again
// began the same way - his car is there or it is not.
//
// The player sees the picture come down from the whole house to him, about
// three seconds: whatever is worth seeing begins after SEEN_FROM.

export const WAYS_IN = ['drive', 'foot', 'bus', 'parked', 'bike'];
const SEEN_FROM = 2.4;

/** The mornings whose text says how he came (data_moods.js, by id). The train
 *  stops farther off: from there he walks. */
export const WAY_OF = {
  mood_aggro_1: 'foot', mood_aggro_4: 'foot', mood_aggro_6: 'foot', mood_aggro_7: 'parked', mood_radar_5: 'foot',
  mood_lazy_2: 'bus', mood_lazy_7: 'bus', mood_lazy_10: 'foot', mood_snack_1: 'foot', mood_snack_2: 'foot',
  mood_normal_1: 'foot', mood_normal_2: 'drive'
};
/** What a morning's text puts in his hand, or has him do at the front desk. */
export const HAS = { mood_snack_1: 'loaf', mood_snack_2: 'chocolate', mood_snack_3: 'cookie', mood_snack_5: 'chocolate', mood_aggro_10: 'mug' };
export const AT_GABI = { mood_snack_4: 'helps', mood_noexcuse_5: 'chats', mood_bonus_5: 'chats' };
/** Twenty minutes at the stop in the pouring rain, and no umbrella. */
const SOAKED = new Set(['mood_lazy_7']);

/** What the picture reads of it (render/coming.js): `car` where his car is
 *  drawn while it moves, as an offset from its place, `bus` the left edge of
 *  the one that lets him off, `bike` where it is while he rides it, `brolly`
 *  open over him, `shook` when he shook the rain off, `blink` when he locked
 *  the car, `inCar` what goes on in there, `boxes` how many of Egon's still
 *  stand there, `spilt` when his coffee went over the door, `eye` where to
 *  look while he is not to be seen himself. */
export const COMING = { way: null, mood: null, on: false, began: 0, car: null, bus: null, bike: null, brolly: false, shook: null, blink: null, inCar: null, boxes: 0, spilt: null, eye: null, card: 'fine' };
const quiet = { on: false, began: 0, car: null, bus: null, bike: null, brolly: false, shook: null, blink: null, inCar: null, boxes: 0, spilt: null, eye: null };
export function resetComing() { Object.assign(COMING, quiet, { way: null, mood: null, card: 'fine' }); }

/** The way of day `day` of a run: every run of five mornings has each way
 *  once. `run` is what the game tells its runs apart by ('week3', 'day12'),
 *  and a day of the day mode counts on through them. */
export function wayOfDay(run, day) {
  const n = Number(String(run).match(/\d+/)?.[0] ?? 0), k = String(run).startsWith('week') ? n * 5 + Math.max(0, day - 1) : n;
  const block = Math.floor(k / 5), order = [...WAYS_IN];
  for (let i = order.length - 1; i > 0; i--) { const j = weatherHash(`way:${block}:${i}`) % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return order[k % 5];
}
const roll = (key, n) => weatherHash(`in:${WEATHER.run}:${COMING.day}:${key}`) % n;
/** The day's way, once its weather is known: for the whole day, for the car
 *  stands there or does not (carAway). */
export function planComing(day, mood = null) {
  resetComing();
  let way = WAY_OF[mood] ?? wayOfDay(WEATHER.run, day);
  // another car stands in his place, or his own does on the next one
  if (way !== 'bus' && way !== 'foot' && hooks.carTaken?.()) way = 'foot';
  if (way === 'bike' && (WEATHER.now === 'rain' || WEATHER.now === 'snow' || snowLies())) way = 'drive';
  Object.assign(COMING, { way, mood, day });
}
/** Whether he came without the car today: its place is empty. */
export const carAway = () => ['bus', 'foot', 'bike'].includes(COMING.way);

// ---------- in what mood ----------
// The kind of morning is in the mood's id. Each has a pace, something halfway
// across the car park, and now and then something in his hand.
/** A few words. Nobody of the house's own stops talking by themselves
 *  (sim/loop.js counts the IT floor's down). */
const speak = (p, secs) => { p.talk = secs; later(secs, () => { p.talk = 0; }); };
const kindOf = mood => mood?.match(/^mood_([a-z_]+?)_\d+$/)?.[1] ?? 'normal';
const bite = food => [['hands', 'bite', food], ['wait', 0.7], ['hands', 'idle', food], ['wait', 0.5]];
export const MANNERS = {
  aggro: { pace: 44, first: 'anger', mid: () => [['face', 1], ['hands', 'yell'], ['wait', 1.1], ['hands', 'idle'], ['emote', 'anger'], ['wait', 0.3]] },
  radar: { pace: 30, mid: () => [['hands', 'look'], ['face', 1], ['wait', 0.7], ['face', -1], ['wait', 0.5], ['face', 1], ['emote', '!'], ['wait', 0.6], ['hands', 'idle'], ['do', me => { me.speed = 52; }]] },
  lazy: { pace: 26, mid: () => [['hands', 'sleep'], ['emote', 'zzz'], ['wait', 1.8], ['emote', '!'], ['hands', 'idle'], ['wait', 0.4]] },
  snack: { pace: 32, holds: ['donut', 'bread', 'cookie'], mid: food => [...bite(food), ['emote', 'heart'], ...bite(food)] },
  tickets: { pace: 38, holds: ['phone'], mid: () => [['hands', 'chat', 'phone'], ['wait', 1], ['emote', '!'], ['wait', 0.8], ['emote', 'sweat'], ['hands', 'idle', 'phone']] },
  // yesterday's excuse will not do: he rehearses a new one
  noexcuse: { pace: 32, mid: () => [['hands', 'point'], ['do', me => speak(me, 1.2)], ['wait', 1.2], ['hands', 'shrug'], ['do', me => speak(me, 0.8)], ['wait', 0.9], ['emote', '?'], ['hands', 'idle'], ['wait', 0.5]] },
  bonus: { pace: 36, mid: () => [['emote', 'idea'], ['hands', 'thumbs'], ['wait', 1], ['hands', 'idle']] }
};
/** An ordinary morning has the choice. */
export const ORDINARY = [
  { pace: 34, holds: ['mug'], mid: () => [['hands', 'drink', 'mug'], ['wait', 0.9], ['hands', 'idle', 'mug'], ['wait', 0.2]] },
  { pace: 36, first: 'note', mid: () => [['emote', 'note']] },
  { pace: 34, mid: () => [['hands', 'look', 'watch'], ['wait', 0.8], ['hands', 'idle', null], ['do', me => { me.speed = 46; }]] },
  { pace: 32, mid: () => [['hands', 'scratch'], ['wait', 0.9], ['emote', '...'], ['hands', 'idle']] },
  { pace: 34, holds: ['phone'], mid: () => [['hands', 'phone', 'phone'], ['do', me => speak(me, 1.6)], ['wait', 1.7], ['emote', '...'], ['hands', 'idle', 'phone']] }
];
export const mannerOf = mood => MANNERS[kindOf(mood)] ?? ORDINARY[roll('manner', ORDINARY.length)];

// ---------- what a morning's text has him do out here ----------
const straight = (x, y) => ['do', me => { me.path = [{ x, y, way: true }]; me.sit = false; me.pose = me.prop === 'parcel' ? 'carry' : 'idle'; }];
/** Egon's three boxes of old paper, and the skip they go into (art/fixtures.js
 *  paperSkip). */
export const BOXES = { x: 702, y: 128, n: 3, skip: [661, 126] };
const oneBox = [straight(BOXES.x - 8, BOXES.y + 1), ['face', 1], ['hands', 'reach', null], ['wait', 0.25], ['do', () => { COMING.boxes--; }], ['hands', 'carry', 'parcel'], straight(...BOXES.skip), ['face', -1], ['hands', 'reach', 'parcel'], ['wait', 0.3], ['hands', 'idle', null]];
/** Where the coffee ends up as the door will not turn. */
export const SPILT_AT = [530, 133];
export const TOLD = {
  mood_aggro_7: () => [...oneBox, ['emote', 'sweat'], ...oneBox, ...oneBox, ['emote', 'anger'], ['hands', 'cross'], ['wait', 1], ['hands', 'idle']],
  // he comes with nothing in his hand: it is on Gabi's counter
  mood_snack_4: () => [['walk', 622, 134]],
  // the door will not turn as he does, and the coffee is over his shirt
  mood_aggro_10: () => [['walk', SPILT_AT[0] + 6, SPILT_AT[1] - 1], ['do', me => { COMING.spilt = clock; me.jump = 0.2; gabi(me, '!', 0.5); }], ['hands', 'idle', null], ['wait', 0.7], ['emote', 'anger'], ['hands', 'yell'], ['wait', 1], ['hands', 'idle']]
};

// ---------- past Gabi ----------
const gabiSees = me => { const g = HOUSE.gabi; return g.visible && g.floor === 'eg' && Math.abs(g.x - me.x) <= 135 ? g : null; };
const turn = (g, me) => { g.dir = me.x < g.x ? -1 : 1; };
const gabi = (me, kind, after = 0.5) => { const g = gabiSees(me); if (!g) return; turn(g, me); later(after, () => emote(g, kind, 1.8)); };
/** What passes between the two of them; the hands are empty after it. */
export const GREETINGS = {
  nods: () => [['do', me => { emote(me, '...', 1.6); gabi(me, 'note'); }]],
  waves: () => [['face', -1], ['hands', 'wave'], ['do', me => gabi(me, 'heart', 0.3)], ['wait', 0.9], ['hands', 'idle']],
  // too deep in thought to see her
  dreams: () => [['do', me => gabi(me, '?', 0.9)]],
  chats: () => [['face', -1], ['do', me => { speak(me, 1); const g = gabiSees(me); if (g) { turn(g, me); later(1, () => speak(g, 1.3)); } }], ['wait', 2.3], ['hands', 'nod'], ['emote', 'idea'], ['wait', 0.6], ['hands', 'idle']],
  // she is not at her counter
  misses: () => [['hands', 'look'], ['wait', 0.7], ['emote', '?'], ['hands', 'idle'], ['wait', 0.4]],
  // the box that says to help yourself
  helps: () => [['walk', 452, 146], ['face', -1], ['hands', 'reach', null], ['wait', 0.6], ['hands', 'bite', 'donut'], ['do', me => gabi(me, 'heart', 0.5)], ['wait', 0.9], ['hands', 'idle', null], ['emote', 'heart']]
};
const DAILY = ['nods', 'waves', 'dreams', 'chats'];

// ---------- the ways ----------
const HIS = PLACES.parking, OUT_OF_CAR = [HIS.x - 14, 152], ASIDE = [HIS.x - 56, 151];
/** Where the bus stops behind the wall, its door by the end of it, and where
 *  he gets off; `far` out of sight on the left. */
export const BUS_STOP = { x: 784, far: 400, door: 880, y: 117, comes: 1.9, stops: 4.5, leaves: 6.3, gone: 9.3 };
const DRIVES = { from: 215, starts: 1.7, there: 5.2, over: -7, back: 5.9, stands: 6.8 };
const RIDES = { from: 960, starts: 2.1, there: 5.3, y: 149 };
const appear = (x, y, dir = -1, behindWall = false) => ['do', me => { Object.assign(me, { x, y, dir, behindWall, visible: true, pose: 'idle' }); COMING.eye = null; }];
const since = () => clock - COMING.began;
const till = s => ['until', () => since() >= s, 20];
const lock = [['face', 1], ['hands', 'hold', 'key'], ['do', () => { COMING.blink = clock; }], ['wait', 0.6], ['hands', 'idle', null]];
/** Out of the car, and it is locked; one morning in two he is not sure. */
const outOfCar = () => [
  ['do', () => { COMING.inCar = null; }], appear(...OUT_OF_CAR), ['wait', 0.4], straight(...ASIDE), ...lock,
  ...(roll('sure', 2) ? [straight(ASIDE[0] - 22, 148), ['emote', '?'], ['wait', 0.5], ['face', 1], ['wait', 0.3], ...lock, ['hands', 'shrug'], ['wait', 0.5], ['hands', 'idle']] : [])
];
const SAYS = { aggro: 'anger', lazy: 'zzz', tickets: '!', radar: 'sweat', snack: 'heart' };
const START = {
  // he sits in it a while longer, with the radio on
  parked: () => [['do', () => { COMING.inCar = SAYS[kindOf(COMING.mood)] ?? 'note'; }], till(SEEN_FROM + 1.4), ...outOfCar()],
  // backwards into his place, too far, and forwards again
  drive: () => [till(DRIVES.stands + 0.5), ...outOfCar()],
  // line 8 stops behind the wall
  bus: () => [till(BUS_STOP.stops + 0.5), appear(BUS_STOP.door, BUS_STOP.y, -1, true), till(BUS_STOP.leaves - 0.2), ['do', me => { me.speed = 48; }],
    ...(COMING.mood === 'mood_lazy_2' ? [['emote', '?'], ['wait', 0.8]] : []), straight(OUTSIDE.from - 4, BUS_STOP.y), straight(OUTSIDE.from - 4, 130), ['do', me => { me.behindWall = false; }], ...inFromTheRain()],
  foot: () => [appear(OUTSIDE.from - 4, 134), till(SEEN_FROM - 0.8), ...inFromTheRain()],
  bike: () => [till(RIDES.there + 0.3), appear(HIS.x - 16, 151, 1), ['wait', 0.3], ['hands', 'tinker'], ['wait', 1.1], ['hands', 'idle'], ['emote', 'sweat'], ['wait', 0.5]]
};
/** Rain, and he comes in from it: the umbrella down and shaken out under the
 *  roof, or himself, who had none. */
function inFromTheRain() {
  const shake = ['do', () => { COMING.shook = clock; }];
  // out of the snow he comes without one, and shakes himself
  if (WEATHER.now === 'snow') return [straight(872, 134), ['hands', 'shiver'], shake, ['wait', 1], ['hands', 'idle']];
  if (WEATHER.now !== 'rain') return [];
  if (SOAKED.has(COMING.mood)) return [straight(872, 134), ['hands', 'shiver'], shake, ['wait', 1.2], ['hands', 'idle'], ['emote', 'anger'], ['wait', 0.3]];
  return [['do', () => { COMING.brolly = true; }], straight(872, 134), ['do', () => { COMING.brolly = false; }], ['hands', 'hold', 'umbrella'], shake, ['wait', 0.9], ['hands', 'idle', 'umbrella']];
}
/** The umbrella goes in the stand by the door. */
const intoTheStand = [['walk', 524, 130], ['face', -1], ['hands', 'reach', 'umbrella'], ['wait', 0.5], ['hands', 'idle', null]];

/** From wherever he comes to the front desk and past Gabi: the first steps
 *  of his plan. `hello` is where he says it. */
export function comingSteps(hello) {
  const M = mannerOf(COMING.mood), mood = COMING.mood, wet = WEATHER.now === 'rain' && ['bus', 'foot'].includes(COMING.way) && !SOAKED.has(mood);
  // one hand is the umbrella's
  const holds = wet ? null : HAS[mood] ?? (M.holds && !TOLD[mood] ? M.holds[roll('holds', M.holds.length)] : null);
  const greeting = AT_GABI[mood] ?? DAILY[roll('hello', DAILY.length)];
  COMING.card = ['fine', 'fine', 'turned', 'pockets'][roll('card', 4)];
  const told = wet ? null : TOLD[mood], crosses = [['walk', 622, 134], ...(wet || !M.mid ? [] : M.mid(holds))];
  return [
    ...START[COMING.way](),
    ['do', me => { me.speed = M.pace; if (M.first) emote(me, M.first, 1.8); }], ...(holds ? [['hands', 'idle', holds]] : []),
    ...(told ? told() : crosses),
    ...(wet ? intoTheStand : []),
    ['walk', ...hello], ['do', me => { me.plan.unshift(...GREETINGS[gabiSees(me) || greeting === 'helps' ? greeting : 'misses']()); }], ['hands', 'idle', null], ['do', me => { me.speed = 34; }]
  ];
}
/** He is on his way. After planComing() of the same day. */
export function beginComing(me) {
  Object.assign(COMING, quiet, { on: true, began: clock });
  Object.assign(me, { visible: false, behindWall: false });
  if (TOLD[COMING.mood] === TOLD.mood_aggro_7) COMING.boxes = BOXES.n;
  COMING.eye = { x: COMING.way === 'bus' ? BUS_STOP.door - 40 : HIS.x, y: 146, dir: -1 };
}

const ease = k => k * k * (3 - 2 * k), slowing = k => 1 - (1 - k) * (1 - k), part = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
/** Every step while he is on his way: what moves without him. */
export function stepComing() {
  if (!COMING.on) return;
  const t = since(), B = BUS_STOP, D = DRIVES, R = RIDES;
  if (COMING.way === 'drive') {
    COMING.car = t >= D.stands ? null : t < D.back
      ? { dx: D.from + (D.over - D.from) * slowing(part(t, D.starts, D.there)), back: t < D.there }
      : { dx: D.over * (1 - ease(part(t, D.back, D.stands))), back: false };
  }
  if (COMING.way === 'bus') {
    COMING.bus = t >= B.gone ? null : t < B.leaves
      ? { x: B.far + (B.x - B.far) * slowing(part(t, B.comes, B.stops)), stands: t >= B.stops }
      : { x: B.x + 160 * part(t, B.leaves, B.gone) ** 2, stands: false };
  }
  if (COMING.way === 'bike') {
    const x = R.from + (HIS.x - R.from) * slowing(part(t, R.starts, R.there));
    COMING.bike = t >= R.there ? null : { x, y: R.y };
    if (COMING.eye) COMING.eye.x = Math.min(x, OUTSIDE.from - 10);
  }
}
/** He is upstairs, or a scene took him: nothing of it moves any more. */
export function endComing() { Object.assign(COMING, quiet); HOUSE.mueller.behindWall = false; }
