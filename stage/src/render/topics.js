import { SCENE } from '../sim/scene.js';
import { TOPIC, TOPICS, topicSide } from '../sim/topics.js';
import { drawTopic } from '../art/topics.js';
import { peopleOn } from './ears.js';
import { actExtras } from '../sim/acts.js';
import { insetView } from './live.js';
import { worldY } from '../sim/places.js';

/** Everybody a floor shows, whom a scene brings along included. */
export const talkersOn = floor => [...peopleOn(floor), ...actExtras(floor)];
const inCorner = floor => SCENE.line?.floor === floor && floor !== SCENE.floor;
/** Those of a floor whose head the picture shows, or the corner of a call. */
export function facesIn(floor, v) {
  const w = inCorner(floor) ? insetView(SCENE.line) : v, on = talkersOn(floor);
  return w.set ? on : on.filter(p => p.head && p.head[0] > w.x0 + 4 && p.head[0] < w.x0 + w.vw - 4 && worldY(floor, p.head[1]) > w.y0 && worldY(floor, p.head[1]) + 12 < w.y0 + w.vh);
}
const floorOf = p => p.floor ?? 'og2';
/** What the talk is about, over everything else on `floor` (sim/topics.js).
 *  Whoever is on the line stands in a corner that is only as high as they are
 *  (render/live.js INSET): there it hangs beside the head and not over it. */
export function drawTopicOver(floor) {
  const { p, pic, wire } = TOPIC;
  if (!p?.head || !p.visible || floorOf(p) !== floor) return;
  const [x, y] = p.head.map(Math.round), age = TOPIC.t - TOPIC.born, dir = p.dir < 0 ? -1 : 1;
  if (wire) TOPIC.box = drawTopic(x + dir * 7, y + 3, pic, age, { side: dir, wire, pad: TOPICS.pad });
  else if (inCorner(floor)) { const v = insetView(SCENE.line), low = worldY(floor, 0); TOPIC.box = drawTopic(x + dir * 8, y + 11, pic, age, { side: dir, pad: TOPICS.pad, within: [Math.ceil(v.x0), Math.ceil(v.y0 - low), Math.floor(v.x0 + v.vw), Math.floor(v.y0 + v.vh - low)] }); }
  else TOPIC.box = drawTopic(x, y - 1, pic, age, { side: topicSide(p, talkersOn(floor)), pad: TOPICS.pad });
}
