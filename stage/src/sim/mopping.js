import { env } from './state.js';
import { emote } from './life.js';
import { DAY } from '../week/calendar.js';
import { WALKERS } from './walkons.js';
import { FRI, MON, WED, leaveSteps } from './guests.js';

// The cleaner's morning, in the game only (begun by sim/arrival.js). On three
// mornings of the week the night's round is not quite done when Müller comes
// in: the cleaner mops the way in by the open front, the floor shines, and he
// walks straight across it to say good morning to Gabi. The cleaner glares
// after him, sighs, goes over his prints once more, picks up the bucket and
// goes home as his day begins.
//
// The figure is the walk-on of the evening round (sim/guests.js), lent for
// the morning: on a round of its own and stepped with the guests, so a scene
// that wants the cleaner takes them as from any round, and once out of the
// door they are the guests' again. What the floor shows is drawn from
// mopView() by the rain's art (wet.js); nothing here draws a die.

export const MOP_DAYS = [MON, WED, FRI];
export const MOP = {
  // where the cleaner stands, inside the open front and facing the room, and
  // the patch they have done: the tiles of the way in, from beside the
  // reception desk to just short of them (the car park begins at 520)
  at: [504, 147], patch: { from: 456, to: 496, y: 132, h: 10 },
  // minutes the floor takes to dry; the latest minute a morning still finds
  // them at it; real seconds they mop on if he never comes; a print every
  // `stride` pixels, and one more off the patch while his soles are wet
  dry: 30, latest: 482, patience: 40, stride: 6, beyond: 6,
  // the day's: since when, the bucket's feet, his prints, how far the mop
  // has been over them again (a print left of it stands), drying since when
  on: false, began: 0, bucket: null, prints: [], wipedTo: Infinity, dryFrom: null, phase: 'off'
};
export function resetMopping() { Object.assign(MOP, { on: false, began: 0, bucket: null, prints: [], wipedTo: Infinity, dryFrom: null, phase: 'off' }); }

/** What the floor shows at this minute, for the art to draw: how wet the
 *  patch still is (it dries from the minute the bucket is picked up, or in
 *  any case once the morning is long enough over), the prints, the bucket. */
export function mopView(time) {
  if (!MOP.on) return null;
  const from = MOP.dryFrom ?? MOP.began + MOP.dry;
  return { patch: MOP.patch, prints: MOP.prints, wipedTo: MOP.wipedTo, wet: time < from ? 1 : Math.max(0, 1 - (time - from) / MOP.dry),
    bucket: MOP.bucket && time < MOP.began + 2 * MOP.dry ? MOP.bucket : null };
}

/** On a cleaning morning, before he is at the door: the cleaner at it. */
export function beginMopping() {
  resetMopping();
  const g = WALKERS.cleaner, [x, y] = MOP.at;
  if (!MOP_DAYS.includes(DAY) || env.time > MOP.latest || g.on || g.round) return;
  Object.assign(g, { floor: 'eg', x, y, dir: -1, visible: true, state: 'free', round: true, sit: false, pose: 'mop', prop: 'mop', path: [], wait: MOP.patience, inCab: false,
    emote: null, emoteT: 0, talk: 0, aside: false });
  Object.assign(MOP, { on: true, began: env.time, bucket: [x + 11, y + 2], phase: 'mopping' });
  g.plan = [['do', looksUp]];
}

/** Every step while Müller is on his way (sim/arrival.js stepArrival): his
 *  prints, and the cleaner's wait cut short when he steps on and off. */
export function stepMopping(me) {
  if (!MOP.on || !['mopping', 'watching'].includes(MOP.phase)) return;
  const { from, to, y, h } = MOP.patch, g = WALKERS.cleaner;
  const near = me.visible && me.floor === 'eg' && !me.inCab && Math.abs(me.y - y) <= h;
  if (near && me.x <= to && me.x >= from - MOP.beyond) {
    const last = MOP.prints.at(-1);
    if (!last || Math.abs(me.x - last.x) >= MOP.stride) MOP.prints.push({ x: Math.round(me.x), y: Math.round(me.y) + (MOP.prints.length % 2 ? 1 : -1), dir: me.dir });
  }
  if (g.on || g.plan[0]?.[1] !== (MOP.phase === 'mopping' ? looksUp : sighs)) return;
  if (MOP.phase === 'mopping' && near && me.x <= to && me.x >= from) g.wait = 0;
  else if (MOP.phase === 'watching' && me.x < from - MOP.beyond) g.wait = 0;
}

// ---------- the cleaner's steps ----------
function looksUp(g) {
  if (!MOP.prints.length) { packUp(g); return; }
  MOP.phase = 'watching';
  emote(g, 'anger', 2.6);
  g.wait = 12;
  g.plan.push(['do', sighs]);
}
function sighs(g) {
  MOP.phase = 'wiping';
  g.plan.push(['emote', '...'], ['wait', 1.4]);
  // over his prints once more from the door inwards, a stroke at a time:
  // the mop's head reaches a step ahead of the feet
  const prints = [...MOP.prints].sort((a, b) => b.x - a.x);
  for (let i = 0; i < prints.length; i += 2) {
    const p = prints[i + 1] ?? prints[i];
    g.plan.push(['walk', p.x + 8, p.y + 1], ['pose', 'mop', 'mop', -1], ['wait', 0.5], ['do', () => { MOP.wipedTo = Math.min(MOP.wipedTo, p.x); }]);
  }
  g.plan.push(['do', packUp]);
}
function packUp(g) {
  MOP.phase = 'done';
  const [bx, by] = MOP.bucket ?? MOP.at;
  g.plan.push(['walk', bx - 8, by - 1], ['face', 1], ['wait', 0.6],
    ['do', p => { MOP.bucket = null; MOP.dryFrom = env.time; p.pose = 'idle'; p.prop = 'mopbucket'; }], ['wait', 0.4],
    ['do', p => p.plan.push(...leaveSteps(p, 'eg'))]);
}
