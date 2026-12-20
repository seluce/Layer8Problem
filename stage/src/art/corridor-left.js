// What the IT floor's corridor keeps of a scene until the evening or for
// days, where the scene left it. The scene (staging/acts-*.js) and the trace
// that stands after it (art/leftovers.js) both draw from here, so the picture
// does not jump when the scene closes. Plain data: the staging reads it too.

// the bits of grey plastic kicked off the printer (sq_service_cloud_2b)
export const PRINTER_BITS = { x: 437, y: 104, floorY: 138, spread: 1, rows: 4, inks: ['#c9cfd6', '#8a929c'] };
// Müller as a clown, picture and x and foot (rep_kevin_nemesis_2b)
export const CLOWN_PRINTS = [['clownprint', 380, 152], ['papers', 393, 147], ['clownprint', 400, 158], ['clownprint', 436, 160], ['papers', 448, 158], ['clownprint', 462, 153], ['papers', 476, 146]];
// the sign at the IT office's door (rep_chantal_bad_2b)
export const NO_CHOCOLATE = { x: 552, y: 110, text: ['KEINE\nSCHOKOLADE!', 'NO\nCHOCOLATE!'], col: '#b3261e' };
// the extension cable from the corridor to Müller's desk (rep_egon_simple_bad_2b)
export const LEAD = { x: 500, y: 145, w: 196 };
// Egon's cable under red tape in the doorway, in front of the toner's trail
// (rep_egon_filler_bad_2)
export const DOOR_TAPE = { x: 534, y: 142, w: 46 };
// the boss's camera at the IT office's door (sq_loose_cable_2b)
export const DOOR_CAMERA = { x: 541, y: 63 };
// Müller's bin, tipped out outside the door (rep_egon_simple_bad_2a)
export const TIPPED = { snippets: { x: 496, y: 150, w: 22, n: 18 }, pics: [['papers', 498, 146], ['banana', 508, 149]] };
