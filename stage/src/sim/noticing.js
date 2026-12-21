import { rng } from '../core/util.js';
import { hooks } from '../core/hooks.js';
import { S, W, env, vals } from './state.js';
import { GALA } from './gala.js';
import { SCENE } from './scene.js';
import { phase } from './world.js';
import { EVERY, atLeisure, begin, heldNow, onFloor, seen, spotFree } from './everyday.js';
import { atDesk } from './goings.js';
import { dayOn, doing } from '../traces/marks.js';
import { STANDING } from './reactions.js';
import { BERTH } from './bars.js';
import { sendOff } from './lives.js';

// What the house does about what the day left (src/traces/lines/days.js).
//
// A day line that is a thing stands where it stands; this is the rest: what
// a text says somebody does about it afterwards. Egon comes by the burnt
// rack later and says 'Sauber gemacht', the boss goes down twice to his koi,
// Gabi phones from the meeting room she was left, Müller coughs half the
// afternoon or spends it on the toilet, and whoever comes near him after
// the döner shop wrinkles their nose; Sabine's cake is looked at and left.
// And what GlobalCorp FM announces: the cake in the kitchenette (heardOnAir).
// And in passing, every day: whoever comes near him shows what they think of
// him, or of his mood (inPassing).
// The coffee machine with its plug pulled is the everyday's own business:
// whoever goes for a coffee turns round at it (sim/everyday.js).
//
// Like the goings it runs in the game alone (src/embed.js), decides on the
// frames the player sees and never inside a leap (tickNoticing), and draws
// its own dice, seeded from the everyday's: a draw of the page's would move
// every draw after it, and the recorded days with them. What it starts is
// one of the everyday's errands (begin), so a scene takes its people out
// of it as it takes them out of every errand. It asks before it takes
// anybody, the way the everyday does, starts nothing while a scene stands,
// and is over with the day (endNoticing).

export const NOTICE = { on: false, clock: 0, since: {}, next: {}, count: {}, near: {}, log: [], cakeAt: null };
let noDice = rng(1);
export const noticeSeed = everySeed => (everySeed ^ 0x5bd1e995) >>> 0;
export function resetNoticing(seed = Math.floor(Math.random() * 2 ** 31)) {
  noDice = rng(seed);
  Object.assign(NOTICE, { on: true, clock: 0, since: {}, next: {}, count: {}, near: {}, log: [], cakeAt: null });
}
const spell = (a, b) => a + noDice() * (b - a);
const oneOf = list => list[Math.floor(noDice() * list.length)];
const bubble = (p, kind, s = 2) => { p.emote = kind; p.emoteT = s; p.emoteAge = 0; p.emoteReal = false; };
const say = (p, s) => { p.talk = s; p.talkTo = EVERY.clock + s; };
/** Somebody of the house free on their own floor, not the IT floor's figure. */
const fromTheHouse = id => { const w = atDesk(id) || atLeisure(id); return w && !w.own ? w : null; };
/** Somebody of the IT floor at their desk with nothing on. */
const atOwnDesk = id => { const w = atLeisure(id); return w?.own && w.p.sit ? w : null; };

// GlobalCorp FM's notice for the sweet-toothed (fm_notice_cake: 'In der
// Kaffeeküche steht ein Kuchen ... Es fehlen bereits zwei Stücke'): it
// stands on the kitchen table from then on with two of its four pieces gone,
// unless the table is taken or somebody brought one already, and the last
// two go by the clock as Gabi's do (art/furniture.js CAKE_SLICE, 25 minutes
// a piece). The game says which spot is on air (stage.js radio, heardOnAir
// below), and the IT floor goes for a piece (radioCake).
export const ON_AIR = { cake: 'fm_notice_cake', gone: 50, left: 50 };
// the middle treadmill of art/things.js `treadmills` at the cooling (x 713
// to 733, its belt at y 136 to 138), and the floor behind it
export const JOG = { x: 722, y: 137, behind: 129 };

// ---------- what is done ----------
// `when`: the minute the day line stands since, or null; `first` seconds
// after it, then every `gap`, at most `most` times, while `until` minutes
// after the answer have not passed. `go` starts it and says whether it did;
// a deed that could not start tries again a little later.
export const DEEDS = {
  // 'Du hustest den halben Nachmittag'
  cough: {
    when: () => doing('mueller', 'cough'), first: [6, 14], gap: [14, 34], most: 16, until: 210,
    go() { const w = seen('mueller'); if (!w || heldNow(w.p) || w.p.emoteT > 0) return false; bubble(w.p, 'cough', 1.6); return true; },
  },
  // the afternoon on the toilet, a dash between two tickets
  runs: {
    when: () => doing('mueller', 'runs'), first: [10, 30], gap: [40, 90], most: 8, until: 300,
    go() {
      const w = atOwnDesk('mueller');
      if (!w || EVERY.wc || !spotFree('wcDoor', 'mueller')) return false;
      return begin('mueller', 'runs', [['emote', 'sweat'], ['wc'], ['home']], w);
    },
  },
  // Egon comes by later, looks at the rack and says: 'Sauber gemacht.'
  lookAtRack: {
    when: () => doing('egon', 'lookAtRack'), first: [40, 110], gap: [20, 40], most: 1, until: 600,
    go() {
      const w = fromTheHouse('egon');
      if (!w || w.floor !== 'ug' || !spotFree('rackFront', 'egon')) return false;
      return begin('egon', 'lookAtRack', [['go', 'rackFront'], ['face', 1], ['hands', 'look', null], ['wait', 3.2], ['hands', 'idle'], ['do', p => say(p, 1.4)], ['wait', 1.6], ['emote', 'note'], ['wait', 1.2], ['home']], w);
    },
  },
  // the boss sees to his koi in the barrel, twice
  seeKoi: {
    when: () => doing('wichtig', 'seeKoi'), first: [30, 90], gap: [150, 280], most: 2, until: 600,
    go() {
      const w = fromTheHouse('wichtig');
      if (!w || !spotFree('meetingTable', 'wichtig')) return false;
      return begin('wichtig', 'seeKoi', [['go', 'meetingTable'], ['at', 606, 147], ['face', 1], ['hands', 'look', null], ['wait', spell(3, 5)], ['emote', 'heart'], ['hands', 'point'], ['wait', 1.4], ['hands', 'idle'], ['wait', 1], ['home']], w);
    },
  },
  // Egon goes and stands by the digger now and then
  standByDigger: {
    when: () => doing('egon', 'standByDigger'), first: [50, 120], gap: [90, 200], most: 4, until: 600,
    go() {
      const w = fromTheHouse('egon');
      if (!w || !spotFree('entrance', 'egon')) return false;
      return begin('egon', 'standByDigger', [['go', 'entrance'], ['at', 584, 147], ['face', 1], ['hands', 'cross'], ['wait', spell(5, 10)], ['hands', 'scratch'], ['wait', 2], ['hands', 'idle'], ['home']], w);
    },
  },
  // 'Kevin joggt jetzt 8 Stunden am Tag': down to the treadmills the boss
  // left in the server room, a long stretch on the middle one, and back
  // (rep_ceo_story_2c). The cellar is another floor, so it is a trip
  // (sim/lives.js sendOff): a `go` of the IT floor's own knows the IT floor
  // alone. The belt stands in the margin a walk is moved out of, so he
  // steps on and off it from behind on a line of his own (`way`)
  jog: {
    when: () => doing('kevin', 'jog'), first: [15, 45], gap: [40, 90], most: 5, until: 600,
    go() {
      const w = atOwnDesk('kevin');
      if (!w || !spotFree('cooling', 'kevin')) return false;
      const belt = (x, y) => ['do', p => { p.path = [{ x, y, way: true }]; }];
      return sendOff('kevin', { floor: 'ug', place: 'cooling', steps: [['at', JOG.x, JOG.behind], belt(JOG.x, JOG.y), ['face', 1], ['hands', 'tread', null], ['wait', spell(30, 60)], ['emote', 'sweat'], ['wait', spell(10, 20)], ['emote', oneOf(['anger', 'sweat', '...'])], ['wait', 1.4], ['hands', 'idle', null], belt(JOG.x, JOG.behind)] }, w);
    },
  },
  // left the room, Gabi phones from it, loud and in a good mood
  phoneInRoom: {
    when: () => doing('gabi', 'phoneInRoom'), first: [20, 60], gap: [70, 150], most: 5, until: 600,
    go() {
      const w = fromTheHouse('gabi');
      if (!w || !spotFree('meetingTable', 'gabi')) return false;
      const talk = [0, 1, 2].flatMap(() => [['do', p => say(p, 2.6)], ['wait', spell(2.4, 3.6)], ['emote', oneOf(['note', 'heart', '!', '...'])], ['wait', spell(1, 2)]]);
      return begin('gabi', 'phoneInRoom', [['go', 'meetingTable'], ['at', 548, 146], ['face', 1], ['hands', 'phone', 'phone'], ...talk, ['hands', 'idle', null], ['home']], w);
    },
  },
  // the zucchini cake: whoever comes by has a look at it and leaves it
  cakeLook: {
    when: () => dayOn('zucchini'), first: [20, 50], gap: [35, 80], most: 6, until: 330,
    go() {
      const who = onFloor('og2').map(o => o.id).filter(id => atOwnDesk(id) && id !== 'mueller');
      if (!who.length || !spotFree('ktable')) return false;
      const id = oneOf(who);
      return begin(id, 'cakeLook', [['go', 'ktable'], ['face', -1], ['hands', 'look'], ['wait', spell(2, 3.5)], ['emote', oneOf(['...', '?', 'sweat'])], ['wait', 1.2], ['home']]);
    },
  },
  // the radio's cake: one of the IT floor after another goes and has a
  // piece of it at the table, while there is any left
  radioCake: {
    when: () => NOTICE.cakeAt, first: [8, 20], gap: [18, 40], most: 3, until: ON_AIR.left,
    go() {
      const who = onFloor('og2').map(o => o.id).filter(id => atOwnDesk(id) && id !== 'mueller');
      if (!who.length || !W.cake || !spotFree('ktable')) return false;
      return begin(oneOf(who), 'radioCake', [['go', 'ktable'], ['face', -1], ['hands', 'reach'], ['wait', spell(1, 1.8)], ['hands', 'drink', 'slice'], ['wait', spell(3, 5)], ['emote', oneOf(['heart', 'note'])], ['wait', 1.2], ['home']]);
    },
  },
};

// ---------- what the station says ----------
export function heardOnAir(spot) {
  if (!NOTICE.on || env.clock !== 'game' || spot !== ON_AIR.cake || NOTICE.cakeAt != null || W.cake || GALA.on) return;
  if (hooks.tableTop?.() == null) return;
  W.cake = env.time - ON_AIR.gone; NOTICE.cakeAt = env.time;
}

/** The frame the player sees (src/embed.js stageFrame): what begins. */
export function tickNoticing(dt) {
  if (!NOTICE.on) return;
  NOTICE.clock += dt;
  if (GALA.on || S.mode !== 'life' || env.clock !== 'game' || SCENE.id || phase(env.time) !== 'day') return;
  for (const [k, d] of Object.entries(DEEDS)) {
    const at = d.when();
    if (at == null) continue;
    if (NOTICE.since[k] === undefined) { NOTICE.since[k] = NOTICE.clock; NOTICE.next[k] = NOTICE.clock + spell(...d.first); }
    if (NOTICE.clock < NOTICE.next[k] || (NOTICE.count[k] ?? 0) >= d.most || env.time > at + d.until || env.time > 1000) continue;
    if (d.go()) { NOTICE.count[k] = (NOTICE.count[k] ?? 0) + 1; NOTICE.next[k] = NOTICE.clock + spell(...d.gap); NOTICE.log.push([NOTICE.clock, k]); if (NOTICE.log.length > 200) NOTICE.log.shift(); }
    else NOTICE.next[k] = NOTICE.clock + spell(3, 8);
  }
  inPassing();
}

/** The day is over, or the gala begins: nothing more is noticed. */
export function endNoticing() { NOTICE.on = false; }

// ---------- in passing ----------
// Whoever comes within a step of him, once in a while each. 'Die Kollegen
// rümpfen die Nase' comes first; then his aggro, which they walk round in an
// arc (sim/bars.js) and still feel; then how they stand with him: a tune or
// a heart from the ones who like him, a sigh or a glare from the others.
// The arc runs NOSE.y in front of his chair, so they feel it on the way.
export const NOSE = { x: 30, y: 14, again: 40 };
export const PASSING = { again: 150, warm: 25, close: 60 };
const regard = r => r == null ? null : r >= PASSING.close ? 'heart' : r >= PASSING.warm ? 'note' : r <= -PASSING.close ? 'anger' : r <= -PASSING.warm ? '...' : null;
function inPassing() {
  const m = seen('mueller');
  if (!m) return;
  const garlic = doing('mueller', 'garlic') != null, cross = vals.a >= BERTH.aggro;
  for (const o of onFloor(m.floor)) {
    if (o.id === 'mueller' || heldNow(o.p) || o.p.emoteT > 0 || Math.abs(o.p.x - m.p.x) > NOSE.x || Math.abs(o.p.y - m.p.y) > NOSE.y) continue;
    if (NOTICE.clock < (NOTICE.near[o.id] ?? -1e9)) continue;
    const kind = garlic ? 'stink' : cross ? 'sweat' : regard(STANDING[o.id]);
    if (!kind) continue;
    NOTICE.near[o.id] = NOTICE.clock + (garlic ? NOSE.again : PASSING.again);
    if (noDice() < 0.7) { bubble(o.p, kind, 1.8); NOTICE.log.push([NOTICE.clock, garlic ? `nose:${o.id}` : `pass:${o.id}:${kind}`]); }
  }
}
