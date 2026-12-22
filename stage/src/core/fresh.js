// What a freshly loaded page holds, so the next day of a week can start from
// it without a reload. The demo pages reload for every day; the game plays
// all five on one page, so startDay() has to put the world back itself.
//
// A module that keeps state over a day hands it over here, at the end of the
// module: plain objects with keepFresh(), which copies them on the spot; its
// `let` variables and anything that holds functions with onFresh(). Objects
// are put back in place, so whoever holds a reference keeps a live one.
//
// tools/bench/one-process.mjs is the proof: the 175 recorded days one after
// another in one process, each the same as in a process of its own.

export const FRESH_COPIES = new Map();
// set by the first step of a day: until then the world is as it was loaded
export const freshState = { dirty: false };
export const FRESH_RESETS = [];
export function keepFresh(...objs) { for (const o of objs) FRESH_COPIES.set(o, structuredClone(o)); }
export function onFresh(f) { FRESH_RESETS.push(f); }

export const isPlain = v => !!v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype;
export function restoreInPlace(o, s) {
  if (o instanceof Map) { o.clear(); for (const [k, v] of s) o.set(k, structuredClone(v)); return; }
  if (o instanceof Set) { o.clear(); for (const v of s) o.add(structuredClone(v)); return; }
  if (Array.isArray(o)) { o.length = 0; for (const v of s) o.push(structuredClone(v)); return; }
  for (const k of Object.keys(o)) if (!(k in s)) delete o[k];
  for (const [k, v] of Object.entries(s)) {
    if (isPlain(o[k]) && isPlain(v)) restoreInPlace(o[k], v);
    else o[k] = structuredClone(v);
  }
}
export function freshen() {
  if (!freshState.dirty) return;
  for (const [o, s] of FRESH_COPIES) restoreInPlace(o, s);
  for (const f of FRESH_RESETS) f();
  freshState.dirty = false;
}
