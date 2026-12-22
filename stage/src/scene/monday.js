import { hooks } from '../core/hooks.js';
import { hhmm } from '../core/util.js';
import { CH, PEOPLE, S, W, env, keepTimers, memo, upW, vals } from '../sim/state.js';
import { puff, sparks } from '../sim/particles.js';
import { busy, later, note, run } from '../sim/life.js';
import { prop } from '../art/figures.js';
import { cut, setCam } from '../render/live.js';
import { VIEWS, director } from '../render/camera.js';

export const tag = document.getElementById('tag'), chip = document.getElementById('chip');
export function flashEl(el, text, s) { el.textContent = text; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, s * 1000); }

// the real event from data_coffee.js (cof_kevin_hack_1)
export const EV = {
  text: "Kevin hat die Rückwand der Kaffeemaschine abgeschraubt und einen Raspberry Pi an die Platine gelötet. 'Ich installiere Doom auf dem Display. Und ich habe die Wassertemperatur auf 105 Grad übertaktet. Willst du den ersten Testlauf machen?'",
  opts: [
    { t: "'Ich trinke heute... Tee.'", m: 2, l: 5, a: 0, b: 0, r: "Du verlässt die Küche, bevor du als Mitschuldiger identifiziert werden kannst." },
    { t: "'Bau das sofort zurück!'", m: 10, l: -5, a: 5, b: -5, rep: { Kevin: -5 }, r: "Du zwingst ihn, die Kabel zu trennen. Kevin mault: 'Hier wird Innovation echt klein gehalten.' Die Maschine sieht wieder normal aus." },
    { t: "'Kann sie auch Bitcoin minen?'", m: 5, l: -5, a: -10, b: 10, rep: { Kevin: 10 }, r: "Kevin leuchtet förmlich. 'Gute Idee! Ich leite den Strom vom Kühlschrank um.' Ihr bastelt kurz weiter. Es riecht leicht nach verschmortem Plastik." }
  ]
};
export const SHOT = { wide: [148, 86, 1.08], two: [158, 123, 2.1], twoIn: [158, 122, 2.25], detail: [120, 96, 3.2], door: [214, 114, 1.5], right: [206, 112, 1.6] };
export function shot(name, k = 2.5, snap = false) { const [x, y, z] = SHOT[name]; setCam(x, y, z, k, snap); }
export const VARIANTS = { schon: 'Müller ist schon da', kommt: 'Kevin winkt Müller herein', detail: 'Erst das Detail, dann die Totale' };
export let lastVariant = null;
export function pickVariant() { const pool = Object.keys(VARIANTS).filter(v => v !== lastVariant); return (lastVariant = pool[Math.floor(Math.random() * pool.length)]); }

export const tb = document.getElementById('tb'), tbImg = document.getElementById('tbImg'), tbName = document.getElementById('tbName'), tbPlace = document.getElementById('tbPlace'), tbText = document.getElementById('tbText'), tbOpts = document.getElementById('tbOpts');
export function showTb({ who, name, place, text, opts, pills }) {
  tb.hidden = false;
  tbImg.hidden = !who; if (who) tbImg.src = `chars/${who}.webp`;
  tbName.textContent = name || ''; tbPlace.textContent = place || ''; tbName.parentElement.hidden = !name;
  tbText.textContent = text;
  tb.querySelector('.pills')?.remove();
  if (pills && pills.length) {
    const d = document.createElement('div'); d.className = 'pills';
    for (const p of pills) { const s = document.createElement('span'); s.className = 'pill'; s.textContent = p; d.append(s); }
    tbOpts.before(d);
  }
  tbOpts.replaceChildren(...opts.map(([label, f], i) => {
    const b = document.createElement('button'); b.type = 'button';
    const k = document.createElement('kbd'); k.textContent = opts.length > 1 ? 'QWER'[i] : 'Leertaste';
    b.append(k, label); b.addEventListener('click', f); return b;
  }));
}
export function hideTb() { tb.hidden = true; }
export const sign = v => (v > 0 ? '+' : '−') + Math.abs(v);
export function pillsFor(o) {
  const p = [`+${o.m} Min`];
  if (o.l) p.push(`Faulheit ${sign(o.l)}`);
  if (o.a) p.push(`Aggro ${sign(o.a)}`);
  if (o.b) p.push(`Chef-Radar ${sign(o.b)}`);
  for (const [n, v] of Object.entries(o.rep || {})) p.push(`${n} ${sign(v)}`);
  return p;
}

export const scene = { wasOff: {} };
export function pull(c, x, y, dir, pose, prop) {
  scene.wasOff[c.id] = scene.wasOff[c.id] ?? c.off;
  if (c.gossip) c.gossip = null;
  Object.assign(c, { x, y, dir, pose, prop, visible: true, off: false, inElev: false, atElev: false, sit: false, path: [], arrive: null, act: null, actWait: 0, untilF: null, lift: 0, liftT: 0, red: 0, holdRed: false });
}
export function trigger() {
  if (S.mode !== 'life') return;
  S.mode = 'event'; scene.wasOff = {};
  const k = CH.kevin, m = CH.mueller;
  const v = pickVariant();
  flashEl(tag, 'Ereignis · Einstieg: ' + VARIANTS[v], 3);
  const open = () => { showTb({ who: 'kevin', name: 'Kevin', place: 'Kaffeeküche · ' + hhmm(env.time), text: EV.text, opts: EV.opts.map((o, i) => [o.t, () => choose(i)]) }); k.talk = 2.6; };
  const setup = () => {
    pull(k, 140, 124, -1, 'tinker', null);
    Object.assign(W, { cables: true, piOn: true, coffee: 'doom' });
    for (const p of PEOPLE) if (p !== k && p !== m && p.visible && p.x < 300 && !p.off) { p.act = null; p.path = []; p.x = 330 + Math.random() * 40; p.y = 120; }
  };
  if (v === 'schon') cut(() => { setup(); pull(m, 172, 127, -1, 'idle', 'mug'); shot('two', 2.5, true); setCam(...SHOT.twoIn, 0.18); open(); });
  else if (v === 'detail') cut(() => {
    setup(); pull(m, 172, 127, -1, 'idle', 'mug'); shot('detail', 2.5, true); open(); sparks(16, 0.9);
    later(1.8, () => shot('two', 1.3)); later(3.6, () => setCam(...SHOT.twoIn, 0.18));
  });
  else cut(() => {
    setup(); open(); k.pose = 'wave'; k.dir = 1; shot('door', 2.5, true);
    pull(m, 300, 119, -1, 'idle', 'mug');
    m.path = [{ x: 250, y: 121 }, { x: 172, y: 127 }];
    m.arrive = () => { m.dir = -1; k.dir = -1; k.pose = 'tinker'; shot('two', 1.4); later(1.6, () => setCam(...SHOT.twoIn, 0.18)); };
  });
}

export const REACT = [
  () => {
    const m = CH.mueller, k = CH.kevin;
    m.pose = 'shrug';
    later(0.9, () => { m.pose = 'idle'; m.path = [{ x: 250, y: 121 }, { x: 296, y: 119 }]; m.arrive = null; shot('door', 0.9); });
    later(1.3, () => { k.pose = 'idle'; k.dir = 1; });
    later(3.2, () => { k.dir = -1; k.pose = 'tinker'; });
  },
  () => {
    const m = CH.mueller, k = CH.kevin;
    m.pose = 'point'; m.red = 0.8; m.holdRed = true; puff(m);
    k.pose = 'idle'; k.jump = 0.3;
    later(0.9, () => { m.pose = 'yell'; k.pose = 'tinker'; });
    later(1.6, () => { sparks(28, 1); Object.assign(W, { cables: false, piOn: false, coffee: 'safe' }); k.pose = 'idle'; m.pose = 'idle'; });
    later(2.3, () => { k.pose = 'cross'; k.talk = 1.8; m.holdRed = false; });
  },
  () => {
    const m = CH.mueller, k = CH.kevin;
    k.pose = 'cheer'; k.jump = 0.6; k.talk = 2;
    later(1.0, () => { k.pose = 'tinker'; m.path = [{ x: 156, y: 127 }]; m.arrive = () => { m.dir = -1; m.pose = 'tinker'; }; });
    later(1.9, () => { W.fridgeOff = true; W.coffee = 'btc'; sparks(8, 0.5, 33, 84); W.lightStart.kitchen = 0.9; });
    later(2.5, () => { W.smoke = 30; });
    later(3.1, () => shot('right', 1.2));
    later(3.4, () => {
      const w = CH.wichtig;
      if (!w.off || busy(w)) return;
      upW.visible = false; upW.path = [];
      run(w, [['elevOut'], ['prop', 'folder'], ['go', [289, 119]], ['face', -1], ['pose', 'look'], ['emote', '?', 2], ['wait', 2.4], ['go', 'elev'], ['elevIn']], 'sniff');
    });
  }
];

export function choose(i) {
  if (S.mode !== 'event') return;
  S.mode = 'result'; S.opt = i; keepTimers(t => t.keep);
  const o = EV.opts[i], m = CH.mueller, k = CH.kevin;
  const go2 = () => { showTb({ who: null, name: '', place: '', text: o.r, pills: pillsFor(o), opts: [['Weiter', next]] }); REACT[i](); };
  vals.l = Math.max(0, Math.min(100, vals.l + o.l)); vals.a = Math.max(0, Math.min(100, vals.a + o.a)); vals.b = Math.max(0, Math.min(100, vals.b + o.b));
  memo.safe = i === 1; memo.btc = i === 2; hooks.syncUI?.();
  if (m.path.length) cut(() => { m.path = []; m.arrive = null; m.x = 172; m.y = 127; m.dir = -1; k.dir = -1; k.pose = 'tinker'; shot('two', 2.5, true); go2(); });
  else { setCam(...SHOT.two, 1.2); go2(); }
}

export function next() {
  if (S.mode !== 'result') return;
  S.mode = 'lapse'; hideTb();
  const o = EV.opts[S.opt];
  flashEl(chip, `+${o.m} Min`, 1.6);
  S.lapse = { from: env.time, to: env.time + o.m, t: 0, dur: 1.2 };
  note(['Müller trinkt heute Tee.', 'Müller lässt Kevin die Kaffeemaschine zurückbauen. Display: SAFE MODE.', 'Die Kaffeemaschine schürft jetzt Bitcoin. Der Kühlschrank ist aus.'][S.opt], 140, 1, 'mueller');
  later(1.3, resume);
}
export function resume() {
  S.mode = 'life'; S.lapse = null;
  const m = CH.mueller, k = CH.kevin;
  const homeM = scene.wasOff.mueller ? [['go', 'elev'], ['elevIn']] : [['go', 'muellerSeat'], ['sit', 1, 'type']];
  const homeK = scene.wasOff.kevin ? [['go', 'stairs'], ['stairsIn']] : [['go', 'kevinSeat'], ['sit', 1, 'type']];
  m.pose = 'idle'; m.red = 0; m.holdRed = false;
  run(m, [['wait', S.opt === 0 ? 0.2 : 1.2], ...homeM], 'back');
  run(k, [['pose', S.opt === 2 ? 'tinker' : 'idle'], ['wait', S.opt === 2 ? 8 : 2.5], ['pose', 'idle'], ...homeK], 'back');
  if (director.on) { director.hold = 3; director.focus = 'kitchen'; setCam(...VIEWS.kitchen, 1); }
}
