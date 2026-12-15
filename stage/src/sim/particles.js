import { fx } from '../core/util.js';
import { W, motes, parts } from './state.js';

// particles in world coordinates, drawn at screen resolution
export function spawn(p) { parts.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, life: 1, age: 0, kind: 'spark', seed: fx() * 6 }, p)); }
export function sparks(n, fl, x = 128, y = 93) {
  for (let i = 0; i < n; i++) spawn({ kind: 'spark', x: x + fx() * 3, y: y + fx() * 5, vx: (fx() - 0.3) * 60, vy: -15 - fx() * 45, life: 0.35 + fx() * 0.5 });
  W.flash = Math.max(W.flash, fl); W.flashAt = [x, y];
}
export function puff(c) { for (let i = 0; i < 5; i++) spawn({ kind: 'puff', x: c.x + (fx() - 0.5) * 8, y: c.y - 36, vx: (fx() - 0.5) * 10, vy: -10 - fx() * 8, life: 1.1 + fx() * 0.5 }); }
export function stepParts(dt) {
  for (const p of parts) {
    p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.kind === 'spark') p.vy += 140 * dt; else p.vx += Math.sin(p.age * 3 + p.seed) * 6 * dt;
  }
  for (let i = parts.length - 1; i >= 0; i--) if (parts[i].age >= parts[i].life) parts.splice(i, 1);
  if (motes.length < 50) motes.push({ win: motes.length % 2, u: fx(), w: fx(), du: (fx() - 0.5) * 0.02, dw: (fx() - 0.5) * 0.03, ph: fx() * 6 });
  for (const m of motes) { m.u = (m.u + m.du * dt + 1) % 1; m.w = (m.w + m.dw * dt + 1) % 1; }
}
