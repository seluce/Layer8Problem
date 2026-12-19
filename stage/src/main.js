import { hooks } from './core/hooks.js';
import { hhmm } from './core/util.js';
import { lang, setLang, tx } from './core/text.js';
import { floorOfY, roomAt, roomName, worldY } from './sim/places.js';
import { S, W, chars, clock, env, vals } from './sim/state.js';
import { DAY, dayName, setDay } from './week/calendar.js';
import { WEATHER, beginWeather, weatherSays } from './sim/weather.js';
import { POKE, emote } from './sim/life.js';
import { applyPhase, stepFrame } from './sim/loop.js';
import { resetHouse, stepHouse } from './sim/offstage.js';
import { stepMarks } from './sim/marked.js';
import { reactToAnswer, resetReactions, stepReactions } from './sim/reactions.js';
import { STAGING, stagingFor } from './staging/index.js';
import { GALA, endGala, enterGala, stepGala } from './sim/gala.js';
import { resetGuests, stepGuests } from './sim/guests.js';
import { resetMoments, stepMoments } from './sim/moments.js';
import { closeScene, dropMoods, openScene, stepScene } from './sim/scene.js';
import { setUpDay } from './sim/day.js';
import { cut, out, render, resize, setCam, view } from './render/live.js';
import { TRACE_DRAWING } from './render/traces.js';
import { pokeItems, pokeLights, pokeThing, resetPokes, thingAt } from './render/pokes.js';
import { VIEWS, director, updateView } from './render/camera.js';
import { choose, flashEl, next, tag, trigger } from './scene/monday.js';
import { PAGE_DAY } from './ui/page.js';
import { buildHist, flagsFromChoices, pick, remember, syncHist } from './ui/history.js';
import { SLIDERS, TOGGLES, applyMemo, markView, renderLog, syncUI, whereEl } from './ui/panel.js';

// ---------- the boss upstairs, the schedule, the Kevin scene, the loop ----------
Object.assign(hooks, TRACE_DRAWING, { pokeItems, pokeLights });
// the house beyond the IT floor: its people follow the simulation and never steer it
hooks.house = stepHouse; hooks.react = stepReactions; hooks.scene = stepScene; hooks.gala = stepGala; hooks.marks = stepMarks;
// The walk-ons' own days (sim/guests.js). Not on the seeded pages of the
// identity check: the prototype they are held against has no house, and a
// courier in the IT door is a picture it cannot have.
export const SEEDED = new URLSearchParams(location.hash.slice(1)).has('seed');
if (!SEEDED) { hooks.guests = stepGuests; hooks.moments = stepMoments; }
// the weather, too, is not the prototype's: its sky is always the clear one
WEATHER.fixed = SEEDED;
hooks.newDay = () => { resetHouse(); resetGuests(); resetMoments(); resetReactions(); resetPokes(); beginWeather(); };
hooks.renderLog = renderLog;
hooks.syncUI = syncUI;
hooks.remember = remember;
hooks.syncHist = syncHist;
hooks.dayOver = () => document.getElementById('nextday')?.classList.add('on');

document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
  const v = b.dataset.view; markView(v);
  if (v === 'auto') { director.on = true; director.hold = 0; director.pan = 0; return; }
  director.on = false; cut(() => setCam(...VIEWS[v], 2.5, true));
}));
// the weather: the day's own, or one picked; a scene that names it still wins
document.querySelectorAll('[data-weather]').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.weather;
  if (k === 'day') beginWeather(); else weatherSays(k);
  syncUI();
}));
document.querySelectorAll('[data-speed]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-speed]').forEach(x => x.classList.toggle('on', x === b));
  const s = +b.dataset.speed; env.paused = s === 0; if (s) env.speed = s;
}));
for (const key of Object.keys(SLIDERS)) {
  const inp = document.getElementById('s-' + key);
  inp.addEventListener('input', () => { vals[key] = +inp.value; syncUI(); });
  // letting go of a slider is an answer that moved this number: the stage reacts
  if (key !== 'tickets') {
    inp.addEventListener('pointerdown', () => { inp.dataset.from = inp.value; });
    inp.addEventListener('change', () => {
      const d = +inp.value - +(inp.dataset.from ?? inp.value); delete inp.dataset.from;
      if (d && S.mode === 'life') reactToAnswer({ [key]: d });
    });
  }
}
// a colleague's standing moves, as an option's `rep` would move it
// the director's scene row: an event opens at its place with its people, an
// answer puts its line's faces on, Weiter lets everybody go back
export const sceneSel = document.getElementById('scene-ev');
if (sceneSel) {
  for (const [pool, table] of Object.entries(STAGING)) for (const id of Object.keys(table)) sceneSel.add(new Option(id, pool + ':' + id));
  document.querySelectorAll('[data-scene]').forEach(b => b.addEventListener('click', () => {
    const [pool, id] = sceneSel.value.split(':'), st = stagingFor(pool, id), k = b.dataset.scene;
    if (k === 'open') { if (pool === 'party') enterGala(); if (st.dark) GALA.dark = true; openScene({ ...st, id }); }
    else if (k === 'close') closeScene();
    else { dropMoods(); reactToAnswer({ react: st.react?.[+k] || null }); }
  }));
}
// the director's gala row: the evening, the power cut, the end
document.querySelectorAll('[data-gala]').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.gala;
  if (k === 'on') { enterGala(); if (env.time < 1200) { env.time = env.target = 1200; applyPhase(); } }
  else if (k === 'dark') GALA.dark = GALA.on && !GALA.dark;
  else { closeScene(); endGala(); }
}));
document.querySelectorAll('[data-rep]').forEach(b => b.addEventListener('click', () => {
  const who = document.getElementById('rep-who')?.value;
  if (who && S.mode === 'life') reactToAnswer({ rep: { [who]: +b.dataset.rep } });
}));
document.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () => { TOGGLES[b.dataset.toggle](); applyMemo(); syncUI(); }));
document.getElementById('go')?.addEventListener('click', e => { e.currentTarget.blur(); trigger(); });
document.getElementById('restart').addEventListener('click', () => location.reload());
// the stage's language: the log keeps keys, so switching rewords every line already written
export const langBtn = document.getElementById('lang');
export const showLang = () => { if (langBtn) langBtn.textContent = lang() === 'de' ? 'EN' : 'DE'; document.documentElement.lang = lang(); };
langBtn?.addEventListener('click', () => { setLang(lang() === 'de' ? 'en' : 'de'); showLang(); renderLog(); syncUI(); });
if (new URLSearchParams(location.search).get('lang') === 'en') setLang('en');
showLang();

out.addEventListener('click', ev => {
  const r = out.getBoundingClientRect(), v = view();
  const wx = v.x0 + (ev.clientX - r.left) * (out.width / r.width) / v.s, wy = v.y0 + (ev.clientY - r.top) * (out.height / r.height) / v.s;
  const hit = chars.filter(c => c.visible && !c.upstairs && !c.inElev).map(c => {
    const top = c.id === 'dog' ? c.y - 18 : c.y - (c.lift || 0) - 36, bot = c.y - (c.lift || 0) + 2;
    return [c, wy >= top && wy <= bot ? Math.abs(wx - c.x) : 99];
  }).filter(([, d]) => d < 9).sort((a, b) => a[1] - b[1])[0];
  if (hit) {
    const c = hit[0]; emote(c, POKE[c.id], 1.6);
    if (c.id === 'dog') { flashEl(tag, tx(c.pose === 'sleep' ? 'poke.dog_sleeping' : 'poke.dog'), 2.4); c.jump = 0.2; }
    else { c.jump = 0.2; flashEl(tag, tx(`label.${c.id}`), 1.4); }
    return;
  }
  // a thing of the house answers a poke as well (render/pokes.js): here on any
  // floor, in the game only while the player looks around
  const f = floorOfY(wy), thing = thingAt(f, wx, wy - worldY(f, 0));
  if (thing) pokeThing(thing.id);
  if (wx > 362 && wx < 393 && wy > 70 && wy < 92) return flashEl(tag, tx(W.found.board ? 'poke.board_found' : 'poke.board'), 3);
  if (wx > 703 && wx < 723 && wy > 98 && wy < 113) return flashEl(tag, tx(W.found.intranet ? 'poke.screen_found' : 'poke.screen'), 3);
  if (wx > 106 && wx < 128 && wy > 85 && wy < 105) return flashEl(tag, tx(`poke.coffee_${W.coffee}`), 2.6);
});

window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (e.target.closest && e.target.closest('input')) return;
  if (k === 't' && DAY === 0) trigger();
  else if (S.mode === 'event' && 'qwe'.includes(k) && k.length === 1) choose('qwe'.indexOf(k));
  else if (S.mode === 'result' && (k === ' ' || k === 'enter')) { e.preventDefault(); next(); }
  else if (k === 'p') document.querySelector(env.paused ? '[data-speed="1"]' : '[data-speed="0"]').click();
  else if ('123456'.includes(k) && k.length === 1) document.querySelectorAll('[data-view]')[+k - 1].click();
});

export let lastNow = performance.now(), lastWhere = '';
export function frame(now) {
  const dt = Math.max(0, Math.min(0.05, (now - lastNow) / 1000)); lastNow = now;   // never backwards (embed.js)
  stepFrame(dt);
  updateView(dt);
  render(clock);
  const vv = view(), f = floorOfY(vv.y0 + vv.vh / 2);
  const room = vv.vh > 900 ? tx('where.house') : vv.vw > 500 ? tx('where.' + f) : roomName(roomAt(f, vv.x0 + vv.vw / 2));
  const paused = env.paused ? ' · ' + tx('where.paused') : '', directing = director.on && S.mode === 'life' ? ' · ' + tx('where.director') : '';
  const w = `${room} · ${dayName(DAY).slice(0, 2)} ${hhmm(env.time)}${paused}${directing}`;
  if (w !== lastWhere) { whereEl.textContent = w; lastWhere = w; }
  requestAnimationFrame(frame);
}

setDay(PAGE_DAY);
resize(); applyPhase(); syncUI();
setCam(...VIEWS.all, 2.5, true); director.hold = 4;
if (PAGE_DAY >= 1) { document.getElementById('go')?.remove(); pick(buildHist()); }
setUpDay({ day: PAGE_DAY, flags: flagsFromChoices() });
requestAnimationFrame(frame);
