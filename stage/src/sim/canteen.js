// The canteen's microwave, in which the cook thaws what the menu board calls
// fresh (the operator, 18.12.2026: „nur Tiefkühlessen auftauen"). The cook's
// routine switches it on (sim/everyday.js), art/fixtures.js draws it running,
// and a poke (render/pokes.js) runs it too. Until when it runs, on the
// stage's clock (sim/state.js clock). Nothing of the day reads it, and a new
// day switches it off.
export const MICRO = { until: -1 };
export const resetMicro = () => { MICRO.until = -1; };
