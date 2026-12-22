// The 175 recorded days: golden.mjs runs each in a process of its own,
// one-process.mjs runs them one after another in one.
import { DEMO, HIST } from '../../src/week/demo.js';

export const demoFlags = Object.values(DEMO).map(([f, w]) => `${f}:${w + 1}`).join(',');
export const CASES = [];
for (const seed of [1, 2, 3]) CASES.push({ key: `monday seed ${seed}`, day: 0, seed, flags: '' });
for (const day of [1, 2, 3, 4]) for (const seed of [1, 2]) CASES.push({ key: `demo day ${day} seed ${seed}`, day, seed, flags: demoFlags });
for (const day of [1, 2, 3, 4]) for (const h of HIST) for (const [flag] of h.opts) CASES.push({ key: `${flag} day ${day}`, day, seed: 7, flags: `${flag}:1` });
export const parseFlags = s => Object.fromEntries(s.split(',').filter(Boolean).map(p => { const [f, d] = p.split(':'); return [f, +d]; }));
