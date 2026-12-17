import { hooks } from '../core/hooks.js';
import { hhmm } from '../core/util.js';
import { CH, W, chars, clock, dialTime } from '../sim/state.js';
import { PLACES } from '../sim/places.js';
import { GALA } from '../sim/gala.js';
import { ARRIVAL, TIME_CLOCK } from '../sim/arrival.js';
import { momentNow } from '../sim/moments.js';
import { housePeople } from '../sim/offstage.js';
import { emote } from '../sim/life.js';
import { INK, lx } from '../art/sprites.js';
import { SNACK, lrect } from '../art/furniture.js';
import { signWidth, text3 } from '../art/rooms.js';
import { RACK_X, RENO, ROOF, STOREYS } from '../art/floors.js';
import { PLANTS } from '../art/building.js';
import { replacedPieces, shownThings } from './marks.js';
import { MAST } from './roof.js';

// What a thing of the house does when the player clicks it while looking
// around (state.stageWatching in the game): the water cooler bubbles, the
// coffee machine hisses and says something in its own language, the boss's
// car honks. A moment in the picture, and the name of a sound the game plays
// (STAGE_VOICES in src/engine/engine_audio.js).
//
// None of it reaches the day. It draws no die, writes nothing of W, and the
// game decides nothing by it: the pixel look shows what happens and never
// decides it. The stage asks thingAt() only while the player watches
// (stageHit in src/embed.js), and a person in front of a thing comes first.
// The variety comes from counting, not from rolling: the third poke of the
// coffee machine shows the third word.

/** Two pokes this close together are one run of them (the cooler's fifth
 *  gulps, the boss's car's third sets off its alarm). */
export const STREAK_GAP = 2.5;
/** How long Müller's headlights stay on once his car is poked. */
export const LIGHTS_FOR = 12;
/** What the coffee machine's display says, poke after poke. Machines speak English. */
export const COFFEE_WORDS = ['BUSY', 'DESCALE ME', 'ERROR 418', 'NO', 'BREWING'];
/** And the printer, every so often, instead of printing. */
export const PRINTER_WORDS = 'PC LOAD LETTER';
const PRINTER_REFUSES = 4;

// the IT floor's kitchen and corridor, painted by art/rooms.js at these places
// (pokes.test.mjs holds each box against the colours painted there)
const IT_FLOOR = [
  { id: 'fridge', kind: 'fridge', box: [16, 74, 37, 121] },
  { id: 'coffee', kind: 'coffee', box: [105, 84, 129, 105] },
  { id: 'printer', kind: 'printer', box: [398, 90, 429, 121] },
  { id: 'cooler', kind: 'cooler', box: [436, 78, 455, 121] },
];

/** Every thing a click finds on floor `f` (all floors when left out), as it
 *  stands now: `{ id, kind, floor, box: [x0, y0, x1, y1] }` in the floor's own
 *  numbers, with what its picture needs. */
export function pokeables(f) {
  const list = [], on = floor => !f || f === floor;
  const away = hooks.gonePieces?.() ?? new Set();
  if (on('og2')) for (const t of IT_FLOOR) if (!away.has(t.id)) list.push({ ...t, floor: 'og2' });
  if (on('og3')) {
    for (const c of STOREYS.og3.items.filter(it => it.k === 'copier')) list.push({ id: 'copier', kind: 'copier', floor: 'og3', box: [c.x, c.y - 30, c.x + 32, c.y], x: c.x, y: c.y });
    list.push({ id: 'snack', kind: 'snack', floor: 'og3', box: [RENO.snack, SNACK.top, RENO.snack + SNACK.w, SNACK.top + SNACK.h], x: RENO.snack });
  }
  if (on('og5')) { const x = PLACES.ceoAquarium.x - 20; list.push({ id: 'aquarium', kind: 'aquarium', floor: 'og5', box: [x, 82, x + 40, 121], x }); }
  if (on('ug')) RACK_X.forEach((x, i) => away.has(`rack${i + 1}`) || list.push({ id: `rack${i + 1}`, kind: i === RACK_X.length - 1 ? 'halgerd' : 'rack', floor: 'ug', box: [x, 66, x + 26, 121], x }));
  if (on('eg')) {
    const { x, y } = TIME_CLOCK;
    list.push({ id: 'timeclock', kind: 'timeclock', floor: 'eg', box: [x, y, x + 13, y + 31] });
    // the gala parks other cars there; a trace may put B-OSS 1 in Müller's place
    if (!GALA.on) {
      const gone = replacedPieces();
      for (const c of STOREYS.eg.items.filter(it => it.k === 'car' && !gone.has(it.piece)))
        list.push({ id: c.piece ? 'muellerCar' : 'bossCar', kind: c.piece ? 'car' : 'bossCar', floor: 'eg', box: [c.x, c.y - 25, c.x + 70, c.y], x: c.x, y: c.y });
    }
  }
  if (on('roof')) {
    list.push({ id: 'mast', kind: 'mast', floor: 'roof', box: [MAST.x - 6, MAST.tip, MAST.x + 6, 121], x: MAST.x });
    for (const x of ROOF.hvac) list.push({ id: `hvac${x}`, kind: 'hvac', floor: 'roof', box: [x, 84, x + 40, 121], x });
    const x = PLACES.ashtray.x - 4;
    list.push({ id: 'ashtray', kind: 'ashtray', floor: 'roof', box: [x, 92, x + 9, 121], x });
  }
  for (const [floor, pots] of Object.entries(PLANTS)) {
    if (!on(floor) || (floor === 'eg' && GALA.on)) continue;
    for (const p of pots) list.push({ id: `plant:${floor}:${p.x}`, kind: 'plant', floor, box: [p.x, p.y, p.x + 12, p.y + 15], x: p.x, y: p.y });
  }
  return list;
}

/** The thing at (x, y) on floor `f`, in the floor's own numbers, or null:
 *  the smallest box that holds the point, a pixel of slack all round. */
export function thingAt(f, x, y) {
  const area = ({ box: [x0, y0, x1, y1] }) => (x1 - x0) * (y1 - y0);
  return pokeables(f).filter(({ box: [x0, y0, x1, y1] }) => x >= x0 - 1 && x <= x1 + 1 && y >= y0 - 1 && y <= y1 + 1).sort((a, b) => area(a) - area(b))[0] ?? null;
}

// what has been poked today: id -> { at, n, streak, sound, lights }
const POKED = new Map();
export const pokedNow = id => POKED.get(id) ?? null;
export function resetPokes() { POKED.clear(); }

/** Poke the thing `id`: its picture starts, and the name of the sound to play
 *  comes back - null when it does not answer (a moment of its own is playing
 *  there, render/moments.js, or it is not standing today). */
export function pokeThing(id) {
  const th = pokeables().find(t => t.id === id);
  if (!th) return null;
  const was = POKED.get(id), k = KINDS[th.kind];
  const p = { at: clock, n: (was?.n ?? 0) + 1, streak: was && clock - was.at < STREAK_GAP ? was.streak + 1 : 1, was };
  const sound = k.poke ? k.poke(th, p) : k.sounds[0];
  if (!sound) return null;
  delete p.was;
  POKED.set(id, Object.assign(p, { sound }));
  return sound;
}

const age = (p, t) => t - p.at;
const lasts = (th, p) => typeof KINDS[th.kind].lasts === 'function' ? KINDS[th.kind].lasts(p) : KINDS[th.kind].lasts;
/** The pictures of what was poked on floor `f`, for its painter's depth sort. */
export function pokeItems(f, t) {
  if (!POKED.size) return [];
  const items = [];
  for (const th of pokeables(f)) {
    const p = POKED.get(th.id), a = p ? age(p, t) : -1;
    if (a < 0 || a > lasts(th, p)) continue;
    items.push([th.box[3] + 0.4, () => KINDS[th.kind].draw(th, p, a, t)]);
  }
  return items;
}
/** The light a poked thing throws (headlights, a rack gone red), for the
 *  house's light pass, in the floor's own numbers. */
export function pokeLights(f, t) {
  if (!POKED.size) return [];
  const lamps = [];
  for (const th of pokeables(f)) {
    const p = POKED.get(th.id), a = p ? age(p, t) : -1, light = KINDS[th.kind].light;
    if (!light || a < 0 || a > lasts(th, p)) continue;
    lamps.push(...light(th, p, a).filter(Boolean));
  }
  return lamps;
}

// ---------- helpers ----------
const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
const blink = (a, hz) => Math.floor(a * hz * 2) % 2 === 0;
const powerOut = () => W.power > 0;
const emptyTank = () => shownThings().some(m => m.thing === 'emptyTank');
/** Whether the rare moment `id` of render/moments.js is playing now. */
const playing = id => momentNow()?.[0].id === id;
/** Whoever stands nearest on the floor looks round (a bubble, as a poke of a person gives). */
function lookRound(f, x, kind) {
  const near = (f === 'og2' ? chars.filter(c => c.visible && !c.off && !c.inElev && !c.upstairs && c !== CH.dog) : housePeople().filter(q => q.visible && q.floor === f && !q.inCab))
    .map(q => [q, Math.abs(q.x - x)]).filter(([, d]) => d < 140).sort((a, b) => a[1] - b[1])[0];
  if (near) emote(near[0], kind, 1.8);
}
/** A word on a machine's display, scrolled through when it is wider than the glass. */
function displaySays(s, X, Y, w, col, a, bg = '#0b0f12') {
  const sw = signWidth(s) - 1;
  lrect(X - 1, Y - 1, w + 2, 9, bg);
  lx.save(); lx.beginPath(); lx.rect(X, Y, w, 7); lx.clip();
  text3(lx, s, sw <= w ? X + Math.floor((w - sw) / 2) : X + w - Math.floor(a * 20) % (sw + w + 6), Y + 1, col);
  lx.restore();
}
/** A koi of the boss's tank: the body, and the other colour at its head. */
const koi = (x, y, dir, body, head) => { lrect(x, y, 4, 2, body); lrect(dir > 0 ? x + 4 : x - 1, y, 1, 2, head); };
const BUBBLE = '#e9f6fd';
/** How many turns the fan has made `a` seconds after the poke: it runs up
 *  over a second, holds, and runs down over the last. */
const fanTurn = a => (a < 0.8 ? a * a / 1.6 : a < 2 ? 0.4 + (a - 0.8) : 1.6 + Math.min(1, a - 2) - Math.min(1, a - 2) ** 2 / 2);

// ---------- what each kind does ----------
// `lasts` seconds of picture, `sounds` everything poke() may answer (the test
// holds them against the game's), `draw(th, p, a, t)` with `a` the seconds
// since the poke, and `light` what it throws into the dark.
export const KINDS = {
  cooler: {
    lasts: 1.6,
    sounds: ['bubble', 'glug'],
    // the fifth in a row and it gulps, and whoever is near looks round
    poke(th, p) { if (p.streak < 5) return 'bubble'; lookRound('og2', 446, '?'); return 'glug'; },
    draw(th, p, a) {
      const glug = p.sound === 'glug', many = glug ? 9 : 4;
      for (let i = 0; i < many; i++) {
        const k = (a - i * (glug ? 0.1 : 0.2)) / 0.85;
        if (k < 0 || k > 1) continue;
        const x = 440 + (i * 3 + p.n) % 6 + Math.round(Math.sin(k * 6 + i)), y = Math.round(97 - k * 10), big = glug && i % 2;
        lrect(x, y, big ? 3 : 2, big ? 3 : 2, BUBBLE); lrect(x + 1, y + 1, 1, 1, big ? '#9fd3ef' : '#c9e8f7');
      }
      // the water's top rocks while they come up
      if (a < 1.1) lrect(439, 87 + (Math.floor(a * 9) % 2), 9, 1, BUBBLE);
    },
  },
  coffee: {
    lasts: 3.2,
    sounds: ['brew', 'dead'],
    // its plug pulled for the day (art/things.js noCoffee) or the power off: a click, nothing more
    poke: () => powerOut() || hooks.coffeeUnplugged?.() ? 'dead' : 'brew',
    draw(th, p, a) {
      if (p.sound === 'dead') return;
      for (const t0 of [0, 0.35, 0.7, 1.05]) {
        const k = (a - t0) / 1.3;
        if (k < 0 || k > 1) continue;
        const s = 2 + Math.round(k * 3), x = 112 + Math.round(t0 * 7) + Math.round(Math.sin(k * 5 + t0 * 3) * 1.5), y = 84 - Math.round(k * 15);
        // grey enough to be seen against the kitchen's white tiles
        lrect(x, y - s, s, s, `rgba(128,138,152,${(0.85 * (1 - k)).toFixed(2)})`);
        lrect(x + 1, y - s + 1, Math.max(1, s - 2), Math.max(1, s - 2), `rgba(232,236,240,${(0.8 * (1 - k)).toFixed(2)})`);
      }
      const word = COFFEE_WORDS[(p.n - 1) % COFFEE_WORDS.length];
      displaySays(word, 109, 88, 17, word.startsWith('ERROR') ? '#e0443a' : '#e9c46a', a);
    },
  },
  fridge: {
    lasts: 1.7,
    sounds: ['fridge'],
    draw(th, p, a) {
      if (a < 0.08 || a > 1.55) return;
      const lit = !W.fridgeOff && !powerOut(), shelf = lit ? '#d8cfa8' : '#2c3036';
      // the door swung out to the left, its inside to the room
      lrect(9, 92, 8, 29, INK); lrect(10, 93, 6, 27, '#d6dce0');
      for (const y of [100, 109]) lrect(10, y, 6, 1, '#b9c2c8');
      lrect(11, 104, 2, 5, '#5aa36a'); lrect(11, 103, 2, 1, '#2f6b3e'); lrect(13, 113, 2, 3, '#e9c46a');
      // and what lives in there
      lrect(17, 93, 19, 27, lit ? '#f8f0cf' : '#3a3f46');
      for (const y of [101, 110]) lrect(17, y, 19, 1, shelf);
      lrect(19, 94, 3, 7, '#f4f4ef'); lrect(19, 94, 3, 2, '#3b82c4');
      lrect(25, 97, 4, 4, '#c94a3a'); lrect(25, 96, 4, 1, '#e9c46a');
      lrect(19, 105, 8, 5, '#3b82c4'); lrect(19, 105, 8, 1, '#6aa6e0');
      lrect(29, 107, 3, 3, '#f4f4ef');
      // at the back of the bottom shelf, a box nobody has opened for a while
      lrect(22, 114, 9, 6, '#e9ecef'); lrect(23, 115, 7, 3, '#7f9a6a'); lrect(25, 116, 2, 1, '#5f7a4a');
      if (lit) { lrect(10, 121, 28, 2, 'rgba(255,240,180,0.22)'); lrect(6, 123, 36, 2, 'rgba(255,240,180,0.1)'); }
    },
  },
  printer: {
    lasts: 2.8,
    sounds: ['print', 'buzz', 'dead'],
    // a sheet stuck in it, or every fourth time: it will not
    poke: (th, p) => powerOut() ? 'dead' : W.printer === 'jam' || p.n % PRINTER_REFUSES === 0 ? 'buzz' : 'print',
    draw(th, p, a) {
      if (p.sound === 'dead') return;
      if (p.sound === 'buzz') {
        lrect(402, 99, 2, 2, blink(a, 5) ? '#ff4d4d' : '#5a1a1a');
        if (W.printer === 'jam') { const s = Math.floor(a * 16) % 2; lrect(415 + s, 95, 9, 6, INK); lrect(416 + s, 96, 7, 4, '#f4f4ef'); return; }
        // its little display, five pixels high, says what printers say
        lx.save(); lx.beginPath(); lx.rect(401, 98, 10, 5); lx.clip();
        lrect(401, 98, 10, 5, '#1a2a1f'); text3(lx, PRINTER_WORDS, 411 - Math.floor(a * 16) % (signWidth(PRINTER_WORDS) + 12), 98, '#9fe0a8');
        lx.restore();
        return;
      }
      lrect(402, 99, 2, 2, a < 0.9 ? (blink(a, 3) ? '#f2c230' : '#7a5a10') : '#5dff8a');
      const h = a < 0.25 ? 0 : Math.min(7, Math.round((a - 0.25) / 0.6 * 7));
      if (!h) return;
      lrect(416, 100 - h, 10, h, '#f4f4ef');
      // every third sheet is the test page: the four colours in bars
      const test = p.n % 3 === 0, bars = ['#2fb4d9', '#d94a9a', '#f2d230', '#2a2d33'];
      for (let y = 101 - h, i = 0; y < 99; y += 2, i++) lrect(417, y, test ? 8 : 5 + (i * 3) % 4, 1, test ? bars[i % 4] : '#9aa1ab');
    },
  },
  copier: {
    lasts: 2.8,
    sounds: ['copy'],
    // the old copier coughing on its own (render/moments.js) does not want a second go
    poke: () => playing('copier') ? null : 'copy',
    draw(th, p, a) {
      const { x, y } = th;
      lrect(x + 24, y - 21, 3, 2, a < 1.1 && blink(a, 3) ? '#5dff8a' : '#d94141');
      // the lamp runs under the lid and back
      if (a < 1) { const k = a < 0.5 ? a * 2 : 2 - a * 2, sx = x + 2 + Math.round(k * 26); lrect(sx - 1, y - 24, 4, 1, 'rgba(220,255,230,0.55)'); lrect(sx, y - 24, 2, 1, '#eafff1'); }
      // and out of its side comes the copy, black from edge to edge
      const w = a < 1.05 ? 0 : Math.min(9, Math.round((a - 1.05) / 0.4 * 9));
      if (w) { lrect(x - w, y - 15, w, 1, '#2a2d33'); lrect(x - w, y - 14, w, 1, '#4a4f58'); lrect(x - w, y - 15, 1, 2, '#c9cfd6'); }
    },
  },
  aquarium: {
    lasts: 1.9,
    sounds: ['glass'],
    poke: () => playing('fish') ? null : 'glass',
    draw(th, p, a) {
      // the tank emptied by boss_flood (art/things.js emptyTank): nobody left to startle
      if (emptyTank()) return;
      const x0 = th.x, water = '#3d6f8f';
      lrect(x0 + 12, 91, 5, 2, water); lrect(x0 + 23, 95, 5, 2, water);
      // the orange one shoots off to the right, the white one to the left, and both drift back
      const ox = a < 0.2 ? lerp(x0 + 12, x0 + 31, a / 0.2) : lerp(x0 + 31, x0 + 12, (a - 0.2) / 1.5);
      const wx = a < 0.25 ? lerp(x0 + 24, x0 + 5, a / 0.25) : lerp(x0 + 5, x0 + 24, (a - 0.25) / 1.45);
      koi(Math.round(ox), a < 0.2 ? 90 : 91, a < 0.2 || a > 1.7 ? 1 : -1, '#e0702a', '#f4f4ef');
      koi(Math.round(wx), a < 0.25 ? 96 : 95, a < 0.25 || a > 1.7 ? -1 : 1, '#f4f4ef', '#e0702a');
      for (let i = 0; i < 3; i++) { const k = (a - 0.1 - i * 0.25) / 0.9; if (k >= 0 && k <= 1) lrect(x0 + 18 + i * 4, Math.round(99 - k * 15), 1, 1, '#c9e8f7'); }
    },
  },
  rack: {
    lasts: 1.8,
    sounds: ['servers'],
    draw(th, p, a) {
      for (let y = 73; y < 116; y += 6) {
        lrect(th.x + 18, y, 1, 1, Math.floor(a * 12 + y) % 2 ? '#ff3b30' : '#5a1a16');
        lrect(th.x + 21, y, 1, 1, Math.floor(a * 9 + y / 6) % 2 ? '#f2a23a' : '#5a3a10');
      }
    },
    light: th => [{ x: th.x + 13, y: 92, r: 26, cut: 0.45, glow: 0.18, c: '255,70,50' }],
  },
  // the last rack is H.A.L.G.E.R.D.'s: the lens opens wide and looks back
  halgerd: {
    lasts: 2.2,
    sounds: ['halgerd'],
    draw(th, p, a) {
      const ex = th.x + 11, k = Math.min(1, a / 0.3, (2.2 - a) / 0.3);
      lrect(ex - 1, 66, 6, 5, '#0c0d10'); lrect(ex + 1, 67, 2, 2, k > 0.5 ? '#ff3b30' : '#a8241c');
      if (k > 0.5) lrect(ex + 1, 67, 1, 1, '#ffb3ad');
    },
    light: (th, p, a) => [{ x: th.x + 13, y: 68, r: 18, cut: 0.4, glow: 0.3 * Math.min(1, a / 0.3, (2.2 - a) / 0.3), c: '255,59,48' }],
  },
  // the time clock: the minute, and to a second poke without a card, no
  timeclock: {
    lasts: 2.6,
    sounds: ['beep', 'buzz'],
    poke: (th, p) => p.streak > 1 ? 'buzz' : 'beep',
    draw(th, p, a) {
      // Müller's card going in this morning has the sign (render/house.js drawTimeClock)
      if (ARRIVAL.stamped !== null && clock - ARRIVAL.stamped < 2.6) return;
      const { x, y } = TIME_CLOCK, no = p.sound === 'buzz', s = no ? 'NO CARD' : hhmm(dialTime());
      lrect(x + 10, y + 11, 2, 2, no ? (blink(a, 3) ? '#ff4d4d' : '#5a1a1a') : '#5dff8a');
      const w = signWidth(s) + 3, up = Math.min(3, Math.floor(a * 12)), L = x + 6 - Math.floor(w / 2);
      lrect(L, y - 11 - up, w, 9, INK); lrect(L + 1, y - 10 - up, w - 2, 7, no ? '#3a1414' : '#12321f');
      text3(lx, s, L + 2, y - 9 - up, no ? '#ff6b5b' : '#5dff8a');
    },
  },
  // Müller's car, locked from afar: it blinks twice, and its headlights come
  // on and stay on for a while - a second poke turns them off again
  car: {
    lasts: p => p.lights ? LIGHTS_FOR : 1.2,
    sounds: ['chirp'],
    poke(th, p) { p.lights = !(p.was?.lights && clock - p.was.at < LIGHTS_FOR); return 'chirp'; },
    draw(th, p, a) {
      const { x, y } = th, flash = a < 0.3 || (p.lights && a > 0.55 && a < 0.85);
      if (flash) { for (const fx of [x + 1, x + 66]) lrect(fx, y - 10, 3, 2, '#f2a23a'); lrect(x + 1, y - 13, 3, 3, '#ff6b5b'); }
      if (!p.lights) return;
      lrect(x + 66, y - 13, 3, 3, '#fffbe0');
      lrect(x + 69, y - 14, 6, 5, 'rgba(255,246,200,0.35)'); lrect(x + 75, y - 15, 7, 7, 'rgba(255,246,200,0.16)');
    },
    light: (th, p) => [p.lights ? { x: th.x + 72, y: th.y - 12, r: 30, cut: 0.5, glow: 0.3, c: '255,240,190' } : null],
  },
  // the boss's: it honks, and the third poke in a row sets off its alarm
  bossCar: {
    lasts: p => p.sound === 'alarm' ? 3 : 0.6,
    sounds: ['horn', 'alarm'],
    poke(th, p) { if (p.streak < 3) return 'horn'; lookRound('eg', th.x + 35, '!'); return 'alarm'; },
    draw(th, p, a) {
      const { x, y } = th, on = p.sound === 'alarm' ? blink(a, 2) : a < 0.45;
      if (!on) return;
      lrect(x + 66, y - 13, 3, 3, '#fffbe0'); lrect(x + 1, y - 13, 3, 3, '#ff6b5b');
      if (p.sound === 'alarm') for (const fx of [x + 1, x + 66]) lrect(fx, y - 10, 3, 2, '#f2a23a');
      lrect(x + 69, y - 14, 6, 5, 'rgba(255,246,200,0.35)');
    },
    light: (th, p, a) => [(p.sound === 'alarm' ? blink(a, 2) : a < 0.45) ? { x: th.x + 72, y: th.y - 12, r: 30, cut: 0.5, glow: 0.3, c: '255,240,190' } : null],
  },
  // GlobalCorp FM's mast crackles, and its lamp flashes with two quick rings
  mast: {
    lasts: 1.2,
    sounds: ['static'],
    draw(th, p, a) {
      const { x } = th, y = MAST.tip;
      if (blink(a, 6)) { lrect(x - 1, y - 1, 3, 3, '#ffd9d2'); lrect(x, y, 1, 1, '#ff5a4a'); }
      for (const t0 of [0, 0.3]) {
        const k = (a - t0) / 0.6;
        if (k < 0 || k > 1) continue;
        const r = 3 + Math.round(k * 12), col = `rgba(255,236,170,${(0.9 * (1 - k)).toFixed(2)})`;
        for (let ang = -0.6; ang <= 0.6; ang += 1 / r) { const ox = Math.round(Math.cos(ang) * r), oy = Math.round(Math.sin(ang) * r); lrect(x + ox, y + oy, 1, 1, col); lrect(x - ox, y + oy, 1, 1, col); }
      }
      // and a spark or two runs down the mast
      if (a < 0.5) lrect(x, y + 4 + Math.floor(a * 40), 1, 2, '#fff6c0');
    },
    light: (th, p, a) => [blink(a, 6) ? { x: th.x, y: MAST.tip, r: 18, cut: 0.4, glow: 0.4, c: '255,120,100' } : null],
  },
  // an air-conditioning unit: its fan runs up and down again, and air goes
  // out through the slats; poked on and on, a feather comes out of it
  hvac: {
    lasts: 3,
    sounds: ['hvac'],
    // two pigeons land on the eastern one now and then (render/moments.js)
    poke: th => playing('pigeons') && th.x === ROOF.hvac[1] ? null : 'hvac',
    draw(th, p, a) {
      const { x } = th, turn = Math.floor(fanTurn(a) * 14) % 2;
      // the fan, its blades a cross or a saltire as it goes round
      lrect(x + 23, 89, 13, 13, '#5c6474');
      if (turn) for (let i = 0; i < 13; i++) { lrect(x + 23 + i, 89 + i, 1, 1, INK); lrect(x + 35 - i, 89 + i, 1, 1, INK); }
      else { lrect(x + 29, 89, 1, 13, INK); lrect(x + 23, 95, 13, 1, INK); }
      lrect(x + 28, 94, 3, 3, '#9aa3ad');
      // air out of the slats
      for (let i = 0; i < 5; i++) {
        const k = ((a * 1.4 + i / 5) % 1), alpha = 0.5 * (1 - k) * Math.min(1, (3 - a) / 0.8);
        if (alpha <= 0.02) continue;
        lrect(x + 2 - Math.round(k * 10), 90 + i * 5 - Math.round(k * 3), 2, 1, `rgba(220,226,232,${alpha.toFixed(2)})`);
      }
      if (p.streak < 4) return;
      // a pigeon's feather, blown up out of it and floating down beside it
      const k = Math.min(1, a / 2.6), fx = Math.round(x + 30 + Math.sin(a * 4) * 3 + k * 8), fy = Math.round(a < 0.5 ? 88 - a * 30 : 73 + (a - 0.5) * 18);
      lrect(fx, fy, 3, 1, '#f4f4ef'); lrect(fx + 2, fy + 1, 1, 1, '#c9cfd6');
    },
  },
  // the old snack machine at the back of the third floor, unplugged: a knock
  // on the pane, and every fourth one the thing at the back of C4 slides a
  // little and catches again (the window's C4, src/data/de/data_vending.js)
  snack: {
    lasts: 1.2,
    sounds: ['glass', 'scrape'],
    poke: (th, p) => p.n % 4 === 0 ? 'scrape' : 'glass',
    draw(th, p, a) {
      const { x } = th, t = SNACK.top;
      if (p.sound === 'glass') {
        // the pane shivers: its sheen jumps to and fro
        if (a > 0.45) return;
        const s = Math.floor(a * 14) % 2;
        for (let i = 0; i < 6; i++) lrect(x + 13 - i + s, t + 9 + i * 2, 1, 2, '#6b7a8c');
        return;
      }
      const [cx, cy] = SNACK.coil(2, 3), dx = a < 0.5 ? -Math.round(a / 0.5 * 2) : a < 0.7 ? -2 : -1;
      lrect(x + cx, t + cy - 2, 2, 2, SNACK.glass);
      lrect(x + cx + dx, t + cy - 2, 2, 2, '#4a4f58');
    },
  },
  // the ashtray: somebody did not put theirs out
  ashtray: {
    lasts: 4,
    sounds: ['tink'],
    draw(th, p, a) {
      const { x } = th;
      lrect(x + 4, 93, 1, 1, Math.floor(a * 3) % 2 ? '#ff8a3a' : '#c2410c');
      for (let i = 0; i < 6; i++) {
        const k = ((a * 0.5 + i / 6) % 1), alpha = 0.6 * (1 - k) * Math.min(1, a / 0.4, (4 - a) / 0.8);
        if (alpha <= 0.02) continue;
        lrect(x + 4 + Math.round(Math.sin(k * 6 + a) * 2 * k), 92 - Math.round(k * 22), 1, 2, `rgba(200,206,214,${alpha.toFixed(2)})`);
      }
    },
  },
  // a plant shivers, and every other time lets a leaf go
  plant: {
    lasts: 2.6,
    sounds: ['rustle'],
    draw(th, p, a) {
      const { x, y } = th;
      if (a < 0.6) {
        const s = Math.floor(a * 16) % 2;
        for (const [dx, dy] of [[-2 - s, 2], [-3 + s, 6], [13 + s, 2], [14 - s, 6]]) lrect(x + dx, y + dy, 1, 2, '#5c6474');
      }
      if (p.n % 2 === 0) return;
      // it comes off the crown and lands beside the pot, one side or the other
      const left = p.n % 4 === 1, k = Math.min(1, a / 1.2), from = x + (left ? 2 : 8), to = x + (left ? -3 : 12);
      const fy = Math.round(lerp(y + 4, y + 14, k)), fx = Math.round(lerp(from, to, k) + Math.sin(a * 7) * 1.5 * (1 - k));
      lrect(fx, fy, 2, 1, '#3f9a63'); lrect(fx + (k < 1 ? 1 : 2), fy, 1, 1, '#276749');
    },
  },
};
