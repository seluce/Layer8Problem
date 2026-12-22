import { keepFresh, onFresh } from '../core/fresh.js';

// ---------- shared state: the world, the cast, the clock ----------
// env.clock: 'auto' runs a minute of the day per second (the demo pages);
// 'game' stands until advance() raises env.target, then catches up at env.ff
// minutes per second. See stage.js.
export const env = { time: 450, rain: false, dark: 0.8, deco: true, month: 12, speed: 1, paused: false, bgKey: '', clock: 'auto', target: 450, ff: 1 };
// What the clocks on the walls show. In the game that is the game's own
// minute: an answer books its minutes at once, the house plays them only when
// the player goes on, and until then the kitchen would contradict the header.
export const DIAL = { minute: null };
export const dialTime = () => DIAL.minute ?? env.time;
// what the game hands over and the world does not own: the open mail
export const inbox = { mail: null };
// every face the coffee machine's display can show (render/live.js draws each)
export const COFFEE_STATES = ['ok', 'doom', 'btc', 'safe', 'empty', 'bsod', 'melt', 'dead'];
export const W = {
  lights: { kitchen: false, corridor: false, it: false }, lightStart: { kitchen: 0, corridor: 0, it: 0 },
  flicker: true, flickOn: 1, power: 0,
  printer: 'ok', printT: 0, fridgeNotes: 0, dishes: 2, cans: 1,
  elev: { open: 0, hold: 0, floor: 0, moving: 0 }, stairs: 0,
  coffee: 'ok', cables: false, piOn: false, fridgeOff: false, smoke: 0,
  pigeon: 0, radio: 0, ladder: false, catKeys: false, plane: null, smell: 0, cake: 0, pizza: false,
  coat: false, kevinPC: false, muellerPC: false,
  found: { board: false, intranet: false }, items: Object.fromEntries(['kevin_ram', 'golden_stapler', 'mixtape', 'cat_pic', 'contract', 'master_key', 'prince_letter', 'scotch_bottle', 'corp_chronicles'].map(id => [id, false])),
  flash: 0, flashAt: [129, 95]
};
export const S = { mode: 'life', variant: null, opt: -1, lapse: null };
// what a scene holds in the world while it stands: the power off
// (cof_machine_broke_2c). Not in W, whose checksum the recorded days keep.
export const HELD = { power: false };
export const parts = [], motes = [];
export const DESKS = [{ owner: 'kevin', x: 600, y: 130 }, { owner: 'mueller', x: 690, y: 132 }];
// the standing table in the IT floor's kitchen, where the scenes at `ktable`
// gather (cof_table_1: it wobbles)
export const KTABLE = { k: 'kitchentable', x: 139, y: 138 };
// the corner bench under the kitchen window, its back along the wall and its
// arm coming forward at the right end (art/furniture.js cornerBench)
export const KBENCH = [{ k: 'cornerbench', x: 225, y: 121 }, { k: 'cornerbencharm', x: 249, y: 128 }];
export const CH = {};
for (const [id, x, y] of [['mueller', -30, 118], ['kevin', -30, 118], ['chantal', -30, 118], ['elster', -30, 118], ['markus', -30, 118], ['gabi', -30, 118], ['egon', -30, 118], ['wichtig', -30, 118]]) { CH[id] = mk(id, x, y, 1); CH[id].visible = false; CH[id].off = true; }
CH.dog = mk('dog', 716, 133, -1); Object.assign(CH.dog, { pose: 'sleep', visible: false, off: true });
CH.egon.keys = true;
export const SPEED = { mueller: 34, kevin: 30, chantal: 28, elster: 26, markus: 38, gabi: 31, egon: 24, wichtig: 24, dog: 40 };
for (const [k, v] of Object.entries(SPEED)) CH[k].speed = v;
export const chars = Object.values(CH);
export const PEOPLE = chars.filter(c => c.id !== 'dog');

export const vals = { l: 40, a: 30, b: 25, tickets: 5 };
export const memo = { btc: false, safe: false };
export let clock = 0, timers = [];
onFresh(() => { clock = 0; timers = []; });
export const upW = mk('wichtig', -20, 17, 1); Object.assign(upW, { prop: 'folder', upstairs: true, visible: false, speed: 20 });
chars.push(upW);
export function wichtigNear() { const w = CH.wichtig; return w.visible && !w.off && w.x > 524; }
export function tickClock(dt) { clock += dt; }
export function keepTimers(keep) { timers = timers.filter(keep); }

export function mk(id, x, y, dir) {
  return { id, x, y, dir, pose: 'idle', path: [], walkT: 0, blinkAt: 1 + Math.random() * 3, blink: 0, talk: 0, red: 0, prop: null, visible: true, bob: 0, speed: 28, arrive: null, sit: false, lift: 0, emote: null, emoteT: 0, plan: null, act: null, actEnd: 0, hist: [] };
}
// what a fresh page holds (core/fresh.js)
keepFresh(env, inbox, W, S, HELD, parts, motes, CH, upW, vals, memo);
// each figure rolls its first blink while the page loads (mk); a fresh day
// rolls them again, in the same order, so it draws what a reload would draw
onFresh(() => { for (const c of chars) c.blinkAt = 1 + Math.random() * 3; });
