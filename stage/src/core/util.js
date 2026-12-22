import { onFresh } from './fresh.js';

export function hhmm(time) { const h = Math.floor(time / 60) % 24, m = Math.floor(time % 60); return h + ':' + String(m).padStart(2, '0'); }

export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// Randomness that only decorates (particles, the camera's drift) draws from here, so the
// simulation's own stream is the same whether or not anything is drawn.
// the decorative stream: particles and the camera, never a decision of the day
export let fx = rng(0x5EED);
onFresh(() => { fx = rng(0x5EED); });
