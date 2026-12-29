import { ACT } from './acts.js';
import { SCENE, clampX } from './scene.js';
import { NO_PICTURE, pictureOf } from '../art/topics.js';

// Who shows what the talk is about (art/topics.js), and when.
//
// Read off the figures, never told to them: whoever has begun to speak is
// looked at once, in the frame, and the simulation knows nothing of it - no die
// is drawn and nothing of it is written on anybody. In a scene it is the
// scene's own subject, which the game hands over with it; on an ordinary day it
// is something the speaker always has on their mind. There is never more than
// one of these in the house, and a feeling shown over the same head goes first.

export const TOPICS = { on: false, pad: 2 };
/** The seconds: how long somebody has been speaking before it comes, how long
 *  it stands, and how long nobody shows another, in a scene and outside one. */
export const TOPIC_PACE = { lead: 0.35, least: 1.7, most: 3, scene: 13, day: 22 };
/** The one that stands: whose, of what, since when, until when. */
export const TOPIC = { p: null, motif: null, pic: null, t: 0, until: 0, wire: false, calm: 0, about: null, scene: null, told: 0, box: null };

/** What they talk about when nobody has told them to. */
export const ON_THEIR_MIND = {
  mueller: ['machine', 'printer', 'tangle', 'update', 'mug'], kevin: ['gamepad', 'floppy', 'robot', 'pizza', 'ram'],
  markus: ['chart', 'cloud', 'money', 'car', 'handshake'], egon: ['bulb', 'tools', 'thermostat', 'rat', 'drip'],
  elster: ['binder', 'form', 'calendar', 'safe', 'coin'], gabi: ['cake', 'parcel', 'plant', 'dog', 'heart'],
  chantal: ['phone', 'camera', 'play', 'heart', 'music'], wichtig: ['car', 'chart', 'money', 'trophy', 'moon'],
  koch: ['pot', 'tray', 'fish', 'cold'], hrclerk: ['form', 'badge', 'heart', 'calendar'], lena: ['headphones', 'mug', 'sheet'], torben: ['screen', 'trolley', 'sofa']
};
export const ANYBODYS = ['mug', 'cake', 'printer', 'parking', 'calendar', 'cold', 'elevator'];

const turns = {};
const began = new WeakMap();          // figure -> [when it began to speak, whether it has been looked at]
export function resetTopics() { Object.assign(TOPIC, { p: null, motif: null, pic: null, until: 0, wire: false, calm: 0, about: null, scene: null, told: 0 }); }
/** A scene opens: what it is about (src/engine/motifs.js), or null. */
export function topicOf(motif) { Object.assign(TOPIC, { p: null, about: motif && !NO_PICTURE.includes(motif) ? motif : null, scene: SCENE.id, calm: 0, told: 0 }); }
/** An answer stands: whoever speaks next may say what it is about once more. */
export function topicAnswered() { TOPIC.p = null; TOPIC.calm = Math.min(TOPIC.calm, 1.2); }

const speaks = p => p.talk > 0 && p.visible && !p.wc && !p.inCab && !p.emote && !!p.head && !(p.strolls || p.onlooks);
const show = (p, motif, secs, wire = false) => {
  const pic = motif && motif.slice(1) !== p.id ? pictureOf(motif) : null;
  if (pic) Object.assign(TOPIC, { p, motif, pic, wire, until: TOPIC.t + Math.max(TOPIC_PACE.least, Math.min(TOPIC_PACE.most, secs)), born: TOPIC.t, told: TOPIC.told + 1 });
  return !!pic;
};
/** In the frame, after the step: `people` are those the picture shows, `calm`
 *  whether nothing may be begun just now (a cut, the leap, the film's still). */
export function tickTopics(dt, people, calm = false) {
  TOPIC.t += dt;
  TOPIC.calm = Math.max(0, TOPIC.calm - dt);
  if (TOPIC.scene && SCENE.id !== TOPIC.scene) Object.assign(TOPIC, { p: null, about: null, scene: null, calm: TOPIC_PACE.day / 2 });
  // it goes with whoever shows it: a feeling, a door, the end of the scene
  if (TOPIC.p && (TOPIC.t >= TOPIC.until || !TOPIC.p.visible || TOPIC.p.emote || !TOPIC.p.head)) TOPIC.p = null;
  for (const p of people) { const b = began.get(p); if (!(p.talk > 0)) { if (b) began.delete(p); } else if (!b) began.set(p, [TOPIC.t, false]); }
  if (!TOPICS.on || calm || TOPIC.p || TOPIC.calm > 0) return;
  if (SCENE.id) {
    if (!TOPIC.about) return;
    // a voice nobody sees comes out of the receiver while he listens
    const t = ACT.talk, me = t?.unseen && !t.who && !t.last && t.left > TOPIC_PACE.least ? ACT.players.find(a => a.id === 'mueller') : null;
    if (me && !me.steps && me.p.pose === 'call' && me.p.visible && me.p.head && !me.p.emote) { if (show(me.p, TOPIC.about, t.left, true)) TOPIC.calm = TOPIC_PACE.scene; return; }
  }
  for (const p of people) {
    const b = began.get(p);
    if (!b || b[1] || TOPIC.t - b[0] < TOPIC_PACE.lead || !speaks(p)) continue;
    b[1] = true;
    if (SCENE.id) { if (ACT.players.some(a => a.p === p) && show(p, TOPIC.about, p.talk)) { TOPIC.calm = TOPIC_PACE.scene; return; } continue; }
    // one after the other, so nobody has the same thing on their mind twice running
    const own = ON_THEIR_MIND[p.id] ?? ANYBODYS, n = turns[p.id] = (turns[p.id] ?? p.id.length) + 1;
    if (show(p, own[n % own.length], p.talk)) { TOPIC.calm = TOPIC_PACE.day; return; }
  }
}
/** Where the bubble leans: away from whoever stands nearest, and into the house. */
export function topicSide(p, people) {
  let near = null;
  for (const o of people) if (o !== p && o.visible && Math.abs(o.y - p.y) < 26 && Math.abs(o.x - p.x) < 60 && (!near || Math.abs(o.x - p.x) < Math.abs(near.x - p.x))) near = o;
  const side = near ? (near.x > p.x ? -1 : 1) : p.dir < 0 ? 1 : -1;
  return clampX(p.x + side * 14, p.floor) !== p.x + side * 14 ? -side : side;
}
