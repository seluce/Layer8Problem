// How a hand gets from one thing to the next.
//
// A pose is a picture: the arm in the lap, the arm at the ear. Up to 8.2 it
// went from one to the other within a single frame, and whatever a script put
// into somebody's hand was simply there - 4,800 times over in the scenes of the
// game (counted 29.12.2026). Here the hand travels, and what it holds comes
// from somewhere: small things out of a pocket, paper out of the jacket, a box
// off the floor, a thing the other one holds out of the other one's hand. It
// goes back the same way.
//
// Drawn only, and in the game only (HANDS.on, src/embed.js): the simulation
// still says 'show' and 'phone', the recorded days never hear of it, no script
// had to be touched, and nothing here draws a die.

export const HANDS = { on: false };

/** Pixels a second. Twenty pixels, from the lap to over the head, are a sixth
 *  of a second: quick enough that no gesture comes late. */
export const PACE = 120;
/** How long a hand stays where it fetches something. */
export const DIP = 0.09;
/** ... and how long it holds something out to somebody who does not take it. */
const HELD_OUT = 0.5;
/** Somebody not drawn for this long, or found this far off, begins anew: a cut
 *  shows them as they are and not on the way there. */
const GONE = 0.4, JUMP = 26;

// ---------- where a thing comes from ----------
// Measured from the shoulder, as every hand is. `far` is where the other hand
// goes along with it, `sink` how far the body bends down for it.
export const FROM = {
  pocket: { front: [-1, 8] },
  jacket: { front: [3, 1], elbow: [4, 5] },
  // from behind the back, or off whatever stands beside them
  behind: { front: [-6, 5], elbow: [-4, 2] },
  ahead: { front: [11, 0] },
  floor: { front: [8, 11], back: [5, 11], sink: 3 },
  other: { front: [12, -1] }
};
const words = s => s.trim().split(/\s+/);
export const COMES_FROM = Object.fromEntries(Object.entries({
  pocket: 'matchbox calculator notebook foldingrule phone key keyring usb pen redpen coin coins watch battery cigarette cigar candy clip ram headphones driver screwdriver torch magnifier crystal card bluecard blackcard salmoncard nailfile ball doll chocolate hanky tweezers boxcutter scissors tealabel beermat collar toycar ties tape cutters lights markers cassette stamp straw battery cotton orgone ruler multimeter tube',
  jacket: 'paper papers letter money photo yellownote pinksheet mail burning foil',
  floor: 'bosschair potplant brick shovel tongs cuffcase trolley movebox gnome hen box goldbox pinkbox parcel bag squarebag binbag pot beansack pc bucket smokebin carjack mopbucket extinguisher suitcase toolbox rucksack golfbag vacuum wetsign fan dysonfan pizzaboxes crowbar jack drill plunger biscuittin',
  behind: 'signaldisc knitting singfish alarmclock halfroll folder file clipboard binder laptop tapedlaptop tablet book blackbook manual magazine poster roll hammer saw towel hat hoodie pinkshirt greenshirt vest flowers umbrella frame disk stapler bowl knit suitjacket coolpack cable'
}).flatMap(([place, list]) => words(list).map(k => [k, place])));
/** Everything else, a cup, a plate, a tool, is taken off what is before them, and
 *  whatever has a long handle, a broom or a ladder, leans there. */
export const sourceOf = kind => COMES_FROM[kind] ?? 'ahead';

/** The same thing in another state: the bitten doughnut, the flattened can. */
export const sameThing = (a, b) => !!a && !!b && (a === b || a.startsWith(b) || b.startsWith(a) || a.slice(0, 4) === b.slice(0, 4));
// a thumb is drawn like a thing and is none
const thing = k => (k === 'thumb' ? null : k || null);

// ---------- whose hands are where ----------
let seen = new Map();
export function resetHands() { seen = new Map(); }
export const handsNow = () => seen;
const floorOf = c => c.floor ?? 'og2';
const BESIDE = [36, 16], GAVE = 1;

/** Whoever stands beside `who`, before them, and for whom `q(state)` holds. */
function beside(who, c, q) {
  for (const [o, h] of seen) {
    if (o === who || h.floor !== floorOf(c) || Math.abs(h.x - c.x) > BESIDE[0] || Math.abs(h.y - c.y) > BESIDE[1]) continue;
    if ((h.x - c.x) * (c.dir || 1) > 0 && q(h, o)) return h;
  }
  return null;
}

const toward = (from, to, k) => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
const whole = p => p && [Math.round(p[0]), Math.round(p[1])];
/** One arm on its way: hand and elbow arrive together. */
function travel(arm, hand, elbow, by) {
  if (!hand || !arm.hand) { arm.hand = hand; arm.elbow = hand && elbow; return true; }
  const d = Math.hypot(hand[0] - arm.hand[0], hand[1] - arm.hand[1]), k = d <= by ? 1 : by / d;
  arm.hand = toward(arm.hand, hand, k); arm.elbow = toward(arm.elbow, elbow, k);
  return k === 1;
}

/** The arms of `c` as they are at `t`, on the way to `arms`, and what is in the
 *  near hand meanwhile. `prop` is what should be there, `other` what the far
 *  hand holds, `holds(figure)` what a figure is holding now, `elbowOf` the
 *  elbow an arm has by itself, `keeps` fits a hand to the desk before them. */
export function handsOf(c, t, arms, { prop, other, moving, down, timed, holds, elbowOf, keeps }) {
  const who = c.self ?? c;
  let h = seen.get(who);
  const bend = (hand, elbow) => hand && (elbow ?? elbowOf(0, 0, ...hand));
  if (c.mirrored) return h && Math.abs(t - h.t) < GONE ? out(arms, h) : null;
  const dt = h ? t - h.t : 0;
  if (!h || dt < 0 || dt > GONE || h.floor !== floorOf(c) || Math.abs(h.x - c.x) > JUMP) {
    if (seen.size > 80) for (const [o, s] of seen) if (Math.abs(t - s.t) > GONE) seen.delete(o);
    seen.set(who, h = { near: { hand: arms.front, elbow: bend(arms.front, arms.elbow) }, far: { hand: arms.back, elbow: bend(arms.back, arms.backElbow) }, prop, want: prop, other, sink: 0, fetch: null, gave: null, got: null });
    Object.assign(h, { t, x: c.x, y: c.y, floor: floorOf(c) });
    return out(arms, h);
  }
  Object.assign(h, { t, x: c.x, y: c.y });

  // ---------- something else should be in the hand ----------
  if (prop !== h.want) {
    const had = thing(h.fetch ? h.fetch.old ?? h.fetch.next : h.prop), now = thing(prop);
    h.want = prop;
    if (had === now || sameThing(had, now) || (now && now === h.other) || (had && had === other) || timed) { h.prop = prop; h.fetch = null; }
    else {
      const stops = [];
      if (had && h.prop) {
        const taken = beside(who, c, (q, o) => thing(holds(o)) === had && thing(q.prop) !== had || q.got?.kind === had && t - q.got.t < GAVE);
        h.gave = { kind: had, t }; stops.push({ at: taken ? 'other' : sourceOf(had), then: null, to: taken, kind: had });
      }
      if (now) {
        const given = beside(who, c, (q, o) => (thing(q.prop) === now && thing(holds(o)) !== now) || (q.gave?.kind === now && t - q.gave.t < GAVE));
        h.got = { kind: now, t }; stops.push({ at: given ? 'other' : sourceOf(now), then: now });
      }
      // whoever is walking has a hand for a pocket, and does not stoop
      if (moving && stops.some(s => s.at !== 'pocket' && s.at !== 'jacket')) { h.prop = prop; h.fetch = null; }
      else h.fetch = { stops, wait: 0, old: had, next: now };
    }
    h.other = other;
  } else h.other = other;

  // ---------- on the way ----------
  const by = PACE * dt, stop = h.fetch?.stops[0], from = stop && FROM[stop.at];
  const way = from ? keeps({ ...arms, front: from.front, elbow: from.elbow ?? null, back: from.back ?? arms.back, backElbow: from.back ? null : arms.backElbow }) : arms;
  const there = travel(h.near, way.front, bend(way.front, way.elbow), by);
  travel(h.far, way.back, bend(way.back, way.backElbow), by);
  // whoever is down there already need not bend
  const sink = down || c.sit ? 0 : from?.sink ?? 0;
  h.sink += Math.sign(sink - h.sink) * Math.min(Math.abs(sink - h.sink), by / 6);
  if (stop && there) {
    h.fetch.wait += dt;
    // held out until the other one has it
    if (h.fetch.wait >= (stop.to && thing(stop.to.prop) !== stop.kind ? HELD_OUT : DIP)) { h.prop = stop.then; h.fetch.wait = 0; h.fetch.stops.shift(); if (!h.fetch.stops.length) { h.fetch = null; h.prop = h.want; } }
  }
  h.still = there && !h.fetch;
  return out(arms, h, keeps);
}
/** What is drawn: whole pixels, and once it has arrived the pose itself. */
function out(arms, h, keeps = a => a) {
  if (h.still || h.still === undefined) return { arms, prop: h.prop, sink: Math.round(h.sink), busy: false };
  return { arms: keeps({ ...arms, at: h.prop === h.want ? arms.at : null, front: whole(h.near.hand), elbow: whole(h.near.elbow), back: whole(h.far.hand), backElbow: whole(h.far.elbow) }), prop: h.prop, sink: Math.round(h.sink), busy: !!h.fetch };
}
