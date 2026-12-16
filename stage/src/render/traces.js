import { DRAWS } from './traces/index.js';

// people dress for the days behind them
export function decoChar(c, x, Y, U, hl, ht, t) { for (const r of DRAWS) r.deco?.(c, x, Y, U, hl, ht, t); }

export function traceDisplay(X, Y, t) { for (const r of DRAWS) r.display?.(X, Y, t); }
export function traceBack(t) { for (const r of DRAWS) r.back?.(t); }
export function traceDesk(d, t) { for (const r of DRAWS) r.desk?.(d, t); }
export function traceItems(items, t) { for (const r of DRAWS) r.items?.(items, t); }
export function traceFront(t) { for (const r of DRAWS) r.front?.(t); }
export function traceLights(L, t) { for (const r of DRAWS) r.lights?.(L, t); }
// main.js hands these to the hooks. A module that only registers itself is a module nobody
// imports: the page never loaded this one, and every layer drew nothing at 0 errors.
export const TRACE_DRAWING = { decoChar, traceDisplay, traceDesk, traceBack, traceItems, traceFront, traceLights };
