// How the hands move with an item of the backpack (sim/items.js plays them,
// art/figures.js draws them): a squeeze, a throw and a bounce last so long
// each, the ball goes `tossUp` above the hand and `bounceDown` below it, a
// bite is at the mouth so long, a knock on the desk so long, the pin comes
// down in `stab`, the doll's arm is wrung every `twist`. The sounds fall on
// these beats, so the two files cannot keep a number each. Imports nothing:
// the simulation loads it without a canvas.
export const MOVE = { squeeze: 0.6, toss: 0.8, tossUp: 12, bounce: 0.7, bounceDown: 5, bite: 0.35, knock: 0.42, stab: 0.9, twist: 0.45, pop: 1 / 6 };
