import { hhmm } from '../core/util.js';
import { W, env, memo, vals } from '../sim/state.js';
import { WEATHER } from '../sim/weather.js';
import { log } from '../sim/life.js';
import { cut, setCam } from '../render/live.js';
import { director } from '../render/camera.js';

// ---------- page ----------
export const logEl = document.getElementById('log'), whereEl = document.getElementById('where');
export function renderLog() {
  logEl.replaceChildren(...log.slice(0, 30).map(e => {
    const li = document.createElement('li'); li.className = 'w' + e.weight;
    const b = document.createElement('button'); b.type = 'button';
    const t = document.createElement('time'); t.textContent = hhmm(e.time);
    b.append(t, ' ', e.text);
    b.addEventListener('click', () => { director.on = false; markView(null); cut(() => setCam(e.x, 112, 1.8, 2.5, true)); });
    li.append(b); return li;
  }));
}
export function markView(name) { document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === name)); }
export const SLIDERS = { l: 'Faulheit', a: 'Aggro', b: 'Chef-Radar', tickets: 'Tickets' };
export const TOGGLES = {
  btc: () => { memo.btc = !memo.btc; if (memo.btc) memo.safe = false; },
  safe: () => { memo.safe = !memo.safe; if (memo.safe) memo.btc = false; },
  stapler: () => { W.items.stapler = !W.items.stapler; }, mixtape: () => { W.items.mixtape = !W.items.mixtape; }, catpic: () => { W.items.catpic = !W.items.catpic; },
  board: () => { W.found.board = !W.found.board; }, intranet: () => { W.found.intranet = !W.found.intranet; },
  deco: () => { env.deco = !env.deco; }, rain: () => { env.rain = !env.rain; },
  // what stage.radio() does when the game's station goes on air
  radio: () => { W.radio = W.radio > 0 ? 0 : 1; }
};
export function applyMemo() {
  if (memo.btc) { W.fridgeOff = true; if (W.cables) W.coffee = 'btc'; }
  else W.fridgeOff = false;
  if (memo.safe) Object.assign(W, { coffee: 'safe', cables: false, piOn: false });
  else if (W.coffee === 'safe') W.coffee = 'ok';
  if (!memo.btc && W.coffee === 'btc') W.coffee = W.cables ? 'doom' : 'ok';
}
export function syncUI() {
  for (const key of Object.keys(SLIDERS)) { const inp = document.getElementById('s-' + key); inp.value = Math.round(vals[key]); document.getElementById('v-' + key).textContent = Math.round(vals[key]); }
  const on = { btc: memo.btc, safe: memo.safe, stapler: W.items.stapler, mixtape: W.items.mixtape, catpic: W.items.catpic, board: W.found.board, intranet: W.found.intranet, deco: env.deco, rain: env.rain, radio: W.radio > 0 };
  document.querySelectorAll('[data-toggle]').forEach(b => { b.classList.toggle('on', !!on[b.dataset.toggle]); b.setAttribute('aria-pressed', on[b.dataset.toggle] ? 'true' : 'false'); });
  document.querySelectorAll('[data-weather]').forEach(b => { const now = b.dataset.weather === WEATHER.now; b.classList.toggle('on', now); b.setAttribute('aria-pressed', now ? 'true' : 'false'); });
}
// poking things
export const POKE = { mueller: 'sweat', kevin: 'idea', chantal: 'heart', elster: 'anger', markus: 'money', gabi: '!', egon: '...', wichtig: '?', dog: 'heart' };
