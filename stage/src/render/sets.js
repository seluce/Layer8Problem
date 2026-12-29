import { WH, WW, phase } from '../sim/world.js';
import { SETS, worldY } from '../sim/places.js';
import { env } from '../sim/state.js';
import { housePeople } from '../sim/offstage.js';
import { walkersOn } from '../sim/walkons.js';
import { SCENE } from '../sim/scene.js';
import { hooks } from '../core/hooks.js';
import { drawInto } from '../art/sprites.js';
import { drawChar, drawEmote, inFront } from '../art/figures.js';
import { paintInto } from '../art/rooms.js';
import { SET_ART } from '../art/sets.js';

// A set as the camera sees it (sim/places.js SETS): while the camera stands
// in a set's band, the frame is taken from here and not from the building
// (render/live.js). Its own canvas holds the storey from its slab down,
// local y 18 to 190, as a storey canvas does; what stands for good is
// painted once per time of day, the scene's dress and its people every frame.

export const SET_H = 172;
export const so = document.createElement('canvas');
so.width = Math.max(...Object.values(SETS).map(s => s.w)); so.height = SET_H;
export const setCtx = so.getContext('2d');
// the painters fill a floor's width, as they do for a storey
export const setPaper = document.createElement('canvas');
setPaper.width = WW; setPaper.height = WH;
export const setBack = {};

export function setBackground(id) {
  const key = phase(env.time);
  if (setBack[id]?.key === key) return setBack[id].canvas;
  const pctx = setPaper.getContext('2d'), c = setBack[id]?.canvas || document.createElement('canvas');
  pctx.clearRect(0, 0, WW, WH); paintInto(pctx); SET_ART[id].paint(key); paintInto(null);
  c.width = SETS[id].w; c.height = SET_H;
  c.getContext('2d').drawImage(setPaper, 0, 18, SETS[id].w, SET_H, 0, 0, SETS[id].w, SET_H);
  setBack[id] = { key, canvas: c };
  return c;
}

/** Everybody in the set: who the scene took there, and who it brought on. */
export const setFigures = id => [...housePeople().filter(p => p.visible && p.floor === id), ...walkersOn(id)];

export function drawSet(id, t) {
  setCtx.setTransform(1, 0, 0, 1, 0, 0); setCtx.clearRect(0, 0, so.width, so.height);
  setCtx.drawImage(setBackground(id), 0, 0);
  setCtx.setTransform(1, 0, 0, 1, 0, -18); drawInto(setCtx);
  const art = SET_ART[id], dress = SCENE.dress || {}, figures = setFigures(id);
  const items = art.items(t, dress, [...figures, ...(hooks.actExtras?.(id) ?? [])]);
  for (const p of figures) items.push([p.y + inFront(p), () => drawChar(p, t)]);
  items.push(...(hooks.actItems?.(id, t) ?? []));
  items.sort((a, b) => a[0] - b[0]).forEach(i => i[1]());
  art.over(t, dress);
  for (const p of figures) if (p.emote && p.head) drawEmote(p.head[0], p.head[1], p.emote, p.emoteAge);
  hooks.topicOver?.(id);
  drawInto(null); setCtx.setTransform(1, 0, 0, 1, 0, 0);
}

// a set's lamps for the light pass, in world numbers
export const setLights = (id, t) => SET_ART[id].lights(t).map(l => ({ ...l, y: worldY(id, l.y) }));
