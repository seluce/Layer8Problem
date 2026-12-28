// What a decision can leave in the house, as the pixels it paints: every form
// of every line (src/traces/lines) in every state of its thing, and the IT
// floor's own drawings of the traces (src/render/traces). For the benches that
// hold a small thing of the day against all of it (desk, clutter).
//
// The caller has given the page its canvas already, one whose fillRect hands
// every call to `painted` here.
import fs from 'node:fs';

export const painted = [];
/** The pixels painted since the last call, as 'x:y'. */
export const pixels = () => { const px = new Set(); for (const r of painted.splice(0)) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`${x}:${y}`); return px; };
export const meet = (a, b) => { const [s, l] = a.size < b.size ? [a, b] : [b, a]; for (const k of s) if (l.has(k)) return true; return false; };

const STATES = [{ live: true, age: 0, followed: false }, { live: false, age: 1, followed: false }, { live: false, age: 2, followed: false }, { live: false, age: 2, followed: true }];
/** Every form on the floors `floors`: { name, thing, floor, at, spots, px }. A
 *  thing that `cover`s lies over the whole room on purpose (the powder) and is
 *  left out, unless `covers`. */
export async function formsOn(floors, { covers = false } = {}) {
  const { W, DESKS } = await import('../../src/sim/state.js');
  const { setDay, setFlags } = await import('../../src/week/calendar.js');
  const { MARK_LINES, MARK_SCENES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
  const MK = await import('../../src/traces/marks.js');
  const { THINGS } = await import('../../src/art/things.js');
  const FORMS = [];
  const formsOf = (name, list) => { for (const form of list.filter(Boolean)) {
    const a = MK.anchorOf(form);
    if (!floors.includes(a.floor) || (THINGS[form.thing].cover && !covers)) continue;
    for (const t of [0, 0.37, 0.71]) for (const st of STATES) THINGS[form.thing].draw(a.x, a.y, t, st);
    FORMS.push({ name, thing: form.thing, floor: a.floor, at: form.at, spots: THINGS[form.thing].spots || [], px: pixels() });
  } };
  for (const [f, l] of Object.entries(MARK_LINES)) formsOf(f, [l.thing ? l : null, l.later?.thing ? l.later : null, l.also]);
  for (const [f, l] of Object.entries(MARK_SCENES)) formsOf(f, [l]);
  for (const [f, l] of Object.entries(MARK_DAYS)) formsOf(f, [l.thing ? l : null, l.also]);
  if (!floors.includes('og2')) return FORMS;
  const dir = new URL('../../src/render/traces/', import.meta.url);
  W.power = 0;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'index.js')) {
    const name = f.slice(0, -3), draw = (await import(new URL(f, dir)))[`${name}_draw`];
    const flags = [...new Set([...fs.readFileSync(new URL(f, dir), 'utf8').matchAll(/'([a-z][a-z0-9]*_[a-z0-9_]+)'/g)].map(m => m[1]))];
    painted.length = 0;
    for (let age = 1; age <= 6; age++) {
      setDay(9); setFlags(Object.fromEntries(flags.map(f => [f, 10 - age])));
      for (const t of [0, 0.37, 0.71, 3.2, 6.4]) { draw.display?.(109, 88, t); draw.back?.(t); draw.front?.(t); const items = []; draw.items?.(items, t); for (const [, g] of items) g(); for (const d of DESKS) draw.desk?.(d, t); }
    }
    FORMS.push({ name: `traces/${name}`, thing: null, floor: 'og2', at: null, spots: [], px: pixels() });
  }
  W.power = 1; setDay(1); setFlags({});
  return FORMS;
}
