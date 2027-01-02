import { hooks } from '../core/hooks.js';
import { WALK_START, putStride, strideSoFar } from '../core/stride.js';
import { CX, FL, HAIR, HAIRBACK, HEAD, HOOD, INK, LEGS, PAL, SKIRT, TORSO, WALK, grid, lx, mirror, mix, put } from './sprites.js';
import { PLACES } from '../sim/places.js';
import { IN_HAND, pin } from './inhand.js';
import { HANDS, handsOf } from './hands.js';
import { AT_EASE, moveOf } from './moods.js';
import { MOVE } from '../core/moves.js';

// ---------- the rest of the cast ----------
HAIR.elster = { ox: 0, oy: 0, g: [
"....OOOOOO....",
"..OOHHHHHHOO..",
".OHHHHHHHHHHO.",
"OHHHHHHHHHHHHO",
"OHHHhHHHHHHHHO",
"OHHhhHHHHHHHHO",
"OHHh..........",
"OHHh..........",
"OHHh..........",
"OHHh..........",
".OOh..........",
"..O...........",
] };
HAIR.markus = { ox: 0, oy: -2, g: [
".......OOOO...",
".....OOHHHHO..",
"...OOHHHHHHHO.",
"..OHHHHHHHHHHO",
".OHHHHHHHHHHHO",
"OHHHHHHHHHHHO.",
"OHHHhHHHHHHO..",
"OHHh..........",
"OHh...........",
"OHh...........",
"OH............",
] };
HAIR.gabi = { ox: -1, oy: -1, g: [
"....OOOOOOOO....",
"..OOHHhHHhHHOO..",
".OHHhHHHHHHhHHO.",
"OHHHHHhHHHHHHHHO",
"OHhHHHHHHHhHHHHO",
"OHHHhHHHHHHhHHO.",
"OHHhHHhHH..HHO..",
"OHhHHh..........",
"OHHhHh..........",
"OhHHhH..........",
"OHHhHO..........",
".OHhO...........",
"..OO............",
] };
HAIR.egon = { ox: 0, oy: 0, g: [
"....OOOOOO....",
"..OOHHHHHHOO..",
".OHHHHHHHHHHO.",
"OHHhHHHHHHHHO.",
"OHHhhHHH..HO..",
"OHh...........",
"OHh...........",
"OH............",
"..............",
"..............",
".........hhhh.",
] };
TORSO.elster = [
".OOOOOOOO.",
"OjJJJJWWJO",
"OjJJJJWWJO",
"OjJJJJJWJO",
"OjJJJJJWJO",
"OjJJJJJWJO",
"OjJJJJJJJO",
"OjJJJJJJJO",
"OjJJJJJJJO",
"OjjjjjjjjO",
".OOOOOOOO.",
];
TORSO.markus = [
".OOOOOOOO.",
"OJJJJJWTWO",
"OjJJJJWYWO",
"OjJJJJJTJO",
"OjJJJJJYJO",
"OjJJJJJTJO",
"OjJJJJJJJO",
"OjJJJJJOJO",
"OjJJJJJJJO",
"OjjjjjjjjO",
".OOOOOOOO.",
];
TORSO.gabi = [
".OOOOOOOO.",
"OdDDDDDDDO",
"OdDTDDDYDO",
"OdDDDYDDDO",
"OdDDDDDTDO",
"OdTDDDDDDO",
"OdDDDYDDDO",
"OdDDDDDTDO",
"OdDTDDDDDO",
"OddddddddO",
".OOOOOOOO.",
];
TORSO.egon = [
".OOOOOOOO.",
"OWWJWWWJWO",
"OWWJWWWJWO",
"OjJJJJJJJO",
"OjJJJJJJJO",
"OjJJJjjJJO",
"OjJJJJJJJO",
"OjJJJJJJJO",
"OjJJJJJJJO",
"OjjjjjjjjO",
".OOOOOOOO.",
];
Object.assign(PAL, {
  elster: { O: INK, S: '#f0c8a8', s: '#d3a283', E: INK, M: '#9a4a3a', H: '#8a5a3a', h: '#6a4128', J: '#8c8657', j: '#6f6a43', W: '#efe6d0', P: '#5f5446', p: '#4a4136', K: '#3a2a20', k: '#24180f', arm: '#8c8657', armF: '#6f6a43' },
  markus: { O: INK, S: '#f2c4a0', s: '#d49f7a', E: INK, M: '#8a3b2e', H: '#1d1d22', h: '#38383f', J: '#5a7479', j: '#46606a', W: '#f4f4f0', T: '#c2304a', Y: '#f2c230', P: '#3f5157', p: '#313f44', K: '#1a1512', k: '#0e0a08', arm: '#5a7479', armF: '#46606a' },
  gabi: { O: INK, S: '#f6d0b4', s: '#e0ae8e', E: INK, M: '#c2304a', H: '#b5482a', h: '#8a3420', D: '#2a9d8f', d: '#1f7a70', T: '#f7d06b', Y: '#f08fb8', P: '#2f3b55', p: '#232c40', K: '#5a2a2a', k: '#3a1818', arm: '#2a9d8f', armF: '#1f7a70' },
  egon: { O: INK, S: '#e8b994', s: '#c9967a', E: INK, M: '#8a3b2e', H: '#b9b9b9', h: '#8f8f8f', W: '#8a96a8', J: '#3e5f99', j: '#2f4a7a', P: '#3e5f99', p: '#2f4a7a', K: '#4a3524', k: '#2e2016', arm: '#8a96a8', armF: '#6f7a8a' }
});
// a gesture (sim/reactions.js) goes over the pose while it lasts and leaves
// it alone; who sleeps keeps sleeping. What it holds up goes over the prop.
export const poseOf = c => (c.gestT > 0 && c.gest && c.pose !== 'sleep' ? c.gest : c.pose);
/** On the telephone, whatever the other hand is doing (staging/phone.js). */
export const onCall = c => !!poseOf(c)?.startsWith('call');
// what a trace has somebody carry (sim/marked.js) is in the hand all day, over what a routine would hold;
// what a played scene has put there (`shows`) goes over both
// what is held pressed to the body rather than carried: the cool pack on
// the shoulder that hit the door, on the arm that cranked fifty drives
export const PRESSED = { coolpack: { front: [2, 3], elbow: [5, 5] } };
export const heldBy = c => (c.gestT > 0 && c.gestProp ? c.gestProp : c.shows || c.carry || c.prop || null);
/** What a played scene has put into a hand (sim/acts.js) is seen in it whatever
 *  the pose: pushing, reaching and cheering are empty-handed otherwise. */
export const scriptedProp = c => (c.gestT > 0 ? null : c.shows || null);
/** And while one hand points, shrugs or has its thumb up, the other one holds
 *  it: the vest, the manual and the telephone vanished just as they were shown. */
const ONE_HANDED = new Set(['point', 'thumbs', 'shrug']);
// on the telephone the other hand has what the script puts there (`phone/tray`)
export const inOtherHand = c => (c.gestT > 0 && ONE_HANDED.has(c.gest) ? c.gestProp || c.shows || null : poseOf(c) === 'phone' && c.shows !== 'phone' ? c.shows || null : null);
/** Which of the sixteen walk frames a figure shows. The frame follows the
 *  ground it has covered (core/stride.js), not the clock:
 *  one frame for every pixel the figure moves on screen, at any speed and
 *  any frame rate, so a foot that is down stays exactly where it was put
 *  down. A walk begins on a passing frame, the legs together as they were
 *  while standing; a step backwards plays the cycle backwards. */
export { WALK_START };
export function walkFrame(c) {
  const n = WALK.length, k = Math.floor(strideSoFar(c) + WALK_START) % n;
  return (k + n) % n;
}
/** Legs that will not bend after a run (src/traces/lines/lunch.js): short
 *  steps either side of the passing frame, one frame every two pixels. */
export const STIFF_STEPS = [4, 5, 4, 3, 12, 13, 12, 11];
// the bent back (render/marks.js `bent`): the head bowed forward over the
// stiff short steps, as if the next one hurt
export const BOW = { fwd: 2, down: 2 };
export const stepsStiff = c => c.gait === 'stiff' || c.gait === 'bent';
export const stiffFrame = c => STIFF_STEPS[((Math.floor(strideSoFar(c) / 2) % STIFF_STEPS.length) + STIFF_STEPS.length) % STIFF_STEPS.length];
// the upper body sits a pixel lower while a foot takes the weight (from just
// before it lands until the legs close), the feet never leave the ground
export const WALK_SINK = [1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1];
// how far the near hand swings: back while the near leg is in front
export const ARM_SWING = [-3, -3, -2, -1, 0, 1, 2, 3, 3, 3, 2, 1, 0, -1, -2, -3];
/** Where each hand goes, measured from its own shoulder (SHOULDER): the near
 *  arm is drawn over the figure, the far one behind it. `elbow`, where a pose
 *  has one, is measured the same way. */
export const DANCE_BEAT = 6.6;
/** The mop swung from side to side, standing or walking. */
const mopArms = t => { const b = Math.round(Math.sin(t * 4.2) * 2); return { front: [6 + b, 3], back: [4 + b, 6], prop: 'mop' }; };
/** The snow shovel (lives/egon.js): pushed along the ground, and at the end
 *  of a stretch lifted with what is on it and swung aside. */
const PUSHES = { front: [7, 3], back: [5, 5], prop: 'snowshovel' };
const shovelArms = t => { const a = t % 1.5; return a < 0.5 ? { front: [7 + Math.round(a * 4), 3], back: [5, 5], prop: 'snowshovel' } : a < 0.95 ? { front: [9, -2], back: [6, 3], prop: 'snowload' } : { front: [10, -1], back: [6, 3], prop: 'snowshovel' }; };
/** Chairs with no desk in front of them (art/floors.js), and what is in the
 *  hands of whoever sits there where the house would have them type: Egon's
 *  chair in the workshop, where he typed into thin air (the operator,
 *  18.12.2026), is where he reads the paper - and with his hands down it lies
 *  in his lap. Drawn only: the simulation still says 'type', so the recorded
 *  days do not see it. */
export const BARE_SEATS = [{ place: 'egonSeat', prop: 'paper' }];
export const bareSeat = c => (c.sit && BARE_SEATS.find(({ place }) => {
  const P = PLACES[place];
  // the house seats them up to two pixels either side of the place
  return c.floor === P.floor && Math.abs(c.x - P.x) <= 3 && Math.abs(c.y - P.y) < 2;
})) || null;
/** The receiver at the ear, and the other hand: the cord round its finger, a
 *  pencil on the pad, the fingers on the desk. */
const curl = (x0, y0, x1, y1, tight) => { const n = Math.max(3, Math.abs(x1 - x0)); for (let i = 0; i <= n; i++) put(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n + Math.sin(i / n * Math.PI) * 3), 1, 1, HANDSET); put(x1 - 1, y1 - (tight ? 1 : 0), 3, 1, HANDSET); };
const pencil = (x, y) => { put(x, y - 4, 1, 4, '#f2c230'); put(x, y, 1, 1, INK); put(x, y - 5, 1, 1, '#f49ac8'); };
const cordArms = t => { const g = t * 3.4, x = 6 + Math.round(Math.cos(g)), y = -4 + Math.round(Math.sin(g)); return { front: [-2, -6], back: [x, y], prop: 'handset', paint: (hx, hy) => curl(hx + 1, hy + 4, hx + 1 + x, hy + 7 + y, Math.sin(g) > 0) }; };
const doodleArms = (c, t) => { const g = t * 5, up = c.sit ? 0 : 2, x = 9 + Math.round(Math.cos(g) * 1.4) - up, y = DESK_TOP + (Math.sin(g) > 0.4 ? -1 : 0) - up; return { front: [-2, -6], back: [x, y], prop: 'handset', paint: (hx, hy) => pencil(hx + 3 + x, hy + 6 + y) }; };
const drumArms = (c, t) => { const q = Math.floor(t * 9) % 12; return { front: [-2, -6], back: c.sit ? [9 + (q < 3 ? q : 1), DESK_TOP - (q === 0 || q === 2 ? 1 : 0)] : FAR_HANG, prop: 'handset' }; };
/** Held away from the ear, and what comes out of it. */
const awayArms = (c, t) => { const q = Math.floor(t * 7) % 4, far = q > 1; return { front: [-11, -8 + (q === 0 ? 1 : 0)], elbow: [-6, 1], back: c.sit ? [5, 5] : FAR_HANG, prop: 'handset', paint: (hx, hy) => { if (q) put(hx + (far ? 4 : 2), hy - (far ? 4 : 3), 1, far ? 5 : 3, '#f4f4ef'); } }; };
/** Seconds since the gesture began, for the moves that are timed from it. */
export const since = (c, t) => Math.max(0, t - (c.gestAt ?? t));
/** On a chair no arm hangs: straight down it ended below the seat, a hand
 *  dangling under the chair (the operator, 22.12.2026). It rests in the lap. */
export const LAP = [4, 7];
const HANGS = 8;
export function armsFor(c, t, moving) {
  const arms = armsOf(c, t, moving);
  return moving ? arms : seated(c, arms);
}
/** The seats with a desk before them, its keyboard under the hands. A desk is
 *  drawn over whoever sits at it, and its top is as high as their shoulder:
 *  a hand reaching out below that went through the wood and showed again
 *  underneath, with everybody who typed (the operator, 22.12.2026). There it
 *  lies on the top. The boss's desk, Gabi's counter and the tables are lower
 *  than any hand. desk.test.mjs holds the list to the desks that are drawn. */
export const DESK_SEATS = ['kevinSeat', 'muellerSeat', 'anteDesk', 'hrSeat', 'openSeat1', 'openSeat2', 'openSeat3', 'eastSeat1', 'eastSeat2', 'lenaSeat', 'chantalSeat', 'elsterSeat', 'markusSeat'];
export const atDesk = c => !!c.sit && !c.ground && c.dir > 0 && DESK_SEATS.some(place => {
  const P = PLACES[place];
  return (c.floor ?? 'og2') === P.floor && Math.abs(c.x - P.x) <= 3 && Math.abs(c.y - P.y) < 2;
});
/** The desk's edge and its top, from the shoulder; and where an elbow stays
 *  before the edge, in sight. */
export const DESK_EDGE = 5, DESK_TOP = -2;
const DESK_ELBOW = [3, 3];
const onDesk = h => (h && h[0] >= DESK_EDGE && h[1] > DESK_TOP ? [Math.max(h[0], 8), DESK_TOP] : h);
/** The elbow of an arm that reaches over the desk: never under its top. */
function deskElbow(h, elbow) {
  if (!h || h[0] < DESK_EDGE) return elbow;
  const [ex, ey] = elbow ?? elbowOf(0, 0, ...h);
  return ex >= DESK_ELBOW[0] && ey > 0 ? DESK_ELBOW : elbow;
}
function seated(c, arms) {
  if (!c.sit || c.ground) return arms;
  const rest = h => (h && h[1] >= HANGS ? LAP : h);
  const out = { ...arms, front: rest(arms.front), back: rest(arms.back) };
  // asleep, the head lies where the hands would
  if (poseOf(c) === 'sleep' || !atDesk(c)) return out;
  // folded arms (no far hand) stay on the chest, before the edge
  if (!out.back) return { ...out, front: out.front && out.front[0] >= DESK_EDGE && out.front[1] > 0 ? [DESK_EDGE - 1, out.front[1]] : out.front };
  const front = onDesk(out.front), back = onDesk(out.back);
  return { ...out, front, back, elbow: deskElbow(front, out.elbow), backElbow: deskElbow(back, null) };
}
function armsOf(c, t, moving) {
  if (moving) {
    // along the corridor with the eyes on the phone
    if (c.reads) return { front: [8, -5 + (Math.floor(t * 3) % 5 === 0 ? 1 : 0)], back: [HANG[0] - ARM_SWING[walkFrame(c)], HANG[1]], prop: 'phone' };
    if (c.prop === 'box') return { front: [7, 2], back: [4, 2], prop: 'box' };
    // the cleaner's mop goes along on the floor, in both hands (sim/mopping.js)
    if (c.prop === 'mop') return mopArms(t);
    if (c.prop === 'snowshovel') return PUSHES;
    // a ball of the snowman rolled along: both hands at it (render/snow.js draws it)
    if (c.prop === 'snowball') return { front: [9, 4], back: [8, 5], prop: null };
    const sw = ARM_SWING[walkFrame(c)], lift = Math.abs(sw) > 2 ? 1 : 0, held = c.shows || c.carry || c.prop || null;
    // a hand that carries something keeps it still; the other one swings
    if (PRESSED[held]) return { ...PRESSED[held], back: [HANG[0] - sw, HANG[1] - lift], prop: held };
    return { front: held ? [3, 7] : [HANG[0] + sw, HANG[1] - lift], back: [HANG[0] - sw, HANG[1] - lift], prop: held };
  }
  const j = Math.round(Math.sin(t * 14));
  const held = heldBy(c), bare = bareSeat(c);
  switch (poseOf(c)) {
    case 'tinker': { const b = Math.round(Math.sin(t * 11)); return { front: [8, 2 + b], back: [4, 4 - b], prop: c.shows || 'driver' }; }
    case 'type': if (bare) return { front: [5, 4], back: FAR_HANG, prop: held || bare.prop };
      // on the keyboard, one hand and then the other
      if (atDesk(c)) return { front: [9, DESK_TOP - (j > 0 ? 1 : 0)], back: [12, DESK_TOP - (j > 0 ? 0 : 1)] };
      return { front: [9, 4 + (j > 0 ? 1 : 0)], back: [5, 5 - (j > 0 ? 1 : 0)] };
    // the hands behind the head: the elbows point out of the picture
    case 'lean': return { front: [-5, -8], elbow: [-1, -4], back: [-7, -8] };
    // a standing doze holds what put him to sleep (sim/items.js)
    case 'sleep': return c.doze && !c.sit ? { front: HANG, back: FAR_HANG, prop: c.doze } : { front: [8, 5], back: [4, 5] };
    // the mobile at the ear, the forearm up the side of the head and not
    // across the face
    case 'phone': return { front: [-4, -8], elbow: [-2, 0], back: FAR_HANG, prop: 'phone' };
    // the desk telephone's handset upright at the ear; the other hand stays
    // on the desk
    case 'call': return { front: [-2, -6], back: c.sit ? [5, 5] : FAR_HANG, prop: 'handset' };
    // what he does through a long call (staging/phone.js): the cord wound round
    // a finger, small circles on the pad, the fingers drumming, a hand at the
    // brow, the receiver against the chest, between ear and shoulder with both
    // hands on the keys, and away from the ear when somebody shouts down it
    case 'callcord': return cordArms(t);
    case 'calldoodle': return doodleArms(c, t);
    case 'calldrum': return drumArms(c, t);
    case 'callbrow': return { front: [-2, -6], back: [9, -9 + (Math.floor(t * 1.6) % 3 === 0 ? 1 : 0)], prop: 'handset' };
    case 'callchest': return { front: [3, 3], elbow: [0, 7], back: c.sit ? [5, 5] : FAR_HANG, prop: 'handset' };
    case 'callclamp': return { front: [9, DESK_TOP - (j > 0 ? 1 : 0)], back: [12, DESK_TOP - (j > 0 ? 0 : 1)], prop: 'handset', at: [-11, -3 + (j > 0 ? 1 : 0)] };
    case 'callaway': return awayArms(c, t);
    // reading the smartphone, held up before the face; the thumb types now and then
    case 'chat': return { front: [8, -5 + (Math.floor(t * 3) % 5 === 0 ? 1 : 0)], back: FAR_HANG, prop: 'phone' };
    // an arm raised goes up in front of the face, bent at the elbow: straight
    // from the shoulder it ran across the eyes, and straight and forward it
    // would be a salute
    case 'phoneup': return { front: [8, -12 + j], elbow: [7, -2], back: FAR_HANG, prop: 'phone' };
    case 'selfie': return { front: [9, -10], elbow: [6, -2], back: FAR_HANG, prop: 'phone' };
    case 'carry': return { front: [7, 2], back: [4, 2], prop: held };
    case 'wash': return { front: [9, 3 + Math.round(Math.sin(t * 8) * 1.5)], back: [5, 4], prop: null };
    case 'write': return { front: [7, -4 + (j > 0 ? 1 : 0)], back: FAR_HANG, prop: held };
    case 'inspect': return { front: [9, -1], back: [4, 1], prop: held };
    case 'reach': return { front: [7, -13], elbow: [6, -4], back: [7, -12] };
    case 'point': return { front: [11, -2], back: FAR_HANG };
    case 'yell': return { front: [7, -8 + Math.round(Math.sin(t * 18))], elbow: [6, 0], back: FAR_HANG, prop: held === 'phone' ? 'phone' : null };
    case 'kick': return { front: [7, -8 + Math.round(Math.sin(t * 18))], elbow: [6, 0], back: [-4, 2] };
    case 'thumbs': return { front: [6, -1], back: FAR_HANG, prop: 'thumb' };
    case 'cross': return { front: [7, 3], back: null };
    case 'shrug': return { front: [7, -3], back: [-6, -3] };
    case 'cheer': return { front: [7, -12], elbow: [6, -3], back: [2, -15] };
    case 'wave': return { front: [7 + Math.round(Math.sin(t * 12) * 1.5), -9], elbow: [6, -1], back: FAR_HANG };
    case 'drink': return { front: [5, -6], back: FAR_HANG, prop: held };
    case 'show': return { front: [8, -6], elbow: [6, 1], back: FAR_HANG, prop: held };
    case 'look': return { front: [5, 4], back: FAR_HANG, prop: held };
    // what only a played scene asks for (sim/acts.js): a jackhammer in both
    // hands, a broom, a hand scratching the head, arms wrapped round oneself
    // in the cold, both hands against something heavy
    case 'drill': { const b = Math.round(Math.sin(t * 38)); return { front: [8, 4 + b], back: [5, 4 + b], prop: 'jack' }; }
    case 'sweep': { const b = Math.round(Math.sin(t * 5) * 2); return { front: [6 + b, 3], back: [4 + b, 6], prop: 'broom' }; }
    case 'mop': return mopArms(t);
    case 'shovel': return shovelArms(t);
    case 'scratch': return { front: [3 + Math.round(Math.sin(t * 9)), -14], elbow: [7, -6], back: FAR_HANG, prop: held };
    case 'shiver': { const b = Math.round(Math.sin(t * 24)); return { front: [6 + b, 2], back: [5 - b, 4] }; }
    case 'push': return { front: [10, 0], back: [9, 2] };
    case 'clap': { const b = Math.sin(t * 13) > 0 ? 0 : 3; return { front: [8, -4 - b], elbow: [5, 1], back: [8, -3 + b] }; }
    // one arm up, one down, and the other way round; a glass goes along
    case 'dance': return Math.sin(t * DANCE_BEAT) > 0 ? { front: [7, -11], elbow: [6, -3], back: [-5, 1], prop: held } : { front: [6, 1], back: [3, -13], prop: held };
    case 'tread': { const s = Math.round(Math.sin(t * 8.6) * 3); return held ? { front: [7, 1], back: [4, 2], prop: held } : { front: [4 + s, 2], elbow: [1, 5], back: [2 - s, 3] }; }
    case 'nod': return { front: [6, 1], back: FAR_HANG, prop: held };
    // what a hand does with an item of the backpack (sim/items.js), timed
    // from the gesture's own start (`gestAt`): a squeeze, a bite or a stab
    // begins when the gesture does, whatever the clock says
    case 'hold': return { front: [8, -2], back: FAR_HANG, prop: held };
    case 'squeeze': { const on = since(c, t) % MOVE.squeeze < MOVE.squeeze * 0.45; return { front: [7, -2 + (on ? 1 : 0)], back: FAR_HANG, prop: on ? 'ballflat' : 'ball' }; }
    case 'toss': { const q = (since(c, t) % MOVE.toss) / MOVE.toss; return { front: [7, q < 0.12 || q > 0.88 ? 0 : -1], back: FAR_HANG, prop: 'ball', at: [0, -Math.round(4 * MOVE.tossUp * q * (1 - q))] }; }
    case 'bounce': { const q = (since(c, t) % MOVE.bounce) / MOVE.bounce; return { front: [9, -7], elbow: [6, 0], back: FAR_HANG, prop: 'ball', at: [1, Math.round(MOVE.bounceDown * Math.sin(Math.PI * q))] }; }
    case 'bite': return { front: since(c, t) < MOVE.bite ? [5, -5] : [8, -2], back: FAR_HANG, prop: held };
    case 'knock': return { front: since(c, t) % MOVE.knock > MOVE.knock * 0.7 ? [9, 3] : [9, -3], back: FAR_HANG, prop: held };
    case 'dunk': { const g = since(c, t); return { front: g > 0.25 && g < 0.75 ? [10, 5] : [8, -2], back: FAR_HANG, prop: held }; }
    // the can tipped up at the mouth, a little higher than a sip ('drink')
    case 'chug': return { front: [5, -7], back: FAR_HANG, prop: held, at: [0, -1] };
    // the doll in the near hand, the pin in the far one coming down into it
    case 'stab': {
      const g = since(c, t), d = g < MOVE.stab ? Math.round((1 - g / MOVE.stab) * 7) : 0;
      return { front: [8, -3], back: g < MOVE.stab ? [10, -13 - d] : FAR_HANG, prop: held, paint: (hx, hy) => pin(hx + 2, hy - 11 - d) };
    }
    case 'twist': { const on = Math.floor(since(c, t) / MOVE.twist) % 2 === 1; return { front: [8, -3], back: on ? [10, -9] : [9, -6], prop: on ? 'dolltwist' : 'dollbare' }; }
    case 'whisper': return { front: [4, -6], back: FAR_HANG, prop: held };
    case 'pop': return { front: [8, -2], back: [7, -1 + (Math.floor(since(c, t) / MOVE.pop) % 2)], prop: 'wrap' };
    case 'wring': { const s = Math.sin(since(c, t) * 34) > 0 ? 1 : -1; return { front: [8, -3 + s], back: [7, -2 - s], prop: 'wrap' }; }
    case 'raise': return { front: [6, -13], elbow: [6, -4], back: FAR_HANG, prop: held };
    // the hand above the near eye, the forearm up beside the face, not across it
    case 'brow': return { front: [4, -12], elbow: [7, -3], back: FAR_HANG, prop: held };
    case 'jiggle': { const k = Math.sin(since(c, t) * 40) > 0 ? 1 : 0; return { front: [7 + k, -6 - k], back: FAR_HANG, prop: held }; }
    case 'typefast': { const k = Math.sin(t * 44) > 0 ? 1 : 0; if (atDesk(c)) return { front: [9, DESK_TOP - k], back: [12, DESK_TOP - 1 + k] }; return { front: [9, 4 + k], back: [5, 5 - k] }; }
    // what the boss does when the pin goes in: up with both arms, then a hand
    // to the small of the back
    case 'jolt': return { front: [8, -11], elbow: [7, -4], back: [-5, -11] };
    case 'clutch': return { front: [-7, 5], elbow: [-6, 0], back: FAR_HANG };
    // seated, the hands rest in the lap; what is pressed to the body stays there
    default: if (PRESSED[held]) return { ...PRESSED[held], back: c.sit ? LAP : FAR_HANG, prop: held };
      if (bare && !held && poseOf(c) === 'idle') return { front: [3, 7], back: [4, 7], prop: bare.prop };
      return { front: held ? [3, 7] : c.sit ? LAP : HANG, back: c.sit ? LAP : FAR_HANG, prop: held };
  }
}

export const HANDSET = '#ded5b8';
// ---------- the arm ----------
// Two pieces, shoulder to elbow and elbow to hand, each ARM_PIECE long, so a
// hanging hand reaches past the hip; up to 7.2 an arm was one straight piece
// that ended at the belt. The elbow bends the one way an elbow bends: the
// forearm turns forward and up from the upper arm, never back, so a pose only
// says where the hand goes. Where the arm points out of the picture (the
// phone at the ear, the hands behind the head) no elbow in the picture would
// do, and the pose names its own.
// The near shoulder sits in the middle of the torso, where a side view puts
// it, and leaves the shirt and tie in front of it; the far one is a pixel
// further back. Out of reach, an arm is straight and the hand still where the
// pose put it, so a prop never floats.
export const SHOULDER = { near: 0, far: -1, y: -19 };
export const ARM_PIECE = 5;
export const HANG = [1, 10], FAR_HANG = [0, 10];
export function elbowOf(sx, sy, hx, hy) {
  const A = ARM_PIECE, dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy);
  if (d < 1) return [sx + 1, sy + A];
  if (d >= 2 * A) return [sx + dx / 2, sy + dy / 2];
  const turn = Math.acos(d / (2 * A)), base = Math.atan2(dy, dx);
  for (const s of [-1, 1]) {
    const ex = sx + Math.cos(base + s * turn) * A, ey = sy + Math.sin(base + s * turn) * A;
    // upper arm × forearm is negative where the forearm turns forward from it
    if ((ex - sx) * (hy - ey) - (ey - sy) * (hx - ex) <= 0) return [ex, ey];
  }
}
export const segment = (x0, y0, x1, y1) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), pts = [];
  for (let i = 0; i <= n; i++) pts.push([Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n)]);
  return pts;
};
/** The arm's pixels from shoulder to hand, through the elbow, which is the
 *  list's `elbow`-th. */
export function armPoints(sx, sy, hx, hy, elbow = null) {
  const [ex, ey] = elbow || elbowOf(sx, sy, hx, hy), a = segment(sx, sy, Math.round(ex), Math.round(ey));
  return Object.assign(a.concat(segment(...a[a.length - 1], hx, hy).slice(1)), { elbow: a.length - 1 });
}
// The near sleeve catches the light. Where the arm lies on the body it casts a
// shadow behind and below it, in the body's own colour darkened; against the
// room it keeps the ink outline everything has. A full ink ring over the body
// is what made the arm look stuck on.
export const SLEEVE_LIGHT = 0.12, SLEEVE_SHADOW = 0.65;
/** `under(x, y)` is the colour of the body beneath a pixel, or null where
 *  there is room or the body's own outline; the far arm, behind everything,
 *  goes without and is ringed in ink. */
// (the pixels round a sleeve are marked in one table kept for all of them: a
// Set of them, made anew for every arm, was a fifth of a figure's time)
const SLEEVE = new Uint8Array(48 * 48);
export function arm(sx, sy, hx, hy, col, skin, under = null, elbow = null) {
  const pts = armPoints(sx, sy, hx, hy, elbow), n = pts.length - 1;
  if (!under) for (const [x, y] of pts) put(x - 1, y - 1, 4, 4, INK);
  else {
    // the sleeve's own pixels, then those round it: 1 inside, 2 at the edge, 4 on the lee side
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of pts) { x0 = Math.min(x0, x - 1); y0 = Math.min(y0, y - 1); x1 = Math.max(x1, x + 3); y1 = Math.max(y1, y + 3); }
    const w = x1 - x0, h = y1 - y0, on = w * h <= SLEEVE.length ? SLEEVE.fill(0, 0, w * h) : new Uint8Array(w * h);
    for (const [x, y] of pts) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) on[(y + j - y0) * w + x + i - x0] = 1;
    for (const [x, y] of pts) for (let i = -1; i < 3; i++) for (let j = -1; j < 3; j++) {
      const k = (y + j - y0) * w + x + i - x0;
      if (on[k] !== 1) on[k] |= i < 0 || j > 1 ? 6 : 2;
    }
    for (let k = 0; k < w * h; k++) {
      if (on[k] < 2) continue;
      const ex = x0 + k % w, ey = y0 + Math.floor(k / w), c = under(ex, ey);
      if (!c) put(ex, ey, 1, 1, INK);
      else if (on[k] & 4) put(ex, ey, 1, 1, mix(c, INK, SLEEVE_SHADOW));
    }
  }
  pts.forEach(([x, y], i) => put(x, y, 2, 2, i >= n - 1 ? skin : col));
}
// The torso's cut: the back shoulder rounds off under the hair, and the waist
// is a pixel narrower each side, so the jacket meets the trousers at their
// width instead of standing over them like a box. A sheet without a hem (a
// dress, which the skirt carries on) keeps its waist. Cut once per sheet; the
// cast that borrows one (art/cast.js) shares its cut.
export const CUT = new WeakMap();
export function cutTorso(g) {
  let rows = CUT.get(g);
  if (rows) return rows;
  rows = g.slice();
  const last = rows.length - 1;
  rows[1] = '.O' + rows[1].slice(2);
  if (/^\.O+\.$/.test(rows[last])) {
    rows[last] = '..' + 'O'.repeat(rows[last].length - 4) + '..';
    rows[last - 1] = '.O' + rows[last - 1].slice(2, -2) + 'O.';
  }
  CUT.set(g, rows);
  return rows;
}

export function prop(kind, hx, hy, skin) {
  switch (kind) {
    case 'mug': put(hx + 1, hy - 3, 5, 5, INK); put(hx + 2, hy - 2, 3, 3, '#f1f1ea'); put(hx + 2, hy - 2, 3, 1, '#5b3a24'); put(hx, hy - 2, 1, 2, INK); break;
    // Egon's flask, green with a steel cup for a lid: he drinks no coffee
    // (meet_beamer_1), and nothing out of the IT floor's machine
    case 'thermos': put(hx + 1, hy - 6, 5, 9, INK); put(hx + 2, hy - 5, 3, 2, '#c9cfd6'); put(hx + 2, hy - 3, 3, 5, '#3f7a4a'); put(hx + 2, hy - 2, 1, 3, '#6aa877'); break;
    // the house's keys on one ring: too many, and the right one always the third
    case 'keyring':
      put(hx, hy - 3, 5, 4, INK); put(hx + 1, hy - 2, 3, 2, '#c9cfd6'); put(hx + 2, hy - 2, 1, 1, INK);
      put(hx, hy + 1, 1, 4, '#d4b24a'); put(hx + 2, hy + 1, 1, 5, '#c9cfd6'); put(hx + 4, hy + 1, 1, 3, '#d4b24a');
      put(hx, hy + 5, 1, 1, INK); put(hx + 2, hy + 6, 1, 1, INK); put(hx + 4, hy + 4, 1, 1, INK);
      break;
    // Gabi's: the nail file at the counter, silver; the rubber stamp, its
    // handle red; the old umbrella out of the lost property, rolled; the
    // watering can for the plant by the bench
    case 'nailfile': put(hx + 1, hy - 5, 2, 7, INK); put(hx + 1, hy - 4, 1, 4, '#d6dbe0'); put(hx + 1, hy, 1, 1, '#e8a0b4'); break;
    case 'stamp': put(hx, hy - 5, 5, 8, INK); put(hx + 1, hy - 4, 3, 3, '#b8382f'); put(hx + 2, hy - 1, 1, 2, '#8a6a4a'); put(hx, hy + 1, 5, 2, '#2a2f38'); break;
    case 'umbrella': put(hx + 1, hy - 9, 4, 12, INK); put(hx + 2, hy - 8, 2, 8, '#3f5f8a'); put(hx + 2, hy, 1, 3, '#c9cfd6'); put(hx + 3, hy + 2, 2, 1, '#8a6a4a'); break;
    case 'wateringcan': put(hx - 1, hy - 4, 7, 6, INK); put(hx, hy - 3, 5, 4, '#4f9a6a'); put(hx + 5, hy - 6, 3, 2, INK); put(hx + 6, hy - 5, 2, 1, '#4f9a6a'); put(hx + 1, hy - 3, 3, 1, '#7fc69a'); break;
    case 'iced': put(hx + 1, hy - 5, 5, 7, INK); put(hx + 2, hy - 4, 3, 5, '#e3bf93'); put(hx + 2, hy - 4, 3, 1, '#fbf1e2'); put(hx + 4, hy - 7, 1, 3, '#f08fb8'); break;
    // the green smoothie from the feel-good meeting, a green straw
    // two green ones at once, his and hers
    case 'smoothies': for (const dx of [-3, 3]) { put(hx + dx, hy - 5, 5, 7, INK); put(hx + dx + 1, hy - 4, 3, 5, '#7fb83a'); put(hx + dx + 1, hy - 4, 3, 1, '#b5dc78'); put(hx + dx + 3, hy - 7, 1, 3, '#4f8a2a'); } break;
    case 'slushie': put(hx + 1, hy - 5, 6, 8, INK); put(hx + 2, hy - 4, 4, 6, '#d9304a'); put(hx + 2, hy - 4, 4, 2, '#ff8aa0'); put(hx + 3, hy - 3, 1, 1, '#ffffff'); put(hx + 5, hy - 8, 1, 4, '#f4f4ef'); break;
    case 'smoothie': put(hx + 1, hy - 5, 5, 7, INK); put(hx + 2, hy - 4, 3, 5, '#7fb83a'); put(hx + 2, hy - 4, 3, 1, '#b5dc78'); put(hx + 4, hy - 7, 1, 3, '#4f8a2a'); break;
    case 'binder': put(hx + 1, hy - 5, 6, 11, INK); put(hx + 2, hy - 4, 4, 9, '#b57f48'); put(hx + 2, hy - 3, 4, 4, '#f4f4ef'); put(hx + 3, hy - 2, 2, 1, '#e0453a'); break;
    case 'folder': put(hx + 1, hy - 4, 4, 9, INK); put(hx + 2, hy - 3, 2, 7, '#8b2d2d'); break;
    case 'clipboard': put(hx + 1, hy - 5, 6, 8, INK); put(hx + 2, hy - 4, 4, 6, '#a5774a'); put(hx + 3, hy - 3, 2, 4, '#f4f4ef'); break;
    // a camera for the wall, not yet on it; the barrier tape somebody tore off
    case 'seccam': put(hx - 1, hy - 6, 11, 6, INK); put(hx, hy - 5, 7, 4, '#c9cfd6'); put(hx + 7, hy - 5, 2, 4, '#8fe0ee'); put(hx + 1, hy - 4, 1, 1, '#e0453a'); put(hx + 2, hy, 2, 3, INK); break;
    case 'barriertape': for (let i = 0; i < 9; i++) put(hx + [0, 1, 2, 2, 1, 0, 0, 1, 1][i], hy - 4 + i * 2, 4, 2, i % 2 ? '#e0453a' : '#f4f4ef'); break;
    case 'can': put(hx + 1, hy - 3, 4, 5, INK); put(hx + 2, hy - 2, 2, 3, '#5fd35f'); break;
    case 'driver': put(hx + 2, hy, 2, 1, '#f2c230'); put(hx + 4, hy, 2, 1, '#b8c2ca'); break;
    // the good one out of the technician's case, held up: a stout grip, a long blade
    case 'screwdriver': put(hx, hy - 4, 5, 8, INK); put(hx + 1, hy - 3, 3, 6, '#3f9a4a'); put(hx + 2, hy - 3, 1, 6, '#7fd68a'); put(hx + 1, hy - 12, 3, 8, INK); put(hx + 2, hy - 11, 1, 7, '#dfe6ec'); break;
    case 'phone': put(hx + 1, hy - 2, 3, 4, INK); put(hx + 2, hy - 1, 1, 2, '#9fd8ff'); break;
    // the handset of a desk telephone, beige as the house bought them: the
    // earpiece behind the hand, the mouthpiece before it (art/furniture.js
    // deskPhone draws the set it was lifted from)
    case 'handset':
      put(hx - 2, hy - 5, 4, 7, INK); put(hx - 1, hy, 4, 4, INK);
      put(hx - 1, hy - 4, 2, 5, HANDSET); put(hx, hy + 1, 2, 2, HANDSET);
      put(hx - 1, hy - 1, 2, 2, skin);
      break;
    case 'thumb': put(hx - 1, hy - 3, 3, 4, INK); put(hx, hy - 2, 1, 2, skin); break;
    case 'box': put(hx - 4, hy - 6, 11, 8, INK); put(hx - 3, hy - 5, 9, 6, '#c08a52'); put(hx - 3, hy - 3, 9, 1, '#9a6a3a'); break;
    // Chantal's golden packet with its ribbon
    case 'goldbox': put(hx - 3, hy - 7, 10, 9, INK); put(hx - 2, hy - 6, 8, 7, '#f2c230'); put(hx - 2, hy - 6, 8, 1, '#ffe89a'); put(hx - 2, hy, 8, 1, '#b98a1c'); put(hx + 1, hy - 6, 2, 7, '#f4f4ef'); put(hx - 1, hy - 9, 3, 2, INK); put(hx + 2, hy - 9, 3, 2, INK); put(hx, hy - 8, 1, 1, '#f4f4ef'); put(hx + 3, hy - 8, 1, 1, '#f4f4ef'); break;
    case 'pinkbox': put(hx - 4, hy - 6, 11, 8, INK); put(hx - 3, hy - 5, 9, 6, '#f49ac8'); put(hx + 1, hy - 5, 1, 6, '#ffffff'); break;
    case 'mail': put(hx + 1, hy - 3, 6, 5, INK); put(hx + 2, hy - 2, 4, 3, '#f4f4ef'); put(hx + 3, hy - 1, 2, 1, '#c9cfd6'); break;
    // a bag with five packs of paper in it, square as they are (rep_elster_nemesis_2b)
    case 'squarebag': put(hx - 2, hy - 1, 7, 2, INK); put(hx - 6, hy + 1, 15, 12, INK); put(hx - 5, hy + 2, 13, 10, '#8a5a32'); put(hx - 5, hy + 2, 13, 2, '#a8733f'); put(hx - 4, hy + 5, 5, 6, '#6e4526'); put(hx + 2, hy + 5, 5, 6, '#6e4526'); put(hx, hy + 1, 3, 1, '#f4f4ef'); put(hx + 1, hy + 3, 1, 2, '#f2c230'); break;
    case 'bag': put(hx - 1, hy, 4, 4, INK); put(hx, hy + 1, 2, 2, '#e9dcc3'); break;
    // a bin bag tied at the neck, and the coffee pot with its last centimetre
    case 'binbag': put(hx - 1, hy - 1, 5, 3, INK); put(hx - 4, hy + 2, 11, 11, INK); put(hx - 3, hy + 3, 9, 9, '#3a414c'); put(hx - 2, hy + 4, 2, 5, '#6a7482'); put(hx, hy, 2, 2, '#f2c230'); break;
    case 'pot': put(hx + 1, hy - 5, 9, 9, INK); put(hx + 2, hy - 4, 7, 7, '#cfe9f7'); put(hx + 2, hy + 1, 7, 2, '#5b3a24'); put(hx + 3, hy - 4, 1, 4, '#ffffff'); put(hx + 2, hy - 6, 7, 2, INK); put(hx - 1, hy - 3, 3, 1, INK); put(hx - 1, hy - 2, 1, 4, INK); put(hx - 1, hy + 2, 3, 1, INK); put(hx + 10, hy - 5, 1, 2, INK); break;
    // what the machine is fed: the jute sack out of the store, and the good
    // beans in their green paper bag
    case 'beansack': put(hx - 3, hy - 9, 8, 3, INK); put(hx - 2, hy - 8, 6, 2, '#a5834e'); put(hx - 4, hy - 7, 11, 11, INK); put(hx - 3, hy - 5, 9, 8, '#c9a76c'); put(hx - 2, hy - 6, 7, 1, '#a5834e'); put(hx - 3, hy + 1, 9, 2, '#a5834e'); put(hx, hy - 3, 3, 3, '#6b3f22'); put(hx + 1, hy - 2, 1, 1, '#c9a76c'); break;
    case 'beans': put(hx, hy - 6, 7, 9, INK); put(hx + 1, hy - 5, 5, 7, '#4f8f4a'); put(hx + 1, hy - 5, 5, 1, '#e9dcc3'); put(hx + 2, hy - 3, 3, 3, '#e9dcc3'); put(hx + 3, hy - 2, 1, 1, '#6b3f22'); break;
    case 'laptop': put(hx - 2, hy - 5, 10, 7, INK); put(hx - 1, hy - 4, 8, 5, '#9aa3ad'); put(hx, hy - 3, 6, 2, '#cfe3f2'); break;
    // Chantal's, with duct tape over its camera
    case 'tapedlaptop': put(hx - 2, hy - 5, 10, 7, INK); put(hx - 1, hy - 4, 8, 5, '#9aa3ad'); put(hx, hy - 3, 6, 2, '#23262d'); put(hx, hy - 7, 6, 4, INK); put(hx + 1, hy - 6, 4, 3, '#c9cfd6'); put(hx + 1, hy - 5, 4, 1, '#8a929c'); break;
    case 'sippy': put(hx + 1, hy - 4, 5, 6, INK); put(hx + 2, hy - 3, 3, 4, '#5aa9ff'); put(hx + 2, hy - 3, 3, 1, '#f2c230'); put(hx + 3, hy - 6, 1, 2, INK); put(hx, hy - 2, 1, 2, '#f08fb8'); put(hx + 6, hy - 2, 1, 2, '#f08fb8'); break;
    case 'ice': put(hx - 1, hy - 5, 8, 6, INK); put(hx, hy - 4, 6, 4, '#cfe9ff'); put(hx + 1, hy - 3, 2, 1, '#ffffff'); put(hx + 3, hy - 2, 2, 1, '#f08f7a'); break;
    case 'fan': put(hx, hy - 12, 5, 11, INK); put(hx - 3, hy - 9, 11, 5, INK); put(hx - 2, hy - 11, 9, 9, INK); put(hx, hy - 11, 5, 9, '#e9ecef'); put(hx - 2, hy - 9, 9, 5, '#e9ecef'); put(hx - 1, hy - 10, 7, 7, '#e9ecef'); put(hx + 2, hy - 11, 1, 9, '#7a8592'); put(hx - 2, hy - 7, 9, 1, '#7a8592'); put(hx + 1, hy - 8, 3, 3, '#3f7fd0'); put(hx + 2, hy - 1, 1, 2, INK); put(hx, hy + 1, 5, 1, INK); break;
    case 'frame': put(hx, hy - 5, 8, 7, INK); put(hx + 1, hy - 4, 6, 5, '#e08a3a'); put(hx + 2, hy - 4, 1, 1, '#f4f4ef'); break;
    case 'paper': put(hx, hy - 6, 6, 8, INK); put(hx + 1, hy - 5, 4, 6, '#e9e4d6'); put(hx + 1, hy - 4, 4, 1, '#8a8f99'); put(hx + 1, hy - 2, 3, 1, '#8a8f99'); break;
    case 'pinksheet': put(hx, hy - 6, 6, 8, INK); put(hx + 1, hy - 5, 4, 6, '#f49ac8'); put(hx + 1, hy - 4, 4, 1, '#c2568f'); put(hx + 1, hy - 2, 3, 1, '#c2568f'); break;
    // the screw left over from Kevin's fan, and his backpack
    case 'screw': put(hx + 1, hy - 4, 4, 2, INK); put(hx + 2, hy - 2, 2, 5, INK); put(hx + 2, hy - 3, 2, 1, '#c9cfd6'); put(hx + 2, hy - 1, 1, 3, '#c9cfd6'); break;
    case 'rucksack': put(hx - 3, hy - 8, 12, 13, INK); put(hx - 2, hy - 7, 10, 11, '#3f7fd0'); put(hx - 2, hy - 7, 10, 3, '#2f5f9e'); put(hx, hy - 1, 6, 4, '#2f5f9e'); put(hx + 1, hy - 10, 4, 2, INK); break;
    // the boss's vision of the week, printed in colour (fm_board_paperless)
    case 'vision': put(hx, hy - 6, 8, 8, INK); put(hx + 1, hy - 5, 6, 6, '#f4f4ef'); put(hx + 1, hy - 5, 6, 2, '#3b82c4'); put(hx + 1, hy - 2, 2, 3, '#2f9e5b'); put(hx + 3, hy - 1, 2, 2, '#e0a91a'); put(hx + 5, hy - 3, 2, 4, '#d94141'); break;
    case 'bucket': put(hx - 2, hy - 3, 8, 7, INK); put(hx - 1, hy - 2, 6, 5, '#8a96a8'); put(hx - 1, hy - 2, 6, 1, '#5aa9ff'); break;
    // the waste-paper bin, a stub glowing in it (sq_smoke_1)
    case 'smokebin': put(hx - 2, hy - 5, 9, 10, INK); put(hx - 1, hy - 4, 7, 8, '#5c6474'); put(hx - 1, hy - 4, 7, 1, '#7d848f'); put(hx, hy - 6, 5, 2, '#2a2522'); put(hx + 1, hy - 6, 1, 1, '#ff8a3a'); put(hx + 3, hy - 5, 1, 1, '#c0392b'); break;
    // the game's items, held up when an answer uses, takes or gives one (ITEM_PROP)
    case 'carjack': put(hx - 2, hy + 3, 11, 3, INK); put(hx - 1, hy + 4, 9, 1, '#c0392b'); for (let i = 0; i < 4; i++) { put(hx + i, hy + 2 - i, 2, 1, INK); put(hx + 6 - i, hy + 2 - i, 2, 1, INK); } put(hx, hy - 3, 8, 2, INK); put(hx + 1, hy - 3, 6, 1, '#c0392b'); put(hx + 9, hy + 1, 4, 1, '#7d858e'); break;
    case 'jack': put(hx - 4, hy - 1, 9, 3, INK); put(hx - 3, hy, 7, 1, '#5c6474'); put(hx - 2, hy + 1, 6, 8, INK); put(hx - 1, hy + 2, 4, 6, '#f2b21c'); put(hx - 1, hy + 5, 4, 1, '#c98d10'); put(hx, hy + 9, 2, 6, INK); break;
    // the head lies on the floor as the broom's does: grey strings, wet at the ends
    case 'mop':
      for (let i = 0; i < 18; i++) put(hx - 3 + Math.round(i / 3), hy - 6 + i, 1, 1, i % 9 ? '#a5774a' : '#c9995f');
      put(hx, hy + 10, 5, 2, INK);
      put(hx - 2, hy + 11, 10, 4, INK); put(hx - 1, hy + 11, 8, 3, '#d3d8de');
      put(hx + 1, hy + 12, 1, 2, '#9aa3ad'); put(hx + 4, hy + 12, 1, 2, '#9aa3ad'); put(hx - 1, hy + 13, 8, 1, '#b4bcc6');
      break;
    // going home: the bucket in the hand and the mop standing in it
    case 'mopbucket':
      put(hx + 2, hy - 16, 3, 14, INK); put(hx + 3, hy - 15, 1, 13, '#a5774a');
      put(hx - 2, hy - 3, 8, 7, INK); put(hx - 1, hy - 2, 6, 5, '#8a96a8'); put(hx - 1, hy - 2, 6, 1, '#5aa9ff');
      put(hx, hy - 4, 2, 1, '#d9dde2'); put(hx + 4, hy - 4, 1, 1, '#b9c0c8');
      break;
    // a handful of snow; rolled along, the ball is render/snow.js's
    case 'snowball': put(hx - 1, hy - 2, 5, 5, INK); put(hx, hy - 1, 3, 3, '#f3f7fb'); break;
    // a wide blade at the end of the stick, with or without snow on it
    case 'snowload': case 'snowshovel':
      for (let i = 0; i < 16; i++) put(hx - 4 + Math.round(i / 2), hy - 5 + i, 1, 1, i % 8 ? '#a5774a' : '#c9995f');
      put(hx + 2, hy + 8, 9, 5, INK); put(hx + 3, hy + 9, 7, 3, '#d94141'); put(hx + 3, hy + 9, 7, 1, '#f0726a'); put(hx + 3, hy + 12, 7, 1, '#c9cfd6');
      if (kind === 'snowload') { put(hx + 3, hy + 5, 7, 4, '#f3f7fb'); put(hx + 4, hy + 4, 4, 1, '#ffffff'); put(hx + 3, hy + 8, 7, 1, '#cfdbe8'); }
      break;
    case 'brush': put(hx - 2, hy - 1, 10, 3, INK); put(hx - 1, hy, 5, 1, '#f49ac8'); put(hx + 4, hy - 3, 4, 3, INK); put(hx + 5, hy - 3, 2, 2, '#f4f4ef'); break;
    case 'broom': for (let i = 0; i < 18; i++) put(hx - 3 + Math.round(i / 3), hy - 6 + i, 1, 1, i % 9 ? '#a5774a' : '#c9995f'); put(hx - 1, hy + 11, 9, 4, INK); put(hx, hy + 12, 7, 3, '#d8b04a'); break;
    case 'hammer': put(hx + 1, hy - 6, 3, 9, INK); put(hx + 2, hy - 5, 1, 7, '#a5774a'); put(hx - 1, hy - 9, 7, 4, INK); put(hx, hy - 8, 5, 2, '#8a96a8'); break;
    case 'tape': put(hx, hy - 4, 6, 6, INK); put(hx + 1, hy - 3, 4, 4, '#8a8f98'); put(hx + 2, hy - 2, 2, 2, '#3a3f48'); break;
    case 'donut': put(hx, hy - 4, 6, 6, INK); put(hx + 1, hy - 3, 4, 4, '#f49ac8'); put(hx + 2, hy - 2, 2, 2, '#c08a52'); break;
    case 'ties': put(hx, hy - 7, 3, 9, INK); put(hx + 1, hy - 6, 1, 7, '#4a4f5a'); put(hx + 3, hy - 8, 3, 10, INK); put(hx + 4, hy - 7, 1, 8, '#4a4f5a'); break;
    case 'headphones': put(hx - 1, hy - 7, 9, 3, INK); put(hx, hy - 6, 7, 1, '#4a4f5a'); put(hx - 1, hy - 4, 3, 6, INK); put(hx, hy - 3, 1, 4, '#c9cfd6'); put(hx + 5, hy - 4, 3, 6, INK); put(hx + 6, hy - 3, 1, 4, '#c9cfd6'); break;
    case 'usb': put(hx + 1, hy - 5, 4, 7, INK); put(hx + 2, hy - 3, 2, 4, '#e0453a'); put(hx + 2, hy - 4, 2, 1, '#c9cfd6'); break;
    case 'cable': put(hx, hy - 4, 6, 6, INK); put(hx + 1, hy - 3, 4, 4, '#3f7fd0'); put(hx + 2, hy - 2, 2, 2, INK); put(hx + 4, hy + 1, 3, 4, INK); put(hx + 5, hy + 2, 1, 2, '#3f7fd0'); break;
    case 'extinguisher': put(hx, hy - 7, 6, 11, INK); put(hx + 1, hy - 5, 4, 8, '#e0453a'); put(hx + 2, hy - 6, 2, 1, '#2a2f38'); put(hx + 4, hy - 9, 4, 3, INK); put(hx + 5, hy - 8, 2, 1, '#2a2f38'); break;
    case 'ball': put(hx + 1, hy - 3, 5, 5, INK); put(hx + 2, hy - 2, 3, 3, '#e0453a'); put(hx + 2, hy - 2, 1, 1, '#f5a195'); break;
    case 'chocolate': put(hx, hy - 4, 7, 5, INK); put(hx + 1, hy - 3, 5, 3, '#6b3f24'); put(hx + 1, hy - 3, 2, 3, '#b8c2ca'); break;
    case 'wrap': put(hx - 1, hy - 5, 8, 7, INK); put(hx, hy - 4, 6, 5, '#cfe4f5'); put(hx + 1, hy - 3, 1, 1, '#ffffff'); put(hx + 3, hy - 1, 1, 1, '#ffffff'); put(hx + 4, hy - 3, 1, 1, '#ffffff'); break;
    case 'card': put(hx, hy - 4, 7, 5, INK); put(hx + 1, hy - 3, 5, 3, '#2a2f38'); put(hx + 1, hy - 2, 2, 1, '#d4b24a'); break;
    // the item's, dark blue with its stripes (sq_brandtuer_1)
    case 'tie': put(hx + 1, hy - 9, 4, 3, INK); put(hx + 2, hy - 8, 2, 1, '#2b3f6b'); put(hx + 1, hy - 6, 4, 2, INK); put(hx, hy - 4, 6, 6, INK); put(hx + 1, hy + 2, 4, 1, INK); put(hx + 2, hy + 3, 2, 1, INK);
      put(hx + 2, hy - 6, 2, 2, '#2b3f6b'); put(hx + 1, hy - 4, 4, 6, '#2b3f6b'); put(hx + 2, hy + 2, 2, 1, '#2b3f6b'); for (const [dx, dy] of [[3, -6], [2, -5], [4, -4], [3, -3], [2, -2], [1, -1], [4, -1], [3, 0], [2, 1]]) put(hx + dx, hy + dy, 1, 1, '#8fa6cf'); break;
    case 'bottle': put(hx + 2, hy - 9, 2, 3, INK); put(hx + 1, hy - 7, 4, 9, INK); put(hx + 2, hy - 6, 2, 7, '#b8792e'); put(hx + 2, hy - 4, 2, 2, '#e9dcc3'); break;
    case 'cassette': put(hx - 1, hy - 4, 9, 6, INK); put(hx, hy - 3, 7, 4, '#e9e4d6'); put(hx + 1, hy - 2, 2, 2, INK); put(hx + 4, hy - 2, 2, 2, INK); break;
    case 'stapler': put(hx - 1, hy - 4, 9, 6, INK); put(hx, hy - 3, 7, 2, '#f2c230'); put(hx, hy - 1, 7, 2, '#b98a1c'); put(hx, hy - 3, 2, 1, '#fff2b0'); break;
    case 'key': put(hx, hy - 5, 5, 5, INK); put(hx + 1, hy - 4, 3, 3, '#d4b24a'); put(hx + 2, hy - 3, 1, 1, INK); put(hx + 2, hy - 1, 3, 6, INK); put(hx + 3, hy, 1, 4, '#d4b24a'); break;
    case 'ram': put(hx - 1, hy - 4, 10, 6, INK); put(hx, hy - 3, 8, 3, '#2f9e5b'); put(hx + 1, hy - 3, 2, 2, '#20242c'); put(hx + 4, hy - 3, 2, 2, '#20242c'); put(hx, hy, 8, 1, '#d4b24a'); break;
    case 'doll': put(hx, hy - 7, 5, 10, INK); put(hx + 1, hy - 6, 3, 3, '#c9a27a'); put(hx + 1, hy - 3, 3, 5, '#8a5a3a'); put(hx + 4, hy - 5, 4, 1, '#e0453a'); break;
    case 'orgone': put(hx - 1, hy - 6, 8, 8, INK); put(hx, hy - 5, 6, 6, '#b98a1c'); put(hx + 1, hy - 4, 4, 4, '#7fd6ff'); put(hx + 2, hy - 3, 1, 1, '#ffffff'); break;
    // a gel pack from the first-aid box, held against what hurts
    case 'coolpack': put(hx - 1, hy - 4, 7, 6, INK); put(hx, hy - 3, 5, 4, '#5aa8f0'); put(hx + 1, hy - 3, 1, 1, '#ffffff'); put(hx + 3, hy - 2, 1, 1, '#d6f0ff'); put(hx + 1, hy - 1, 3, 1, '#3f8fe0'); break;
    // peppermint tea, the bag's green tag hanging over the rim
    case 'tea': put(hx + 1, hy - 3, 5, 5, INK); put(hx + 2, hy - 2, 3, 3, '#f1f1ea'); put(hx + 2, hy - 2, 3, 1, '#b8a05a'); put(hx, hy - 2, 1, 2, INK); put(hx + 5, hy - 4, 1, 2, '#e9e4d6'); put(hx + 6, hy - 3, 2, 2, '#4fae5a'); break;
    // the Windows 95 manual, thick as a brick, blue like the one under the
    // server room's rack, its pages out at the edge
    // Chantal's ring of light, off its stand
    case 'ringlight': put(hx + 2, hy - 2, 2, 7, INK); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; put(hx + 2 + Math.round(Math.cos(a) * 7), hy - 9 + Math.round(Math.sin(a) * 7), 3, 3, INK); } for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; put(hx + 2 + Math.round(Math.cos(a) * 7), hy - 9 + Math.round(Math.sin(a) * 7), 2, 2, '#fff6dc'); } break;
    case 'lights': put(hx - 1, hy - 3, 7, 6, INK); put(hx, hy - 2, 5, 4, '#3d4a3a'); put(hx + 1, hy - 1, 3, 2, '#2a3328'); for (const [dx, dy] of [[0, -2], [3, -2], [2, 1], [4, 0]]) put(hx + dx, hy + dy, 1, 1, '#9a9a88'); put(hx + 2, hy + 3, 1, 3, '#3d4a3a'); break;
    case 'manual': put(hx - 1, hy - 7, 8, 10, INK); put(hx, hy - 6, 6, 8, '#3b6ec4'); put(hx, hy - 6, 6, 1, '#5d8fd8'); put(hx + 1, hy - 4, 4, 2, '#f1efe4'); put(hx + 2, hy - 1, 2, 2, '#d94141'); put(hx + 6, hy - 6, 1, 8, '#f1efe4'); break;
    // what there is for lunch
    case 'bread': put(hx, hy - 4, 8, 6, INK); put(hx + 1, hy - 3, 6, 1, '#d9a25f'); put(hx + 1, hy - 2, 6, 1, '#5fb85a'); put(hx + 1, hy - 1, 6, 2, '#c08a52'); put(hx + 2, hy - 1, 3, 1, '#f2e2c4'); break;
    case 'doener': put(hx, hy - 6, 7, 9, INK); put(hx + 1, hy - 5, 5, 2, '#5fb85a'); put(hx + 2, hy - 5, 1, 1, '#e0453a'); put(hx + 4, hy - 4, 1, 1, '#e0453a'); put(hx + 1, hy - 3, 5, 2, '#d9a25f'); put(hx + 1, hy - 1, 5, 3, '#f4f4ef'); put(hx + 2, hy, 3, 1, '#c9cfd6'); break;
    case 'burger': put(hx, hy - 5, 7, 7, INK); put(hx + 1, hy - 4, 5, 2, '#d9a25f'); put(hx + 1, hy - 2, 5, 1, '#5fb85a'); put(hx + 1, hy - 1, 5, 1, '#6b3f24'); put(hx + 1, hy, 5, 1, '#c08a52'); break;
    case 'pizza': put(hx, hy - 4, 8, 3, INK); put(hx + 1, hy - 3, 6, 1, '#f2c230'); put(hx + 2, hy - 1, 4, 2, INK); put(hx + 3, hy - 3, 1, 1, '#e0453a'); put(hx + 3, hy - 1, 2, 1, '#f2c230'); put(hx + 5, hy - 3, 1, 1, '#e0453a'); break;
    case 'hotdog': put(hx, hy - 3, 9, 5, INK); put(hx + 1, hy - 2, 7, 1, '#b5572e'); put(hx + 1, hy - 1, 7, 2, '#d9a25f'); put(hx + 3, hy - 2, 1, 1, '#f2c230'); put(hx + 5, hy - 2, 1, 1, '#f2c230'); break;
    // a piece of the kitchen's cake on a paper plate (sim/noticing.js radioCake)
    case 'slice': put(hx - 3, hy - 1, 9, 2, INK); put(hx - 2, hy - 1, 7, 1, '#f4f4ef'); put(hx - 1, hy - 4, 5, 3, INK); put(hx, hy - 3, 3, 2, '#f4efe1'); put(hx, hy - 3, 3, 1, '#f08fb8'); break;
    // chocolate and cream: the whole cake on its plate, a piece in the bare hand (sq_cake_1)
    case 'torte': put(hx - 4, hy - 5, 12, 7, INK); put(hx - 3, hy - 4, 10, 1, '#6b3f24'); put(hx - 3, hy - 3, 10, 2, '#f4efe1'); put(hx - 3, hy - 1, 10, 1, '#6b3f24'); put(hx - 4, hy, 12, 1, '#c9cfd6'); for (const d of [-2, 1, 4]) { put(hx + d, hy - 6, 2, 1, '#f4efe1'); put(hx + d, hy - 7, 1, 1, '#e0453a'); } break;
    case 'tortepiece': put(hx - 1, hy - 5, 8, 7, INK); put(hx, hy - 4, 6, 1, '#6b3f24'); put(hx, hy - 3, 6, 2, '#f4efe1'); put(hx, hy - 1, 6, 2, '#6b3f24'); put(hx + 2, hy - 7, 3, 3, INK); put(hx + 2, hy - 6, 3, 1, '#f4efe1'); put(hx + 3, hy - 7, 1, 1, '#e0453a'); break;
    // the last schnitzel of schnitzel Thursday (lunch_schnitzel_gate): breaded, with a lemon slice
    case 'schnitzel': put(hx - 4, hy - 1, 11, 2, INK); put(hx - 3, hy - 1, 9, 1, '#f4f4ef'); put(hx - 3, hy - 4, 8, 3, INK); put(hx - 2, hy - 3, 6, 2, '#c98a3c'); put(hx - 1, hy - 3, 2, 1, '#e0a854'); put(hx + 3, hy - 4, 2, 2, '#f2dc4a'); break;
    // Frau Sonntag's marble cake on its plate (cof_sonntag_2), and a piece of it
    case 'loaf': put(hx - 4, hy - 1, 12, 2, INK); put(hx - 3, hy - 1, 10, 1, '#f4f4ef'); put(hx - 2, hy - 6, 9, 5, INK); put(hx - 1, hy - 5, 7, 3, '#d9b27a'); put(hx, hy - 4, 2, 1, '#6a4428'); put(hx + 3, hy - 5, 1, 2, '#6a4428'); break;
    case 'marble': put(hx - 3, hy - 1, 9, 2, INK); put(hx - 2, hy - 1, 7, 1, '#f4f4ef'); put(hx - 1, hy - 4, 5, 3, INK); put(hx, hy - 3, 3, 2, '#d9b27a'); put(hx + 1, hy - 3, 1, 1, '#6a4428'); break;
    // the chocolate cake out of the corridor: a piece on its plate, and all of it
    case 'chocoslice': put(hx - 3, hy - 1, 9, 2, INK); put(hx - 2, hy - 1, 7, 1, '#f4f4ef'); put(hx - 1, hy - 6, 6, 5, INK); put(hx, hy - 5, 4, 1, '#f4f4ef'); put(hx, hy - 4, 4, 3, '#6b3f24'); put(hx, hy - 3, 4, 1, '#e9dcc0'); break;
    case 'chococake':
      put(hx - 5, hy - 7, 15, 9, INK); put(hx - 4, hy - 6, 13, 6, '#6b3f24'); put(hx - 4, hy - 4, 13, 1, '#9a6a3a'); put(hx - 4, hy - 3, 13, 1, '#e9dcc0');
      for (const x of [-3, 1, 5]) { put(hx + x, hy - 8, 3, 2, '#f4f4ef'); put(hx + x + 1, hy - 9, 1, 1, '#e0453a'); }
      put(hx - 6, hy, 17, 3, INK); put(hx - 5, hy + 1, 15, 1, '#f4f4ef'); break;
    case 'plate': put(hx - 3, hy - 2, 11, 4, INK); put(hx - 2, hy - 1, 9, 2, '#f4f4ef'); put(hx, hy - 3, 5, 2, '#c08a52'); put(hx + 3, hy - 3, 2, 1, '#5fb85a'); break;
    // the canteen's menu, as it comes out of the freezer: a block in frost
    case 'frozen': put(hx - 3, hy - 5, 10, 6, INK); put(hx - 2, hy - 4, 8, 4, '#d9eef8'); put(hx - 1, hy - 4, 3, 1, '#ffffff'); put(hx + 2, hy - 2, 3, 1, '#9cc7e0'); break;
    case 'sushi': put(hx - 2, hy - 4, 11, 6, INK); put(hx - 1, hy, 9, 1, '#8a5a2c'); for (const [dx, col] of [[-1, '#f2802b'], [2, '#e0453a'], [5, '#f2802b']]) { put(hx + dx, hy - 3, 2, 1, col); put(hx + dx, hy - 2, 2, 2, '#f4f4ef'); } break;
    case 'tray': put(hx - 5, hy, 14, 3, INK); put(hx - 4, hy + 1, 12, 1, '#b8c2ca'); put(hx - 2, hy - 3, 6, 3, INK); put(hx - 1, hy - 2, 4, 2, '#d9a25f'); put(hx + 5, hy - 4, 3, 4, INK); put(hx + 6, hy - 3, 1, 3, '#8fc7ee'); break;
    case 'money': put(hx, hy - 4, 8, 5, INK); put(hx + 1, hy - 3, 6, 3, '#5fb877'); put(hx + 3, hy - 3, 2, 3, '#e9f6ec'); break;
    case 'plane': put(hx, hy - 3, 9, 3, INK); put(hx + 1, hy - 2, 7, 1, '#f4f4ef'); put(hx + 1, hy - 5, 4, 2, INK); put(hx + 2, hy - 4, 2, 1, '#e1e8ee'); break;
    case 'glass': put(hx + 1, hy - 4, 4, 6, INK); put(hx + 2, hy - 3, 2, 4, '#cfe9f7'); put(hx + 2, hy - 2, 2, 3, '#8fc7ee'); break;
    case 'beer': put(hx + 1, hy - 5, 5, 7, INK); put(hx + 2, hy - 4, 3, 5, '#f2b21c'); put(hx + 2, hy - 4, 3, 1, '#ffffff'); put(hx + 6, hy - 3, 1, 3, INK); break;
    case 'wine': put(hx + 1, hy - 6, 5, 4, INK); put(hx + 2, hy - 5, 3, 2, '#a3263a'); put(hx + 3, hy - 2, 1, 3, INK); put(hx + 2, hy + 1, 3, 1, INK); break;
    // a bunch of flowers, a putter, the soldering iron, a torch
    case 'flowers': put(hx + 1, hy - 2, 4, 5, INK); put(hx + 2, hy - 1, 2, 3, '#5fb85a'); for (const [dx, dy, col] of [[0, -5, '#f49ac8'], [2, -6, '#f2c230'], [4, -5, '#e0453a'], [1, -3, '#ffffff'], [3, -3, '#f49ac8']]) { put(hx + dx, hy + dy, 2, 2, col); } break;
    case 'pen': put(hx + 1, hy - 4, 2, 6, INK); put(hx + 1, hy - 3, 1, 3, '#5aa9ff'); put(hx + 1, hy, 1, 1, '#f2c230'); break;
    // Frau Elster's red pen, for what was not in by the deadline
    case 'redpen': put(hx + 1, hy - 4, 2, 6, INK); put(hx + 1, hy - 3, 1, 3, '#d94141'); put(hx + 1, hy, 1, 1, '#f4f4ef'); break;
    // a toner cartridge for the sales printer, black in its grey band
    case 'toner': put(hx - 3, hy - 5, 12, 6, INK); put(hx - 2, hy - 4, 10, 4, '#2a3039'); put(hx - 2, hy - 4, 10, 1, '#5c6474'); put(hx + 1, hy - 2, 4, 1, '#f2c230'); break;
    // the cyan one, held up like a piece of evidence (sq_printer_2a); a pack of biscuits
    case 'cyantoner': put(hx - 3, hy - 9, 15, 9, INK); put(hx - 2, hy - 8, 13, 7, '#2a3039'); put(hx - 2, hy - 8, 13, 2, '#5c6474'); put(hx + 1, hy - 6, 7, 5, '#27b9de'); put(hx + 2, hy - 5, 2, 2, '#bff0fb'); break;
    case 'biscuits': put(hx - 3, hy - 4, 13, 6, INK); put(hx - 2, hy - 3, 11, 4, '#2f5fa8'); for (let i = 0; i < 3; i++) put(hx - 1 + i * 4, hy - 3, 2, 2, '#c08a52'); break;
    case 'cocktail': put(hx, hy - 7, 7, 5, INK); put(hx + 1, hy - 6, 5, 3, '#ff5fb0'); put(hx + 1, hy - 6, 5, 1, '#ffb3da'); put(hx + 3, hy - 2, 1, 4, INK); put(hx + 1, hy + 1, 5, 1, INK); put(hx - 2, hy - 10, 5, 2, INK); put(hx - 1, hy - 10, 3, 1, '#5fb85a'); put(hx + 6, hy - 12, 1, 5, '#c9cfd6'); put(hx + 5, hy - 14, 3, 3, '#f2c230'); put(hx + 6, hy - 13, 1, 1, '#ffffff'); break;
    case 'mojito': put(hx + 1, hy - 5, 5, 7, INK); put(hx + 2, hy - 4, 3, 5, '#d8f0e6'); put(hx + 2, hy - 3, 1, 1, '#3f9a63'); put(hx + 4, hy - 1, 1, 1, '#3f9a63'); put(hx + 3, hy - 7, 2, 3, '#3f9a63'); break;
    case 'bluedrink': put(hx + 1, hy - 7, 5, 9, INK); put(hx + 2, hy - 6, 3, 7, '#3aa6c4'); put(hx + 2, hy - 6, 3, 2, '#e8e2b8'); put(hx + 2, hy - 2, 3, 1, '#b8c86a'); break;
    case 'whiskey': put(hx + 1, hy - 3, 5, 5, INK); put(hx + 2, hy - 2, 3, 3, '#cfe9f7'); put(hx + 2, hy - 1, 3, 2, '#c0812a'); break;
    case 'redwine': put(hx + 2, hy - 10, 2, 4, INK); put(hx + 1, hy - 7, 4, 10, INK); put(hx + 2, hy - 6, 2, 8, '#2a4a35'); put(hx + 2, hy - 4, 2, 3, '#e9dcc3'); break;
    case 'bubbly': put(hx + 2, hy - 11, 2, 5, INK); put(hx + 2, hy - 10, 2, 3, '#f2c230'); put(hx + 1, hy - 7, 4, 10, INK); put(hx + 2, hy - 6, 2, 8, '#3f7a4a'); put(hx + 2, hy - 4, 2, 2, '#f2e2a8'); break;
    case 'cigarette': put(hx + 1, hy - 2, 5, 1, '#f4f4ef'); put(hx + 6, hy - 2, 1, 1, '#ff8a3a'); put(hx + 6, hy - 5, 1, 2, 'rgba(220,226,232,0.7)'); put(hx + 7, hy - 8, 1, 2, 'rgba(220,226,232,0.45)'); break;
    case 'cigar': put(hx, hy - 3, 7, 3, INK); put(hx + 1, hy - 2, 5, 1, '#7a4a28'); put(hx + 6, hy - 2, 1, 1, '#ff8a3a'); put(hx + 6, hy - 6, 2, 2, 'rgba(220,226,232,0.7)'); put(hx + 8, hy - 10, 2, 3, 'rgba(220,226,232,0.45)'); break;
    // the Super-Studio-Mic 9000, 3.50 from China, all of it pink plastic
    case 'pinkmic': put(hx, hy - 8, 7, 7, INK); put(hx + 1, hy - 7, 5, 5, '#f49ac8'); for (const [dx, dy] of [[1, -7], [3, -7], [5, -7], [2, -5], [4, -5], [1, -3], [3, -3], [5, -3]]) put(hx + dx, hy + dy, 1, 1, '#c0577a'); put(hx + 1, hy - 7, 2, 1, '#ffd9ea'); put(hx + 2, hy - 1, 4, 5, INK); put(hx + 3, hy - 1, 2, 4, '#f49ac8'); break;
    case 'mic': put(hx + 1, hy - 5, 4, 4, INK); put(hx + 2, hy - 4, 2, 2, '#9aa3ad'); put(hx + 2, hy - 1, 2, 4, INK); break;
    case 'lemon': put(hx, hy - 4, 6, 5, INK); put(hx + 1, hy - 3, 4, 3, '#f6d83a'); put(hx + 2, hy - 2, 2, 1, '#fff6b0'); break;
    case 'cookie': put(hx + 1, hy - 4, 6, 6, INK); put(hx + 2, hy - 3, 4, 4, '#c08a52'); put(hx + 3, hy - 2, 1, 1, '#5b3a24'); put(hx + 5, hy - 1, 1, 1, '#5b3a24'); break;
    case 'milk': put(hx + 1, hy - 7, 6, 9, INK); put(hx + 2, hy - 6, 4, 7, '#f4f4ef'); put(hx + 2, hy - 4, 4, 2, '#5aa9ff'); break;
    case 'coin': put(hx + 1, hy - 4, 5, 5, INK); put(hx + 2, hy - 3, 3, 3, '#f2c230'); put(hx + 2, hy - 3, 1, 1, '#fff2b0'); break;
    case 'greenapple': put(hx + 1, hy - 4, 6, 6, INK); put(hx + 2, hy - 3, 4, 4, '#7dbb3c'); put(hx + 2, hy - 3, 1, 1, '#d8f0a0'); put(hx + 4, hy - 6, 1, 2, '#5b3a24'); break;
    case 'apple': put(hx + 1, hy - 4, 6, 6, INK); put(hx + 2, hy - 3, 4, 4, '#d94141'); put(hx + 2, hy - 3, 1, 1, '#ffb3a8'); put(hx + 4, hy - 6, 1, 2, '#5b3a24'); break;
    case 'banana': put(hx, hy - 1, 7, 3, INK); put(hx + 5, hy - 5, 3, 5, INK); put(hx + 1, hy, 5, 1, '#f2c230'); put(hx + 6, hy - 4, 1, 4, '#f2c230'); break;
    case 'muffin': put(hx, hy - 5, 7, 4, INK); put(hx + 1, hy - 4, 5, 2, '#f49ac8'); put(hx + 1, hy - 2, 5, 4, INK); put(hx + 2, hy - 2, 3, 3, '#f2c230'); break;
    case 'fish': put(hx, hy - 4, 8, 5, INK); put(hx + 1, hy - 3, 5, 3, '#c9cfd6'); put(hx + 6, hy - 4, 2, 5, '#c9cfd6'); put(hx + 2, hy - 2, 1, 1, INK); break;
    case 'popcorn': put(hx, hy - 4, 7, 7, INK); for (let i = 0; i < 5; i++) put(hx + 1 + i, hy - 3, 1, 5, i % 2 ? '#f4f4ef' : '#e0453a'); put(hx, hy - 6, 7, 2, '#f6ecc4'); put(hx + 2, hy - 7, 3, 1, '#fff9e2'); break;
    case 'yoghurt': put(hx + 1, hy - 4, 6, 6, INK); put(hx + 2, hy - 3, 4, 4, '#f4f4ef'); put(hx + 2, hy - 1, 4, 1, '#e0617a'); put(hx + 1, hy - 5, 6, 1, '#c9cfd6'); break;
    case 'tupper': put(hx, hy - 5, 9, 7, INK); put(hx + 1, hy - 4, 7, 1, '#5aa9ff'); put(hx + 1, hy - 3, 7, 4, '#cfe0ea'); put(hx + 2, hy - 1, 5, 2, '#8fa05a'); break;
    case 'hat': put(hx, hy - 4, 9, 3, INK); put(hx + 2, hy - 8, 5, 5, INK); put(hx + 3, hy - 7, 3, 3, '#4a5160'); put(hx + 3, hy - 4, 3, 1, '#d94141'); break;
    case 'crowbar': put(hx + 2, hy - 11, 2, 16, INK); put(hx + 3, hy - 11, 4, 2, INK); put(hx + 2, hy - 8, 1, 11, '#d94141'); break;
    case 'saw': put(hx - 1, hy - 3, 5, 6, INK); put(hx, hy - 2, 3, 4, '#c08a52'); put(hx + 4, hy - 2, 11, 4, INK); put(hx + 4, hy - 1, 10, 1, '#c9cfd6'); for (let i = 0; i < 5; i++) put(hx + 5 + i * 2, hy + 1, 1, 1, '#c9cfd6'); break;
    case 'cutters': put(hx, hy - 1, 2, 6, '#d94141'); put(hx + 4, hy - 1, 2, 6, '#d94141'); put(hx + 2, hy - 3, 2, 3, INK); put(hx + 1, hy - 8, 2, 5, '#9aa3ad'); put(hx + 4, hy - 8, 2, 5, '#9aa3ad'); break;
    case 'ladle': put(hx + 2, hy - 10, 2, 13, INK); put(hx + 2, hy - 9, 1, 11, '#c9cfd6'); put(hx + 1, hy - 14, 6, 5, INK); put(hx + 2, hy - 13, 4, 3, '#c9cfd6'); break;
    case 'stachi': put(hx + 1, hy - 1, 6, 5, INK); put(hx + 2, hy, 4, 3, '#b5633a'); put(hx + 2, hy - 8, 4, 7, INK); put(hx + 3, hy - 7, 2, 6, '#a9a15c'); put(hx + 6, hy - 6, 2, 3, '#8a8248'); break;
    case 'suitcase': put(hx - 2, hy + 2, 13, 10, INK); put(hx - 1, hy + 3, 11, 8, '#6b3f24'); put(hx - 1, hy + 6, 11, 1, '#4a2a18'); put(hx + 2, hy, 5, 2, INK); put(hx + 4, hy + 6, 2, 2, '#f2c230'); break;
    case 'pinkshirt': case 'greenshirt': { const a = kind === 'pinkshirt' ? '#f49ac8' : '#5fb85a'; put(hx - 2, hy - 7, 13, 4, INK); put(hx, hy - 7, 9, 13, INK); put(hx - 1, hy - 6, 11, 2, a); put(hx + 1, hy - 6, 7, 11, a); put(hx + 3, hy - 6, 3, 1, '#ffffff'); put(hx + 3, hy - 1, 3, 2, '#ffffff'); break; }
    // a sample of paint on a card: soft salmon, baby breath blue, Vantablack (sq_toilet_2a)
    case 'salmoncard': case 'bluecard': case 'blackcard': put(hx - 2, hy - 9, 11, 12, INK); put(hx - 1, hy - 8, 9, 10, '#f4f4ef'); put(hx, hy - 7, 7, 6, { salmoncard: '#f5a08a', bluecard: '#a9d6f2', blackcard: '#0b0c10' }[kind]); put(hx, hy + 1, 5, 1, '#9fa8b3'); break;
    case 'hoodie': put(hx - 2, hy - 7, 14, 6, INK); put(hx, hy - 7, 10, 14, INK); put(hx - 1, hy - 6, 12, 4, '#4d6a8a'); put(hx + 1, hy - 6, 8, 12, '#4d6a8a'); put(hx + 3, hy - 8, 4, 3, '#39506a'); put(hx + 2, hy, 6, 1, '#f4f4ef'); break;
    case 'toolbox': put(hx - 4, hy + 2, 14, 8, INK); put(hx - 3, hy + 3, 12, 6, '#d94141'); put(hx - 3, hy + 5, 12, 1, '#a8322a'); put(hx, hy - 1, 6, 3, INK); put(hx + 1, hy, 4, 1, '#c9cfd6'); put(hx + 2, hy + 5, 2, 2, '#f2c230'); break;
    case 'roll': put(hx, hy - 5, 7, 7, INK); put(hx + 1, hy - 4, 5, 5, '#f4f4ef'); put(hx + 2, hy - 3, 2, 3, '#8a6a4a'); put(hx + 5, hy + 2, 2, 5, '#f4f4ef'); put(hx + 5, hy + 7, 2, 1, '#c9cfd6'); break;
    case 'poster': put(hx - 3, hy - 3, 16, 5, INK); put(hx - 2, hy - 2, 14, 3, '#f4f4ef'); put(hx + 4, hy - 2, 2, 3, '#e0453a'); put(hx + 11, hy - 1, 1, 1, '#8a929c'); break;
    case 'towel': put(hx, hy - 2, 7, 8, INK); put(hx + 1, hy - 1, 5, 6, '#e9dcc0'); put(hx + 1, hy + 1, 5, 1, '#c0577a'); put(hx + 1, hy + 4, 2, 1, '#8a6a4a'); break;
    case 'magnifier': put(hx + 1, hy - 8, 5, 7, INK); put(hx, hy - 7, 7, 5, INK); put(hx + 1, hy - 7, 5, 5, '#cfe9f7'); put(hx + 2, hy - 6, 2, 1, '#ffffff'); put(hx + 1, hy - 1, 2, 5, INK); break;
    // the black book in which Gabi keeps what everybody has said (rep_gabi_nemesis_2c)
    case 'blackbook': put(hx - 1, hy - 7, 10, 10, '#d9b24a'); put(hx, hy - 6, 8, 8, '#17181c'); put(hx + 6, hy - 6, 1, 8, '#c0392b'); put(hx + 1, hy - 4, 4, 1, '#d9b24a'); put(hx + 1, hy - 2, 3, 1, '#d9b24a'); break;
    case 'book': put(hx - 1, hy - 5, 10, 7, INK); put(hx, hy - 4, 4, 5, '#f4f4ef'); put(hx + 4, hy - 4, 4, 5, '#e1e8ee'); put(hx + 1, hy - 3, 2, 1, '#8a8f99'); put(hx + 5, hy - 3, 2, 1, '#e0453a'); put(hx + 5, hy - 1, 2, 1, '#8a8f99'); break;
    case 'coins': put(hx, hy - 1, 7, 3, INK); for (const [dx, dy, col] of [[1, -1, '#f2c230'], [3, -2, '#c9cfd6'], [5, -1, '#b5633a']]) { put(hx + dx, hy + dy, 2, 2, col); } break;
    case 'collar': put(hx, hy - 4, 9, 6, INK); put(hx + 1, hy - 3, 7, 4, '#c0577a'); put(hx + 3, hy - 2, 3, 2, 'rgba(0,0,0,0.5)'); for (let i = 0; i < 3; i++) put(hx + 1 + i * 3, hy - 3, 1, 1, '#ffffff'); put(hx + 3, hy + 2, 3, 3, '#f2c230'); break;
    // the boss's racing car of a mouse, lit in every colour (rep_ceo_simple_bad_2b)
    case 'racemouse': put(hx - 1, hy - 4, 10, 5, INK); put(hx + 2, hy - 6, 5, 3, INK); put(hx, hy - 3, 8, 3, '#e0453a'); put(hx + 3, hy - 5, 3, 2, '#5aa9ff'); put(hx, hy - 1, 2, 1, '#f2c230'); put(hx + 6, hy - 1, 2, 1, '#5dff8a'); break;
    case 'computermouse': put(hx, hy - 3, 7, 6, INK); put(hx + 1, hy - 2, 5, 4, '#c9cfd6'); put(hx + 3, hy - 2, 1, 2, '#5a6472'); break;
    case 'file': put(hx + 1, hy - 3, 9, 2, INK); put(hx + 4, hy - 3, 6, 1, '#f49ac8'); put(hx + 1, hy - 3, 3, 1, '#f4f4ef'); break;
    case 'papers': put(hx - 1, hy - 7, 10, 9, INK); put(hx, hy - 6, 8, 7, '#f4f4ef'); for (let i = 0; i < 3; i++) put(hx + 1, hy - 5 + i * 2, 6 - i, 1, '#8a8f99'); put(hx, hy + 1, 8, 1, '#c9cfd6'); break;
    case 'letter': put(hx - 1, hy - 4, 10, 7, INK); put(hx, hy - 3, 8, 5, '#f4f4ef'); put(hx + 1, hy - 3, 6, 1, '#c9cfd6'); put(hx + 3, hy - 1, 2, 1, '#e0453a'); break;
    case 'parcel': put(hx - 3, hy - 7, 12, 9, INK); put(hx - 2, hy - 6, 10, 7, '#c08a52'); put(hx + 2, hy - 6, 2, 7, '#e9dcc0'); put(hx + 5, hy - 3, 2, 2, '#f4f4ef'); break;
    case 'drill': put(hx, hy - 5, 8, 5, INK); put(hx + 1, hy - 4, 6, 3, '#f2c230'); put(hx + 8, hy - 4, 5, 2, '#9aa3ad'); put(hx + 1, hy, 4, 5, INK); put(hx + 2, hy, 2, 4, '#3a414c'); break;
    case 'crystal': put(hx + 1, hy - 7, 6, 9, INK); put(hx + 2, hy - 6, 4, 7, '#b98ae8'); put(hx + 2, hy - 6, 1, 6, '#e6d4fa'); put(hx + 5, hy - 3, 1, 4, '#7a4fb0'); break;
    case 'melon': put(hx - 1, hy - 7, 9, 8, INK); put(hx, hy - 6, 7, 6, '#6b3f24'); put(hx + 1, hy - 5, 3, 2, '#f2843a'); put(hx + 4, hy - 2, 2, 1, '#f2843a'); break;
    case 'skewer': for (let i = 0; i < 3; i++) { put(hx + i * 3, hy - 4 - i, 4, 4, INK); put(hx + 1 + i * 3, hy - 3 - i, 2, 2, i % 2 ? '#6b3f24' : '#e0453a'); } break;
    case 'plunger': put(hx + 1, hy - 9, 3, 14, INK); put(hx + 2, hy - 8, 1, 12, '#c08a52'); put(hx - 1, hy + 4, 7, 5, INK); put(hx, hy + 5, 5, 3, '#c0392b'); break;
    case 'ladder': put(hx - 2, hy - 22, 2, 34, INK); put(hx + 5, hy - 22, 2, 34, INK); for (let i = 0; i < 6; i++) put(hx, hy - 19 + i * 5, 5, 2, '#c9cfd6'); break;
    // the boss's, at the strap: the clubs look out at the top, below his chin
    case 'golfbag':
      for (const [dx, up] of [[-5, 10], [-2, 12], [1, 9]]) { put(hx + dx, hy - up, 3, 3, INK); put(hx + dx + 1, hy - up + 1, 1, 1, '#c9cfd6'); put(hx + dx + 1, hy - up + 3, 1, up - 8, INK); }
      put(hx - 5, hy - 6, 7, 18, INK); put(hx - 4, hy - 5, 5, 16, '#2f6b45'); put(hx - 4, hy - 5, 1, 16, '#4a9063'); put(hx - 4, hy, 5, 2, '#f4f4ef'); put(hx - 4, hy + 6, 5, 2, '#1f4a30');
      break;
    case 'putter': for (let i = 0; i < 15; i++) put(hx + Math.round(i / 5), hy - 3 + i, 1, 1, i < 4 ? INK : '#b8c2ca'); put(hx + 2, hy + 11, 5, 2, INK); put(hx + 3, hy + 11, 3, 1, '#c9cfd6'); break;
    case 'disk': put(hx, hy - 5, 7, 7, INK); put(hx + 1, hy - 4, 5, 5, '#3f7fd0'); put(hx + 2, hy - 4, 3, 2, '#c9cfd6'); put(hx + 2, hy - 1, 3, 2, '#f4f4ef'); break;
    case 'wetsign': put(hx - 2, hy - 7, 9, 13, INK); put(hx - 1, hy - 6, 7, 11, '#f2c230'); put(hx + 2, hy - 5, 2, 2, INK); put(hx + 1, hy - 2, 3, 1, INK); put(hx, hy - 1, 1, 2, INK); put(hx + 4, hy - 1, 1, 2, INK); put(hx, hy + 3, 5, 1, '#c0392b'); break;
    case 'cd': put(hx + 2, hy - 6, 4, 8, INK); put(hx + 1, hy - 5, 6, 6, INK); put(hx, hy - 4, 8, 4, INK); put(hx + 2, hy - 5, 4, 6, '#dfe6ee'); put(hx + 1, hy - 4, 6, 4, '#dfe6ee'); put(hx + 4, hy - 5, 2, 2, '#8fd8f4'); put(hx + 5, hy - 4, 2, 1, '#8fd8f4'); put(hx + 1, hy - 2, 2, 2, '#eaa6e4'); put(hx + 2, hy, 2, 1, '#eaa6e4'); put(hx + 3, hy - 3, 2, 2, INK); break;
    case 'glassspray': put(hx, hy - 5, 6, 8, INK); put(hx + 1, hy - 4, 4, 6, '#6fc3f2'); put(hx + 1, hy - 2, 4, 2, '#f4f4ef'); put(hx + 1, hy - 9, 7, 5, INK); put(hx + 2, hy - 8, 5, 2, '#e0453a'); put(hx + 2, hy - 6, 2, 2, '#f4f4ef'); break;
    case 'bowl': put(hx - 3, hy - 4, 12, 3, INK); put(hx - 2, hy - 5, 10, 3, '#f4f4ef'); put(hx - 2, hy - 2, 10, 3, INK); put(hx - 1, hy - 2, 8, 2, '#3f9fb8'); break;
    case 'dryer': put(hx, hy - 7, 9, 6, INK); put(hx + 1, hy - 6, 6, 4, '#c0577a'); put(hx + 8, hy - 6, 2, 4, '#23262d'); put(hx + 1, hy - 1, 4, 6, INK); put(hx + 2, hy - 1, 2, 5, '#c0577a'); put(hx + 11, hy - 6, 4, 1, 'rgba(255,190,150,0.8)'); put(hx + 12, hy - 4, 5, 1, 'rgba(255,190,150,0.8)'); break;
    case 'blackbox': put(hx - 2, hy - 6, 11, 8, INK); put(hx - 1, hy - 5, 9, 2, '#4a5160'); put(hx - 1, hy - 3, 9, 4, '#23262d'); put(hx + 6, hy - 1, 1, 1, '#ff5a4a'); break;
    case 'candy': put(hx, hy - 4, 6, 4, INK); put(hx + 1, hy - 3, 4, 2, '#f49ac8'); put(hx + 2, hy - 3, 1, 2, '#ffffff'); put(hx - 1, hy - 4, 1, 4, '#f49ac8'); put(hx + 6, hy - 4, 1, 4, '#f49ac8'); break;
    case 'toycar': put(hx - 1, hy - 3, 11, 4, INK); put(hx, hy - 2, 9, 2, '#e0453a'); put(hx + 2, hy - 6, 5, 3, INK); put(hx + 3, hy - 5, 3, 2, '#8fc7ee'); put(hx + 1, hy + 1, 2, 2, '#23262d'); put(hx + 6, hy + 1, 2, 2, '#23262d'); break;
    case 'fluff': put(hx, hy - 5, 6, 5, '#8a929c'); put(hx - 1, hy - 3, 8, 2, '#8a929c'); put(hx + 1, hy - 4, 2, 1, '#c9cfd6'); put(hx + 3, hy - 2, 2, 1, '#c9cfd6'); put(hx + 4, hy - 6, 1, 1, '#8a929c'); break;
    case 'stuffedmouse': put(hx, hy - 3, 8, 5, INK); put(hx + 1, hy - 2, 6, 3, '#a7b0b9'); put(hx + 5, hy - 5, 3, 3, INK); put(hx + 6, hy - 4, 1, 1, '#f49ac8'); put(hx - 3, hy, 4, 1, INK); break;
    case 'potatotape': put(hx - 1, hy - 6, 9, 8, INK); put(hx, hy - 5, 7, 6, '#c9cfd6'); put(hx + 1, hy - 5, 3, 1, '#eef1f4'); put(hx + 4, hy - 2, 2, 1, '#9aa3ad'); put(hx - 2, hy - 3, 1, 3, INK); put(hx + 8, hy - 5, 1, 2, INK); break;
    case 'rollers': put(hx - 1, hy - 4, 5, 5, INK); put(hx, hy - 3, 3, 3, '#2a2d33'); put(hx + 4, hy - 3, 5, 5, INK); put(hx + 5, hy - 2, 3, 3, '#2a2d33'); put(hx + 1, hy - 6, 1, 2, '#9aa3ad'); put(hx + 6, hy - 5, 1, 2, '#9aa3ad'); break;
    case 'waffle': put(hx - 1, hy - 5, 9, 7, INK); put(hx, hy - 4, 7, 5, '#d9a54a'); for (let i = 0; i < 3; i++) put(hx + 1 + i * 2, hy - 4, 1, 5, '#b07a2a'); put(hx, hy - 2, 7, 1, '#b07a2a'); break;
    case 'croissant': put(hx - 1, hy - 5, 11, 5, INK); put(hx, hy - 4, 9, 3, '#d08f3f'); put(hx - 1, hy - 1, 4, 3, INK); put(hx, hy - 1, 2, 2, '#d08f3f'); put(hx + 6, hy - 1, 4, 3, INK); put(hx + 7, hy - 1, 2, 2, '#d08f3f'); for (const d of [2, 4, 6]) put(hx + d, hy - 4, 1, 3, '#8a5a24'); break;
    case 'flamingo': put(hx, hy - 4, 6, 4, INK); put(hx + 1, hy - 3, 4, 2, '#f49ac8'); put(hx + 4, hy - 9, 2, 6, INK); put(hx + 4, hy - 10, 4, 2, INK); put(hx + 6, hy - 9, 2, 1, '#f2c230'); break;
    case 'vest': put(hx - 2, hy - 7, 10, 9, INK); put(hx - 1, hy - 6, 8, 7, '#d8f03a'); put(hx - 1, hy - 3, 8, 1, '#e9ecef'); put(hx - 1, hy - 1, 8, 1, '#e9ecef'); break;
    case 'toaster': put(hx - 2, hy - 7, 11, 8, INK); put(hx - 1, hy - 6, 9, 6, '#c9cfd6'); put(hx + 1, hy - 7, 2, 1, '#2a2d33'); put(hx + 5, hy - 7, 2, 1, '#2a2d33'); put(hx + 7, hy - 3, 1, 1, '#d94141'); break;
    case 'vacuum': put(hx - 1, hy - 4, 5, 3, INK); put(hx + 1, hy - 2, 2, 13, INK); put(hx - 2, hy + 10, 9, 4, INK); put(hx - 1, hy + 11, 7, 2, '#c0392b'); break;
    case 'pineapple': put(hx, hy - 6, 6, 8, INK); put(hx + 1, hy - 5, 4, 6, '#e0a52f'); put(hx + 2, hy - 4, 1, 1, '#8a5a2c'); put(hx + 3, hy - 2, 1, 1, '#8a5a2c'); put(hx + 1, hy - 9, 1, 3, '#2f7a45'); put(hx + 3, hy - 10, 1, 4, '#5fb85a'); put(hx + 4, hy - 8, 1, 2, '#2f7a45'); break;
    // two pairs of running shoes by their laces (lunch_nach_lauf)
    case 'runners': for (const [dx, dy, a, b] of [[-1, 0, '#e0453a', '#b8322c'], [8, 1, '#3f8fd0', '#2c6a9e']]) { put(hx + dx + 2, hy - 4 + dy, 1, 4, INK); for (const k of [0, 5]) { put(hx + dx - 1, hy - 1 + k + dy, 9, 6, INK); put(hx + dx, hy + k + dy, 3, 3, a); put(hx + dx + 3, hy + 1 + k + dy, 4, 2, b); put(hx + dx, hy + 3 + k + dy, 7, 1, '#f4f4ef'); } } break;
    case 'shoe': put(hx - 1, hy - 4, 10, 6, INK); put(hx, hy - 3, 4, 4, '#8a5a2c'); put(hx + 4, hy - 1, 4, 2, '#8a5a2c'); put(hx, hy + 1, 8, 1, '#e9dcc0'); break;
    case 'battery': put(hx - 1, hy - 6, 10, 8, INK); put(hx, hy - 5, 8, 6, '#4a5160'); put(hx + 1, hy - 3, 6, 2, '#f2c230'); put(hx + 1, hy - 7, 2, 2, '#d94141'); put(hx + 5, hy - 7, 2, 2, '#3f7fd0'); break;
    case 'cotton': put(hx, hy - 5, 7, 6, '#c9cfd6'); put(hx + 1, hy - 6, 5, 7, '#f4f4ef'); put(hx - 1, hy - 3, 9, 3, '#f4f4ef'); put(hx + 3, hy - 4, 2, 1, '#dde3e8'); break;
    case 'tweezers': put(hx + 1, hy - 2, 9, 1, '#c9cfd6'); put(hx + 1, hy, 9, 1, '#8a929c'); put(hx, hy - 2, 2, 3, INK); put(hx + 10, hy - 1, 2, 1, '#e9e0c4'); break;
    case 'pc': put(hx - 3, hy - 12, 13, 16, INK); put(hx - 2, hy - 11, 11, 14, '#23262d'); put(hx, hy - 9, 4, 4, '#c04aff'); put(hx, hy - 3, 4, 4, '#5dff8a'); put(hx + 6, hy - 10, 1, 12, '#ff3b5c'); break;
    case 'router': put(hx - 2, hy - 3, 12, 5, INK); put(hx - 1, hy - 2, 10, 3, '#4a5160'); put(hx, hy - 1, 1, 1, '#5dff8a'); put(hx + 3, hy - 1, 1, 1, '#5dff8a'); put(hx + 6, hy - 1, 1, 1, '#f2a23a'); break;
    case 'tube': put(hx + 1, hy - 9, 4, 10, INK); put(hx + 2, hy - 7, 2, 7, '#f4f4ef'); put(hx + 2, hy - 8, 2, 1, '#3f7fd0'); put(hx + 2, hy - 4, 2, 2, '#8a929c'); break;
    case 'ketchup': put(hx, hy - 10, 6, 12, INK); put(hx + 1, hy - 6, 4, 7, '#e0453a'); put(hx + 2, hy - 9, 2, 3, '#f4f4ef'); put(hx + 1, hy - 3, 4, 2, '#f4f4ef'); break;
    case 'foil': put(hx - 1, hy - 5, 11, 7, INK); put(hx, hy - 4, 9, 5, '#c9cfd6'); put(hx + 1, hy - 3, 3, 1, '#ffffff'); put(hx + 5, hy - 1, 3, 1, '#ffffff'); put(hx + 3, hy, 2, 1, '#8a929c'); break;
    case 'watch': put(hx - 2, hy - 1, 4, 4, INK); put(hx - 1, hy, 2, 2, '#f2c230'); break;
    case 'clip': put(hx, hy - 3, 8, 3, INK); put(hx + 1, hy - 2, 6, 1, '#8a929c'); put(hx + 5, hy - 3, 2, 1, '#f0c39c'); break;
    case 'straw': for (let i = 0; i < 6; i++) put(hx - 2 + i % 3, hy - 6 + i, 8 - i % 2, 1, i % 2 ? '#d9b45a' : '#b98a1c'); break;
    case 'zwieback': put(hx, hy - 6, 7, 7, INK); put(hx + 1, hy - 5, 5, 5, '#d9a860'); put(hx + 2, hy - 4, 1, 1, '#8a5a2c'); put(hx + 4, hy - 2, 1, 1, '#8a5a2c'); break;
    // the guests' own (src/lives/guests.js): the data protection officer's ice
    // lolly, the deputy's handkerchief, the intern's two cappuccinos, Jürgen's
    // tablet with the datasheets, the carpenter's folding rule, Bernd's sugar
    case 'icelolly': put(hx + 1, hy - 9, 5, 8, INK); put(hx + 2, hy - 8, 3, 6, '#f08fb8'); put(hx + 2, hy - 8, 3, 1, '#ffd0e4'); put(hx + 3, hy - 1, 1, 3, '#d8b48a'); break;
    case 'hanky': put(hx, hy - 3, 5, 5, INK); put(hx + 1, hy - 2, 3, 3, '#f4f4ef'); put(hx + 1, hy - 2, 1, 1, '#9fc3e6'); break;
    case 'mugs': put(hx - 3, hy - 3, 5, 5, INK); put(hx - 2, hy - 2, 3, 3, '#f1f1ea'); put(hx - 2, hy - 2, 3, 1, '#c99a6a'); put(hx + 2, hy - 3, 5, 5, INK); put(hx + 3, hy - 2, 3, 3, '#f1f1ea'); put(hx + 3, hy - 2, 3, 1, '#c99a6a'); break;
    case 'tablet': put(hx - 1, hy - 7, 7, 9, INK); put(hx, hy - 6, 5, 7, '#2c313b'); put(hx + 1, hy - 5, 3, 4, '#7fb7e0'); put(hx + 1, hy - 1, 3, 1, '#e9e2d0'); break;
    case 'ruler': put(hx - 1, hy - 10, 3, 13, INK); put(hx, hy - 9, 1, 11, '#f2c230'); put(hx, hy - 6, 1, 1, '#3a2e1f'); put(hx, hy - 3, 1, 1, '#3a2e1f'); break;
    case 'lavalamp': put(hx, hy - 11, 5, 14, INK); put(hx + 1, hy - 10, 3, 8, '#f0a35a'); put(hx + 1, hy - 8, 2, 2, '#e0453a'); put(hx + 2, hy - 5, 2, 2, '#e0453a'); put(hx + 1, hy, 3, 2, '#c9cfd6'); break;
    case 'sugar': put(hx, hy - 3, 7, 4, INK); put(hx + 1, hy - 2, 2, 2, '#f4f4ef'); put(hx + 4, hy - 2, 2, 2, '#f4f4ef'); break;
    case 'multimeter': put(hx, hy - 8, 7, 10, INK); put(hx + 1, hy - 7, 5, 8, '#f2c230'); put(hx + 1, hy - 7, 5, 3, '#b9d6b0'); put(hx + 2, hy - 2, 3, 2, INK); put(hx + 7, hy, 4, 1, '#d94141'); put(hx + 7, hy + 2, 5, 1, '#23262d'); break;
    case 'crumbs': put(hx + 1, hy - 1, 2, 1, '#c08a52'); put(hx + 4, hy + 1, 1, 1, '#9a6a3a'); put(hx + 2, hy + 4, 1, 1, '#c08a52'); put(hx + 5, hy + 6, 1, 1, '#c08a52'); break;
    // the courier's hand scanner: grey grip, a small green screen, and the red
    // line it reads a label with
    case 'scanner': put(hx, hy - 4, 4, 7, INK); put(hx + 1, hy - 3, 2, 2, '#8fd9a8'); put(hx + 1, hy - 1, 2, 3, '#4a4f5a'); put(hx + 2, hy - 7, 6, 4, INK); put(hx + 3, hy - 6, 4, 2, '#f2c230'); put(hx + 8, hy - 6, 5, 1, 'rgba(255,64,64,0.8)'); put(hx + 13, hy - 7, 1, 3, 'rgba(255,64,64,0.55)'); break;
    case 'torch': put(hx, hy - 2, 6, 4, INK); put(hx + 1, hy - 1, 3, 2, '#4a4f5a'); put(hx + 4, hy - 1, 1, 2, '#fff2b0'); put(hx + 7, hy - 2, 4, 1, 'rgba(255,242,176,0.7)'); put(hx + 7, hy, 6, 1, 'rgba(255,242,176,0.7)'); put(hx + 7, hy + 2, 4, 1, 'rgba(255,242,176,0.7)'); break;
    case 'cake': put(hx - 4, hy - 7, 12, 9, INK); put(hx - 3, hy - 4, 10, 5, '#f4efe1'); put(hx - 3, hy - 4, 10, 1, '#f08fb8'); put(hx + 2, hy - 7, 1, 3, '#f2c230'); put(hx + 2, hy - 8, 1, 1, '#ff8a3a'); break;
    // what an item of the backpack becomes in the using (art/inhand.js)
    default: IN_HAND[kind]?.(hx, hy, skin);
  }
}

export function shadow(x, y) {
  lx.fillStyle = 'rgba(16,20,36,0.30)';
  lx.fillRect(x - 6, y - 1, 12, 1); lx.fillRect(x - 7, y, 14, 1); lx.fillRect(x - 5, y + 1, 10, 1);
}

export function chair(x, y, dir) {
  mirror(x, dir < 0);
  put(x - 8, y - 23, 4, 14, INK); put(x - 7, y - 22, 2, 12, '#3b4250');
  put(x - 7, y - 11, 11, 3, INK); put(x - 6, y - 10, 9, 1, '#4a5263');
  put(x - 2, y - 8, 2, 5, '#2b3038');
  put(x - 7, y - 3, 11, 1, '#2b3038'); put(x - 7, y - 2, 2, 2, INK); put(x + 2, y - 2, 2, 2, INK);
  mirror(CX, false);
}

// ---------- the face ----------
// What a face shows is read off what the figure already shows: the bubble
// over its head, a pose, a skin gone red (PLAN.md, „Mimik“). Nothing is
// rolled, so no recorded day can tell. A face is drawn in the head's own
// grid (HEAD in art/sprites.js: the eyes in columns 8 and 11 of rows 6 and
// 7, the mouth in 10 and 11 of row 10) after the hair, and its brows are
// ink: in the hair's colour a fringe swallows them. What lies on the eyes
// (`eye`) gives way to a blink, which closes them the usual way. Frau
// Elster's glasses keep their rows, 5 to 7. Every bubble is decided here,
// one without a face as null (tools/bench/faces.test.mjs holds the list to
// ICONS). A quiet face has no bubble: a reaction asks for it by name, and
// a scene's `mood` (sim/scene.js) is worn under everything else.
export const FACE_OF = { anger: 'anger', heart: 'joy', idea: 'joy', money: 'joy', '!': 'awe', '?': 'doubt', '...': 'fed', zzz: 'fed', sweat: 'shy', note: null, cough: 'fed', stink: 'doubt' };
export const QUIET_FACES = ['sad'];
export const POSE_FACE = { cheer: 'laugh', yell: 'anger', kick: 'anger' };
const OPEN = '#5a2420', TEETH = '#f4f4ef', CHEEK = '#ef8f8f';
// [column, row, width, height, colour: S the skin, M the mouth's, eye]
export const FACES = {
  joy: [[8, 7, 1, 1, 'S', 1], [11, 7, 1, 1, 'S', 1], [10, 10, 2, 1, 'S'], [9, 10, 1, 1, 'M'], [10, 11, 2, 1, 'M'], [12, 10, 1, 1, 'M'], [12, 8, 1, 1, CHEEK]],
  laugh: [[8, 7, 1, 1, 'S', 1], [11, 7, 1, 1, 'S', 1], [9, 11, 3, 1, OPEN], [9, 10, 4, 1, TEETH], [12, 8, 1, 1, CHEEK]],
  // the eyes narrowed under brows that meet low over the nose
  anger: [[8, 6, 1, 1, 'S', 1], [11, 6, 1, 1, 'S', 1], [7, 5, 2, 1, INK], [9, 6, 2, 1, INK], [11, 5, 2, 1, INK], [9, 10, 4, 1, 'M']],
  awe: [[8, 5, 1, 3, INK, 1], [11, 5, 1, 3, INK, 1], [7, 3, 2, 1, INK], [10, 3, 2, 1, INK], [10, 10, 2, 2, OPEN]],
  doubt: [[7, 5, 3, 1, INK], [10, 3, 2, 1, INK], [12, 4, 1, 1, INK], [10, 10, 2, 1, 'S'], [11, 10, 2, 1, 'M']],
  fed: [[8, 6, 1, 1, 'S', 1], [11, 6, 1, 1, 'S', 1], [7, 6, 3, 1, INK, 1], [10, 6, 3, 1, INK, 1], [9, 10, 4, 1, 'M']],
  shy: [[8, 6, 1, 1, 'S', 1], [11, 6, 1, 1, 'S', 1], [6, 8, 2, 1, CHEEK], [12, 8, 1, 1, CHEEK], [10, 10, 2, 1, 'S'], [10, 10, 1, 1, 'M']],
  // the eyes cast down under brows raised where they meet, the mouth a
  // small arch: its front corner would be the outline, so it bends inside
  sad: [[8, 6, 1, 1, 'S', 1], [11, 6, 1, 1, 'S', 1], [7, 5, 2, 1, INK], [9, 4, 2, 1, INK], [11, 5, 2, 1, INK], [11, 10, 1, 1, 'S'], [9, 11, 1, 1, 'M'], [11, 11, 1, 1, 'M']],
};
/** The face a figure wears now, or null: asleep or behind shades none. A
 *  pose comes first, then a skin red with anger, then the bubble, then the
 *  scene's mood. */
export function faceOf(c) {
  if (c.pose === 'sleep' || c.shades) return null;
  return POSE_FACE[poseOf(c)] || (c.red > 0.3 ? 'anger' : FACE_OF[c.emote] || (QUIET_FACES.includes(c.emote) ? c.emote : null) || c.mood || null);
}
/** The face, then the blink, which closes the eyes over any face. */
export function face(c, hl, ht, pal, skin) {
  const f = FACES[faceOf(c)], shut = c.blink > 0 || c.pose === 'sleep';
  if (f) for (const [cx, cy, w, h, col, eye] of f) {
    if ((eye && shut) || (c.id === 'elster' && cy < 8 && cy + h > 5)) continue;
    put(hl + cx, ht + cy, w, h, col === 'S' ? skin : col === 'M' ? pal.M : col);
  }
  if (shut) for (const ex of [8, 11]) put(hl + ex, ht + 6, 1, 1, skin);
}

/** The floor line a figure is shown on: the simulation's, and what it gives
 *  way by (sim/aside.js). Whoever sorts by depth sorts by this. */
export const depthOf = c => c.y + (c.ay || 0) + (onDeskEnd(c) ? 8 : 0);
/** Up on the end of Müller's desk beside the monitor: before the desk, the
 *  legs over its edge (Jürgen, cof_juergen_2c; seats.test.mjs knows the seat). */
const onDeskEnd = c => !!c.sit && !c.ground && (c.floor ?? 'og2') === 'og2' && c.x > 721 && c.x < 733 && c.y > 125 && c.y < 131;
/** What a figure is drawn after the furniture of its own line by: somebody on
 *  a chair belongs behind the edge of the desk, everybody else is in front -
 *  whoever sits on the floor as well, or the copier stood over Frau Elster,
 *  and whoever has the feet up on the desk before what stands on it. */
export const inFront = c => (c.sit && !c.ground ? 0 : c.ground === 'feetup' ? 8 : 0.2);

// ---------- down on the floor ----------
// How somebody is down (sim/acts.js `ground`): `true` sits flat with the legs
// out, or one of LOWS, which the event's text decides - Frau Elster kneels
// before the shredder, Müller squats at the snack machine. The body sinks by
// DROP; all but the flat sitting draw legs of their own.
export const LOWS = ['huddle', 'crouch', 'kneel', 'knees', 'crawl', 'bent', 'lie', 'feetup'];
const DROP = { flat: 9, huddle: 9, crouch: 6, kneel: 5, knees: 6, crawl: 6, bent: 0, lie: 0, feetup: 3 };
// where the torso lies along the floor, as far off from all fours: bent double
// on both feet (a back that has locked), and flat on the back
const LAID = { crawl: { x: 0, y: 0, head: 0 }, bent: { x: 5, y: -6, head: 4 }, lie: { x: 0, y: 5, head: 6 } };
export const lowOf = c => (c.sit && c.ground ? (LOWS.includes(c.ground) ? c.ground : 'flat') : null);
// on all fours the torso lies along the floor: its sheet a quarter turned
const TURNED = new Map();
function turned(g) {
  let q = TURNED.get(g);
  if (!q) {
    const H = g.length, W = Math.max(...g.map(l => l.length));
    q = Array.from({ length: W }, (_, col) => Array.from({ length: H }, (_, k) => g[H - 1 - k][col] ?? '.').join(''));
    q.splice(5, 1);
    TURNED.set(g, q);
  }
  return q;
}
/** By how much somebody is shorter than the grown-ups of the house. */
const SHORT = { junior: 4 };
const limb = (x, y, w, h, col) => { put(x, y, w, h, INK); put(x + 1, y + 1, w - 2, h - 2, col); };
/** What of the legs lies behind the torso: the far thigh, a shin along the floor. */
function legsBehind(low, x, Y, pal) {
  if (low === 'crouch') limb(x - 6, Y - 8, 9, 6, pal.P);
  else if (low === 'kneel' || low === 'knees') { limb(x - 14, Y - 5, 5, 6, pal.K); limb(x - 11, Y - 4, 13, 5, pal.P); limb(x - 5, Y - 8, 8, 9, pal.P); put(x - 4, Y - 4, 6, 4, pal.P); }
  else if (low === 'crawl') { limb(x - 18, Y - 5, 5, 6, pal.K); limb(x - 15, Y - 4, 11, 5, pal.P); limb(x - 10, Y - 9, 7, 10, pal.P); put(x - 10, Y - 3, 6, 3, pal.P); }
  else if (low === 'lie') { limb(x - 23, Y - 7, 5, 8, pal.K); limb(x - 19, Y - 6, 12, 6, pal.P); }
  else if (low === 'huddle') limb(x - 5, Y - 5, 10, 6, pal.P);
}
/** And in front of it: the near thigh, the shin, the shoe. */
function legsInFront(low, x, Y, pal) {
  if (low === 'crouch' || low === 'kneel') {
    const k = low === 'crouch' ? 0 : 1;
    put(x - 3, Y - 9, 12 + k, 6, INK); put(x + 4 + k, Y - 6, 5, 6, INK);
    put(x - 2, Y - 8, 10 + k, 4, pal.P); put(x + 5 + k, Y - 5, 3, 4, pal.P);
    put(x + 3 + k, Y - 2, 8, 3, INK); put(x + 4 + k, Y - 1, 6, 1, pal.K);
  } else if (low === 'feetup') {
    // on a chair, the legs over the edge of the desk
    limb(x - 4, Y - 13, 9, 7, pal.P); limb(x + 1, Y - 18, 19, 6, pal.P); put(x + 1, Y - 12, 3, 3, pal.P); limb(x + 18, Y - 23, 5, 11, pal.K);
  } else if (low === 'huddle') {
    for (const [dx, dy] of [[0, -5], [2, -7], [4, -9], [5, -10]]) put(x + dx, Y + dy, 6, 6, INK);
    put(x + 7, Y - 9, 5, 9, INK);
    for (const [dx, dy] of [[1, -4], [3, -6], [5, -8], [6, -9]]) put(x + dx, Y + dy, 4, 4, pal.P);
    put(x + 8, Y - 7, 3, 6, pal.P); put(x + 7, Y - 2, 8, 3, INK); put(x + 8, Y - 1, 6, 1, pal.K);
  }
}
// the poses that only rest the hands; huddled, they hold the knees
const RESTING = new Set(['idle', 'sad', 'sleep', 'shiver', 'nod']);
/** The hands of somebody down on the floor. On all fours both are on it, the
 *  front one at work; crouched or kneeling a hand never reaches below it. */
function lowArms(low, arms, c, t, sh, Y) {
  const pose = poseOf(c);
  if (low === 'crawl') {
    const work = pose === 'wash' ? Math.round(Math.sin(t * 5) * 3) : pose === 'tinker' ? Math.round(Math.sin(t * 11)) : 0;
    return { ...arms, front: pose === 'reach' || pose === 'push' ? [8, 7] : [4 + work, 8], back: [2, 8], elbow: null };
  }
  // the near hand on the back that hurts; what lies on the belly
  if (low === 'bent') return { ...arms, front: RESTING.has(pose) && !arms.prop ? [-9 + (pose === 'shiver' ? Math.round(Math.sin(t * 24)) : 0), -3] : [7, 4], back: [2, 8], elbow: null };
  if (low === 'feetup') return { ...arms, front: [5, 6], back: [7, 7], elbow: null };
  if (low === 'lie') return { ...arms, front: [-4 + (pose === 'type' ? Math.round(Math.sin(t * 11)) : 0), -4], back: [-6, -3], elbow: null };
  if (low === 'huddle' && RESTING.has(pose) && !arms.prop) {
    const b = pose === 'shiver' ? Math.round(Math.sin(t * 24)) : 0;
    return { ...arms, front: [8 + b, 2], back: [7 - b, 3], elbow: null };
  }
  return onFloor(arms, low, sh, Y);
}
/** Flat on the floor a hand rests on it, a pixel in the ink; the others keep theirs above it. */
function onFloor(arms, low, sh, Y) {
  const out = { ...arms }, floor = low === 'flat' ? Y - 2 : Y - 3;
  for (const k of ['front', 'back']) if (out[k] && sh + out[k][1] > floor) out[k] = [out[k][0] + 1, floor - sh];
  return out;
}
/** What somebody has in the near hand by what they are doing, and the gestures
 *  that are timed from their start: there nothing is fetched first. */
const inNearHand = c => (c.path?.length ? c.shows || c.carry || c.prop : armsOf(c, 0, false).prop || scriptedProp(c)) || null;
const TIMED = new Set(['squeeze', 'toss', 'bounce', 'bite', 'knock', 'dunk', 'chug', 'stab', 'twist', 'pop', 'wring', 'jiggle', 'jolt']);
/** The moods that last a whole scene and show in the hands as well. */
const MOOD_HANDS = { sad: 'sad', anger: 'anger', fed: '...' };
/** The arms of a figure that stands or sits, in its own way of doing it
 *  (art/moods.js): `move` carries what else of the body goes along. */
function movedArms(c, t) {
  const base = armsFor(c, t, false), pose = poseOf(c), held = scriptedProp(c) || (base.prop !== 'thumb' && base.prop) || null;
  const mood = AT_EASE.has(pose) && held ? null : c.emote ?? MOOD_HANDS[c.mood] ?? null;
  const m = moveOf(c, t, { pose, mood, held, sits: !!c.sit });
  if (!m) return [base, null];
  const move = m.move.at(m.s);
  return [seated(c, { ...base, elbow: null, at: null, front: move.front, back: move.back, ...(move.elbow && { elbow: move.elbow }), ...(m.move.prop && { prop: m.move.prop }) }), move];
}
// who wears a dress: Chantal, and two of the gala (art/voices.js)
const SKIRTED = new Set(['chantal', 'gown', 'partydress']);
export function drawChar(c, t) {
  // behind the toilet door (sim/everyday.js) nobody is seen
  if (!c.visible || c.wc) { c.head = null; return; }
  if (c.id === 'dog') return drawDog(c, t);
  // whoever waits beside a scene (sim/aside.js) stands there and looks on,
  // whatever their day has them do on the spot the scene has taken; afterwards
  // they walk over to where they are, a step for every pixel they come nearer
  if (c.onlooks || c.strolls) { const on = putStride({ ...c, onlooks: 0, strolls: 0, self: c, dir: c.onlooks || c.strolls, pose: 'idle', path: c.onlooks ? [] : [c] }, 400 - Math.abs(c.ax)); drawChar(on, t); c.head = on.head; return; }
  const pal = hooks.dressedIn?.(c) ?? hooks.coatOf?.(c) ?? PAL[c.id], treads = c.pose === 'tread' && !c.sit && !c.path.length, moving = c.path.length > 0 || treads;
  // drunk, Müller leans off his feet (render/drunk.js, set by the game alone)
  const x = Math.round(c.x + (c.ax || 0) + (hooks.drunkX?.(c, t) ?? 0)), y = Math.round(depthOf(c));
  const frame = treads ? Math.floor(t * 11) % WALK.length : stepsStiff(c) ? stiffFrame(c) : walkFrame(c);
  // down on the floor (sim/acts.js), and how
  const low = lowOf(c), ground = !!low, laid = LAID[low], sitDrop = ground ? DROP[low] : c.sit ? 3 : 0;
  const [arms1, move] = moving || low ? [armsFor(c, t, moving && !treads), null] : movedArms(c, t), stands = move && !c.sit;
  // (whoever walks has it in the hand in front already)
  const other = low || moving && !treads ? null : inOtherHand(c), arms2 = other ? { ...arms1, back: [6, 4] } : arms1;
  // on the way from the last pose to this one, and what is in the hand meanwhile (art/hands.js)
  const goes = (arms, keeps) => (HANDS.on ? handsOf(c, t, arms, { prop: arms1.prop || (moving ? null : scriptedProp(c)), other, moving: moving && !treads, down: !!low, timed: TIMED.has(poseOf(c)), holds: inNearHand, elbowOf, keeps }) : null);
  const up = low ? null : goes(arms2, a => (moving ? a : seated(c, a)));
  // `feet` is the ground they stand on; the body above them sinks with the step
  const feet = y - (stands && move.hop || 0) - Math.round(c.lift || 0) + Math.round(c.bob) - (c.pose === 'dance' && !moving && Math.abs(Math.sin(t * DANCE_BEAT)) > 0.6 ? 1 : 0), Y = feet + (moving && !c.sit ? WALK_SINK[frame] : 0);
  mirror(x, (c.dir < 0) !== !!(stands && move.turn));
  // the skin reddens with anger; a trace line can give it a tone of its own
  // (toner on Frau Elster, render/marks.js), and stays black under the red
  const tone = hooks.skinTone?.(c);
  const red = c.red > 0.05 ? Math.min(1, c.red) * (tone ? 0.25 : 0.6) : 0;
  const tint = tone || red ? (ch, col) => { if (ch !== 'S' && ch !== 's') return col; const own = tone ? mix(col, tone[0], tone[1]) : col; return red ? mix(own, '#e0533d', red) : own; } : null;
  const skin = tint ? tint('S', pal.S) : pal.S;
  const U = Y + sitDrop + (stands && move.sink || 0) + (c.sit ? 0 : up?.sink ?? 0) + (SHORT[c.id] ?? 0);
  const lx = x + (laid?.x ?? 0), ly = Y + (laid?.y ?? 0);
  const near = lx + SHOULDER.near, far = lx + SHOULDER.far, sh = laid ? ly - 11 : U + SHOULDER.y;
  const ends = low ? lowArms(low, arms2, c, t, sh, Y) : arms2, way = low && !laid && low !== 'feetup' && low !== 'lie' ? goes(ends, a => onFloor(a, low, sh, Y)) : up, arms = way ? way.arms : ends;
  if ((!c.sit || ground) && low !== 'feetup' && !c.lift) shadow(x, y);
  const hand = c.hands || hooks.handTone?.(c) || skin;
  if (arms.back) arm(far, sh, far + arms.back[0], sh + arms.back[1], pal.armF, hand, null, arms.backElbow && [far + arms.backElbow[0], sh + arms.backElbow[1]]);
  if (HAIRBACK[c.id]) grid(HAIRBACK[c.id], pal, laid ? lx - 4 : x - 10, laid ? ly - 20 + laid.head : U - 28);
  if (ground && low !== 'flat') legsBehind(low, x, Y, pal);
  else if (ground) {
    put(x - 4, Y - 5, 11, 6, INK); put(x - 3, Y - 4, 9, 4, pal.P);
    put(x + 5, Y - 4, 10, 5, INK); put(x + 5, Y - 3, 8, 3, pal.P);
    put(x + 13, Y - 7, 4, 8, INK); put(x + 14, Y - 6, 2, 6, pal.K);
  } else if (c.sit) {
    put(x - 4, Y - 11, 11, 5, INK); put(x - 3, Y - 10, 9, 3, pal.P);
    put(x + 4, Y - 8, 4, 8, INK); put(x + 5, Y - 7, 2, 6, pal.P);
    put(x + 4, Y - 2, 6, 3, INK); put(x + 5, Y - 1, 4, 1, pal.K);
  }
  const legs = low === 'bent' ? LEGS[x % 4 < 2 ? 'stand' : WALK[0]] : c.sit ? null : moving ? LEGS[WALK[frame]] : poseOf(c) === 'kick' ? LEGS.kick : LEGS[move?.legs] ?? LEGS.stand;
  if (legs) grid(legs, pal, x - 7, feet - 11);
  // where the legs are this frame, for what is worn on them (a wrapped ankle,
  // render/marks.js): the grid as drawn, or the near shin of a sitter
  c.legsAt = legs ? [legs, x - 7, feet - 11] : c.sit ? [null, x + 5, Y - 4] : null;
  const torso = cutTorso(TORSO[c.id]);
  if (laid) grid(turned(torso), pal, lx - 10, ly - 15); else grid(torso, pal, x - 5, U - 21);
  if (low) legsInFront(low, x, Y, pal);
  if (SKIRTED.has(c.id) && !c.sit) grid(SKIRT, pal, x - 6, Y - 12);
  if (c.id === 'kevin' && !laid) grid(HOOD, pal, x - 7, U - 22);
  if (other) prop(other, far + 6, sh + 4, skin);
  // the keys at the belt drop a pixel as each foot lands
  if (c.keys && !laid) { const jg = moving && frame % (WALK.length / 2) < 2 ? 1 : 0; put(x - 6, U - 12 + jg, 3, 4, INK); put(x - 5, U - 11 + jg, 1, 2, '#d4b24a'); }
  // the technician's tool belt over the overalls: the hammer swinging at the
  // back, the pouch in front with a screwdriver's red handle in it
  if (c.belt && !laid) {
    const jg = moving && frame % (WALK.length / 2) < 2 ? 1 : 0;
    put(x - 5, U - 12, 11, 2, INK); put(x - 5, U - 12, 11, 1, '#6b4a2f'); put(x - 1, U - 12, 2, 1, '#c9cfd6');
    put(x - 7, U - 12, 2, 6 + jg, INK); put(x - 7, U - 11, 1, 4 + jg, '#8a5a2c'); put(x - 9, U - 7 + jg, 5, 3, INK); put(x - 8, U - 6 + jg, 3, 1, '#5c6474');
    put(x + 2, U - 11, 5, 5, INK); put(x + 3, U - 10, 3, 3, '#4a311d'); put(x + 4, U - 14, 2, 3, INK); put(x + 4, U - 13, 1, 2, '#d94141');
  }
  const bow = c.gait === 'bent' && !c.sit && !low ? BOW : null, down = c.pose === 'sleep' ? 4 : bow ? bow.down : 0, fwd = c.pose === 'sleep' ? 2 : bow ? bow.fwd : 0;
  const hl = lx - 7 + fwd + (laid ? 6 : 0) + (move?.head?.[0] ?? 0), ht = (laid ? ly - 25 + laid.head : U - 33) + down + (move?.head?.[1] ?? 0) + (c.pose === 'nod' && !move && Math.sin(t * DANCE_BEAT) > 0 ? 1 : 0);
  grid(HEAD, pal, hl, ht, tint);
  const h = hooks.hairUnder ? hooks.hairUnder(c) : HAIR[c.id];
  if (h) grid(h.g, pal, hl + h.ox, ht + (h.oy || 0));
  if (c.id === 'elster') { put(hl + 2, ht - 2, 5, 4, INK); put(hl + 3, ht - 1, 3, 2, pal.H); put(hl + 7, ht + 5, 6, 1, '#4a2f22'); put(hl + 7, ht + 6, 3, 2, '#e3f1fb'); put(hl + 10, ht + 6, 3, 2, '#e3f1fb'); put(hl + 7, ht + 8, 2, 1, '#4a2f22'); put(hl + 11, ht + 8, 2, 1, '#4a2f22'); put(hl + 8, ht + 6, 1, 2, INK); put(hl + 11, ht + 6, 1, 2, INK); }
  if (c.id === 'egon') { put(hl + 7, ht + 5, 2, 1, INK); put(hl + 10, ht + 5, 3, 1, INK); }
  if (c.id === 'gabi') { put(hl + 3, ht + 13, 9, 1, INK); put(hl + 2, ht + 11, 3, 4, INK); put(hl + 3, ht + 12, 1, 2, '#4a4f5a'); put(hl + 10, ht + 11, 3, 4, INK); put(hl + 11, ht + 12, 1, 2, '#4a4f5a'); }
  if (c.id === 'markus' && !faceOf(c)) { put(hl + 9, ht + 10, 3, 1, '#ffffff'); put(hl + 12, ht + 9, 1, 1, INK); }
  // the gala's name sticker on the forehead, red band over white (sim/gala.js)
  if (c.sticker) { put(hl + 7, ht + 3, 4, 1, '#e0453a'); put(hl + 7, ht + 4, 4, 1, '#f4f4ef'); }
  if (c.shades) { put(hl + 7, ht + 5, 6, 2, INK); put(hl + 8, ht + 5, 1, 1, '#5a6a8a'); put(hl + 11, ht + 5, 1, 1, '#5a6a8a'); }
  else face(c, hl, ht, pal, skin);
  if (c.talk > 0 && Math.floor(t * 9) % 2 === 0) put(hl + 10, ht + 11, 2, 1, '#5a2420');
  if (arms.front) {
    const hx = near + arms.front[0], hy = sh + arms.front[1];
    // what lies under the near arm, the top sheet first
    const sheets = [h && [h.g, hl + h.ox, ht + (h.oy || 0)], [HEAD, hl, ht], c.id === 'kevin' && !laid && [HOOD, x - 7, U - 22],
      SKIRTED.has(c.id) && !c.sit && [SKIRT, x - 6, Y - 12], laid ? [turned(torso), lx - 10, ly - 15] : [torso, x - 5, U - 21], legs && [legs, x - 7, feet - 11]].filter(Boolean);
    const under = (px, py) => {
      for (const [g, left, top] of sheets) { const ch = g[py - top]?.[px - left]; if (ch && ch !== '.' && pal[ch]) return ch === 'O' ? null : pal[ch]; }
      return null;
    };
    const elbow = arms.elbow && [near + arms.elbow[0], sh + arms.elbow[1]];
    arm(near, sh, hx, hy, mix(pal.arm, '#ffffff', SLEEVE_LIGHT), hand, under, elbow);
    const inHand = way ? way.prop : arms.prop || (moving ? null : scriptedProp(c));
    if (inHand) prop(inHand, hx + (arms.at?.[0] ?? 0), hy + (arms.at?.[1] ?? 0), skin);
    if (!way?.busy) arms.paint?.(hx, hy);
    c.mug = [FL ? 2 * CX - hx - 4 : hx + 3, hy - 3];
    // where the near arm lies, shoulder to hand, for what is worn on it (a
    // bandage, render/marks.js), in the figure's own frame like the rest
    c.nearArm = armPoints(near, sh, hx, hy, elbow);
  } else c.nearArm = null;
  hooks.decoChar?.(c, laid ? lx - 5 : x, Y, U, hl, ht, t);
  c.head = [laid ? x + (c.dir < 0 ? -1 : 1) * (laid.x + 6) : x, ht];
  mirror(CX, false);
  // and hiccups, outside the mirror: the bubbles rise on the side he faces
  hooks.drunkChar?.(c, t);
}

// Bernd, the mixed-breed dog from "Ein haariges Problem"
export const DOG_SLEEP = [
  '..............kkkk.....',
  '.............kbbBBk....',
  '...kkkkkkkk.kbbBBBBk...',
  '..kBBBBBBBBkkbbBBBBBk..',
  '.kBBBBBBBBBBkbbBBkBBBkk',
  'kBBBsBBBBBBBBkbBBBBBBBk',
  'kBBBBBWWWWBBBBkkWWWWWkk',
  'kBBBBWWWWWWBBBBkWWkWWk.',
  '.kkkkkkkkkkkkkkkkkkkkk.'
];
/** Which pair of legs the dog has in the air: like the people's walk it goes
 *  by the ground covered, a change of pair every four pixels, so the trot
 *  keeps pace with the dog at any speed. */
export const DOG_STEP = 4;
export const dogStep = c => Math.floor(strideSoFar(c) / DOG_STEP) & 1;
export function drawDog(c, t) {
  const x = Math.round(c.x), y = Math.round(c.y), moving = c.path.length > 0;
  mirror(x, c.dir < 0);
  const B = '#a8743f', b = '#7d5228', Wh = '#efe6d0', st = dogStep(c), wag = Math.round(Math.sin(t * (c.pose === 'sleep' ? 2 : 16)) * 1.4);
  lx.fillStyle = 'rgba(16,20,36,0.28)'; lx.fillRect(x - 8, y, 17, 1);
  if (c.pose === 'sleep') {
    // curled up, chin on the front paws, ear flopped over; the breath lifts the back a little
    const breath = Math.sin(t * 1.6) > 0.3 ? 1 : 0;
    grid(DOG_SLEEP, { k: INK, B, b, W: Wh, s: '#c08e5a' }, x - 11, y - 9);
    if (breath) { put(x - 7, y - 7, 9, 1, INK); put(x - 6, y - 6, 8, 1, B); }
    put(x - 13, y - 3 + (wag > 0 ? -1 : 0), 3, 2, INK); put(x - 12, y - 3 + (wag > 0 ? -1 : 0), 2, 1, B);
    if (c.tie) { put(x + 3, y - 4, 2, 3, INK); put(x + 3, y - 3, 1, 2, '#c2304a'); }
    c.head = [FL ? x - 7 : x + 7, y - 10];
  } else {
    // a trot: the diagonal pairs take turns, and a paw in the air reaches a pixel ahead
    const legs = moving ? (st ? [[-6, 0], [-2, 1], [2, 0], [6, 1]] : [[-5, 1], [-3, 0], [3, 1], [5, 0]]) : [[-6, 0], [-3, 0], [2, 0], [5, 0]];
    if (c.pose === 'sit') { put(x - 7, y - 4, 6, 4, INK); put(x - 6, y - 3, 4, 2, B); for (const lx0 of [2, 5]) { put(x + lx0 - 1, y - 4, 3, 4, INK); put(x + lx0, y - 3, 1, 3, B); } }
    else for (const [lx0, ly] of legs) { put(x + lx0 - 1, y - 4, 3, 4 - ly, INK); put(x + lx0, y - 3, 1, 3 - ly, B); }
    const by = c.pose === 'sit' ? -2 : 0;
    put(x - 8, y - 10 + by, 15, 7, INK); put(x - 7, y - 9 + by, 13, 5, B); put(x - 3, y - 6 + by, 7, 2, Wh);
    put(x - 10, y - 12 + wag + by, 3, 5, INK); put(x - 9, y - 11 + wag + by, 1, 3, B);
    put(x + 4, y - 16 + by, 8, 8, INK); put(x + 5, y - 15 + by, 6, 6, B); put(x + 4, y - 15 + by, 2, 6, b);
    put(x + 10, y - 12 + by, 4, 4, INK); put(x + 11, y - 11 + by, 2, 2, Wh); put(x + 13, y - 12 + by, 1, 1, INK);
    put(x + 8, y - 13 + by, 1, 1, INK);
    if (c.tie) { put(x + 6, y - 8 + by, 3, 4, INK); put(x + 7, y - 7 + by, 1, 3, '#c2304a'); }
    c.head = [FL ? x - 8 : x + 8, y - 17 + by];
  }
  mirror(CX, false);
}

// emote bubbles: pixel icons above heads
export const ICONS = {
  '!': ['..1..', '..1..', '..1..', '.....', '..1..'],
  '?': ['.111.', '...1.', '..11.', '.....', '..1..'],
  '...': ['.....', '.....', '1.1.1', '.....', '.....'],
  heart: ['.1.1.', '11111', '11111', '.111.', '..1..'],
  anger: ['11.11', '1...1', '.....', '1...1', '11.11'],
  zzz: ['1111.', '..1..', '.1...', '1111.', '.....'],
  note: ['..111', '..1.1', '..1..', '111..', '11...'],
  sweat: ['..1..', '.111.', '11111', '11111', '.111.'],
  idea: ['.111.', '11111', '11111', '.111.', '.111.'],
  money: ['.111.', '1.1..', '.111.', '..1.1', '.111.'],
  // a cough's puffs, and what makes a nose wrinkle (src/traces/lines/days.js)
  cough: ['...11', '1.111', '.....', '11...', '11.1.'],
  stink: ['1..1.', '.1..1', '1..1.', '.1..1', '1..1.']
};
export const ICOL = { '!': '#d94141', '?': '#3b82c4', '...': '#5b6472', heart: '#e0567a', anger: '#d94141', zzz: '#3b82c4', note: '#7c4dbd', sweat: '#4aa3e0', idea: '#e0a91a', money: '#2f9e5b', cough: '#8a929c', stink: '#7a9a3a' };
export function drawEmote(x, top, kind, age) {
  const g = ICONS[kind]; if (!g) return;
  const by = top - 11 + (age < 0.12 ? 1 : 0);
  lx.fillStyle = INK; lx.fillRect(x - 4, by, 9, 8); lx.fillRect(x - 5, by + 1, 11, 6); lx.fillRect(x - 1, by + 8, 2, 1); lx.fillRect(x, by + 9, 1, 1);
  lx.fillStyle = '#ffffff'; lx.fillRect(x - 4, by + 1, 9, 6); lx.fillRect(x - 3, by, 7, 1); lx.fillRect(x - 3, by + 7, 7, 1); lx.fillRect(x, by + 8, 1, 1);
  lx.fillStyle = ICOL[kind];
  for (let r = 0; r < 5; r++) for (let i = 0; i < 5; i++) if (g[r][i] === '1') lx.fillRect(x - 2 + i, by + 2 + r - 1 + (r > 0 ? 0 : 0), 1, 1);
}
