import { REACT_KINDS } from '../sim/reactions.js';
import { PICS } from '../art/pics.js';

// The short hand the scripts of acts-*.js may be written in: a list of steps
// (sim/acts.js says what each does) as one line of words.
//
//   .2             wait two seconds
//   say say:3      talk, two seconds or so many
//   ! ? ... heart anger zzz note sweat idea money sad   a face; !:3 for three
//   look drink/mug idle/-   a pose, with something in the hand, or nothing
//   ~shrug ~show/cable:2    the same for a moment only, as a gesture
//   <14 >20 >20,3  so far to the left or right of where they began
//   @206,136       to that spot of their floor
//   ^-30,-1        be there at once, before the cut has shown them
//   =30            there without lifting a foot
//   up:15          up on a desk, a chair or a sill, so many pixels; up:0 is down
//                  again, up:-6 lower than the floor, under a table
//   %30            the same sitting, on the castors of their chair
//   l r &kevin     turn left, right, to somebody
//   sit ground stand home hide back    `back`: to be seen again
//   huddle crouch kneel knees crawl bent lie feetup   down on the floor another way than
//                  `ground`, which sits flat (art/figures.js LOWS)
//   *46            how fast from now on
//   +soot          to wear (render/marks.js WEARS)
//   off:560,134    run there and be gone
//   again          from the first word on, or from `loop` where a line has it
const POSES = new Set(['idle', 'tinker', 'type', 'lean', 'sleep', 'phone', 'call', 'chat', 'phoneup', 'selfie', 'carry', 'wash', 'write', 'inspect', 'reach', 'point', 'yell', 'kick', 'thumbs', 'cross', 'shrug', 'cheer', 'wave', 'drink', 'show', 'hold', 'look', 'drill', 'sweep', 'mop', 'scratch', 'shiver', 'push', 'clap', 'dance', 'nod', 'tread', 'typefast', 'raise', 'whisper']);
const LOW_WORDS = ['huddle', 'crouch', 'kneel', 'knees', 'crawl', 'bent', 'lie', 'feetup'];
const PLAIN = { sit: 'sit', ground: 'ground', ...Object.fromEntries(LOW_WORDS.map(w => [w, w])), stand: 'stand', home: 'home', hide: 'hide', back: 'show', loop: 'loop', again: 'again' };
const hand = prop => (prop === undefined ? [] : [prop === '-' ? null : prop]);
function word(w, before) {
  const [, head, secs] = /^(.+?)(?::(-?[\d.]+))?$/.exec(w), n = secs === undefined ? undefined : +secs;
  if (PLAIN[w]) return [[PLAIN[w]]];
  if (REACT_KINDS.includes(head)) return [['emote', head, n ?? 2.2]];
  if (/^\.[\d.]+$/.test(w)) return [['wait', +w.slice(1)]];
  if (head === 'up') return [['lift', n]];
  if (head === 'say') return [['say', n ?? 2]];
  if (w === 'l' || w === 'r') return [['face', w === 'l' ? -1 : 1]];
  // at the pace set right before it (`*20 off:...`), or else in a hurry
  if (w.startsWith('off:')) { const [x, y] = w.slice(4).split(',').map(Number); return [['stand'], ...(before?.[0] === '*' ? [] : [['speed', 62]]), ['to', x, y], ['hide']]; }
  const rest = w.slice(1), nums = rest.split(',').map(Number);
  switch (w[0]) {
    case '<': return [['go', -nums[0], nums[1] ?? 0]];
    case '>': return [['go', nums[0], nums[1] ?? 0]];
    case '@': return [['to', ...nums]];
    case '^': return [['put', nums[0], nums[1] ?? 0]];
    case '=': return [['glide', nums[0]]];
    case '%': return [['roll', nums[0]]];
    case '&': return [['face', rest]];
    case '*': return [['speed', nums[0]]];
    case '+': return [['wear', rest]];
    default:
  }
  const [pose, prop] = (w[0] === '~' ? head.slice(1) : w).split('/');
  if (!POSES.has(pose)) throw new Error(`no such word in a script: ${w}`);
  return [w[0] === '~' ? ['gest', pose, n ?? 1.6, ...hand(prop)] : ['pose', pose, ...hand(prop)]];
}
export const words = line => line.trim().split(/\s+/).flatMap((w, i, all) => word(w, all[i - 1]));

// What stands there, who is brought in and where the picture goes may be a
// word as well:
//   plate@eg:176,127,141+2-5   the picture `plate` (art/pics.js; else the
//                   effect of that name), depth 141, two seconds in, for five
//   'vendor@eg:512,134< cross/folder sit'   an extra: its look, its spot, the
//                   way it faces; then a pose, and sit, ground (or how: crouch ...), talks, hidden,
//                   owns, rings, or *46 for how fast
//   'eg:512,134< call'         somebody of the house (`people`)
//   'ug:640,110,1.9+1.2-4'     a shot: x, y and z, when, and for how long
const NUM = '(-?[\\d.]+)', AT = `(\\w+):${NUM},${NUM}`;
const THING = new RegExp(`^(\\w+)@${AT}(?:,${NUM})?(?:\\+([\\d.]+))?(?:-([\\d.]+))?$`), SPOT = new RegExp(`^(?:(\\w+)@)?${AT}([<>])?$`), SHOT = new RegExp(`^${AT}(?:,${NUM})?(?:\\+([\\d.]+))?(?:-([\\d.]+))?$`);
const read = (re, w) => { const m = re.exec(w); if (!m) throw new Error(`cannot be read: ${w}`); return m.slice(1); };
const drop = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
const num = v => (v === undefined ? undefined : +v);
export function thingOf(w) {
  if (typeof w !== 'string') return w;
  const [name, floor, x, y, depth, late, lasts] = read(THING, w);
  return drop({ k: PICS[name] ? 'pic' : name, p: PICS[name] ? name : undefined, floor, x: +x, y: +y, depth: num(depth), late: num(late), lasts: num(lasts) });
}
function spotOf(line) {
  if (typeof line !== 'string') return line;
  const [first, ...more] = line.trim().split(/\s+/), [look, floor, x, y, way] = read(SPOT, first), o = drop({ look, floor, x: +x, y: +y, dir: way === '<' ? -1 : 1 });
  for (const w of more) {
    if (['sit', 'ground', 'talks', 'hidden', 'owns', 'rings'].includes(w)) o[w] = true;
    else if (LOW_WORDS.includes(w)) o.ground = w;
    else if (w[0] === '*') o.speed = +w.slice(1);
    else { const [pose, prop] = w.split('/'); if (!POSES.has(pose)) throw new Error(`no such word in a spot: ${w}`); o.pose = pose; if (prop) o.prop = prop; }
  }
  return o;
}
const shotOf = w => { if (typeof w !== 'string') return w; const [floor, x, y, z, at, secs] = read(SHOT, w); return drop({ floor, x: +x, y: +y, z: num(z), at: num(at), secs: num(secs) }); };

// Whatever a part has under another name than these is somebody's steps, `m`
// Müller's; a part that is a line itself is his alone.
const PARTS = new Set(['play', 'people', 'extras', 'things', 'shots', 'view', 'line', 'blackout', 'shake', 'silent', 'dress', 'dressed', 'dark', 'holds', 'after', 'nodes']);
function part(p) {
  if (typeof p === 'string') return { play: { mueller: words(p) } };
  const out = {}, play = { ...p.play };
  for (const [k, v] of Object.entries(p)) if (PARTS.has(k)) out[k] = v; else play[k === 'm' ? 'mueller' : k] = typeof v === 'string' ? words(v) : v;
  if (Object.keys(play).length) out.play = play;
  if (p.things) out.things = p.things.map(thingOf);
  if (p.shots) out.shots = p.shots.map(shotOf);
  for (const k of ['extras', 'people']) if (p[k]) out[k] = Object.fromEntries(Object.entries(p[k]).map(([id, v]) => [id, spotOf(v)]));
  for (const k of ['after', 'nodes']) if (p[k]) out[k] = Object.fromEntries(Object.entries(p[k]).map(([id, v]) => [id, part(v)]));
  return out;
}
/** A table of scripts in the short hand, as sim/acts.js reads it. */
export const worded = rows => Object.fromEntries(Object.entries(rows).map(([id, row]) => [id, part(row)]));
