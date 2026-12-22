import { env } from '../sim/state.js';
import { AGE, DAY, dayName, setFlags } from '../week/calendar.js';
import { DEMO, HIST } from '../week/demo.js';
import { applyTraces } from '../week/week.js';
import { URL0, WEEK } from './page.js';

export const chosen = {}, when = {};
// the panel's choices as the game would hold them: flag -> dayIndex (Monday = 1)
export function flagsFromChoices() { const f = {}; for (const h of HIST) if (chosen[h.ev]) f[chosen[h.ev]] = (when[h.ev] || 0) + 1; return f; }
export function applyChoices() { setFlags(flagsFromChoices()); applyTraces(); remember(); }
export function pick(p) { for (const h of HIST) { const v = p[h.ev]; chosen[h.ev] = v ? v[0] : ''; when[h.ev] = v ? v[1] : 0; } }
export function hashFor(day) { const h = HIST.filter(x => chosen[x.ev]).map(x => `${x.ev}:${chosen[x.ev]}:${when[x.ev] || 0}`).join(','); return `#d=${day}&s=${env.paused ? 1 : env.speed}&h=${h}`; }
export function remember() { if (WEEK) history.replaceState(null, '', hashFor(DAY)); }
export function gotoDay(d) { location.hash = hashFor(d); location.reload(); }
export function setChoice(ev, flag) { chosen[ev] = flag || ''; applyChoices(); }
export function setWhen(ev, d) { when[ev] = d; applyChoices(); }

// ---------- the week panel ----------
export function statusText(ev) {
  if (!chosen[ev]) return '';
  const w = when[ev] || 0, a = DAY - w;
  if (a === 1) return 'gestern';
  if (a > 1) return `vor ${a} Tagen`;
  if (a === 0) return 'heute, Spuren ab morgen';
  return 'erst am ' + dayName(w);
}
export function syncHist() {
  for (const h of HIST) {
    const s = document.getElementById('h-' + h.ev); if (!s) continue;
    s.value = chosen[h.ev] || '';
    const d = document.getElementById('hd-' + h.ev); d.value = String(when[h.ev] || 0); d.disabled = !chosen[h.ev];
    const st = document.getElementById('hs-' + h.ev); st.textContent = statusText(h.ev); st.classList.toggle('live', AGE.has(chosen[h.ev]));
  }
}
// builds the panel and returns the choices the page starts with
export function buildHist() {
  const host = document.getElementById('hist'); if (!host) return {};
  const bar = document.getElementById('days');
  if (bar) for (let d = 1; d <= 4; d++) { const b = document.createElement('button'); b.textContent = dayName(d); b.classList.toggle('on', d === DAY); b.setAttribute('aria-pressed', d === DAY ? 'true' : 'false'); b.addEventListener('click', () => gotoDay(d)); bar.append(b); }
  const nx = document.getElementById('nextday');
  if (nx) { nx.disabled = DAY >= 4; nx.addEventListener('click', () => gotoDay(DAY + 1)); }
  let room = '';
  for (const h of HIST) {
    if (h.room !== room) { room = h.room; const hd = document.createElement('div'); hd.className = 'hroom'; hd.textContent = room; host.append(hd); }
    const row = document.createElement('div'); row.className = 'hrow';
    const head = document.createElement('div'); head.className = 'hhead';
    const span = document.createElement('span'); span.textContent = h.title;
    const st = document.createElement('span'); st.className = 'hstat'; st.id = 'hs-' + h.ev;
    head.append(span, st);
    const pair = document.createElement('div'); pair.className = 'hsel';
    const sel = document.createElement('select'); sel.id = 'h-' + h.ev; sel.setAttribute('aria-label', h.title + ': Antwort');
    const none = document.createElement('option'); none.value = ''; none.textContent = '– nicht erlebt –'; sel.append(none);
    for (const [f, label] of h.opts) { const o = document.createElement('option'); o.value = f; o.textContent = label; sel.append(o); }
    sel.addEventListener('change', () => { setChoice(h.ev, sel.value); sel.blur(); });
    const day = document.createElement('select'); day.id = 'hd-' + h.ev; day.setAttribute('aria-label', h.title + ': Tag');
    for (let d = 0; d <= 3; d++) { const o = document.createElement('option'); o.value = String(d); o.textContent = 'am ' + dayName(d).slice(0, 2); day.append(o); }
    day.addEventListener('change', () => { setWhen(h.ev, +day.value); day.blur(); });
    pair.append(sel, day);
    row.append(head, pair); host.append(row);
  }
  const preset = p => { pick(p); applyChoices(); };
  document.getElementById('h-demo')?.addEventListener('click', () => preset(DEMO));
  document.getElementById('h-none')?.addEventListener('click', () => preset({}));
  document.getElementById('h-rand')?.addEventListener('click', () => { const p = {}; for (const h of HIST) if (Math.random() < 0.6) p[h.ev] = [h.opts[Math.floor(Math.random() * h.opts.length)][0], Math.floor(Math.random() * 4)]; preset(p); });
  const start = {};
  if (URL0.hist) { for (const [ev, [f, w]] of Object.entries(URL0.hist)) { const h = HIST.find(x => x.ev === ev); if (h && h.opts.some(o => o[0] === f)) start[ev] = [f, w]; } }
  if (URL0.speed && URL0.speed !== '1' && URL0.speed !== '0') document.querySelector(`[data-speed="${URL0.speed}"]`)?.click();
  return URL0.hist ? start : DEMO;
}
