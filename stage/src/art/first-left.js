// Where what the first floor keeps of a scene stands, read by the scene's
// staging and by the trace it leaves (art/leftovers.js), so that the picture
// does not jump when the scene closes. Plain numbers, as it-left.js.

// the flipchart in the meeting room, and what two meetings leave written on
// it till the evening: SYMPTOM over Müller's name in brackets
// (meet_review_1), RESPONSIBILITY underlined twice (meet_kultur_1). The
// English tree calls him Miller
export const FLIP = {
  x: 521, y: 119,
  symptom: { de: ['SYMPTOM', '(MÜLLER)'], en: ['SYMPTOM', '(MILLER)'], under: 1 },
  duty: { de: ['ZUSTÄN-', 'DIGKEIT'], en: ['RESPONSI-', 'BILITY'], under: 2 },
};
// the screen on its jointed arm at the meeting table (call_monitor_arm)
export const MEET_ARM = { x: 570, y: 127 };
// where the wasp circles in the meeting room, from the sting to the
// follow-up that finds it there hours later (sq_fresh_air): high up beside
// the screen, over the arm and the koi barrel's sign
export const WASP = { x: 600, y: 75 };
// the big copier in the IT floor's corridor that rattles through the floor
// until the technician (call_printer_noise): strokes at its right side, where
// Müller kicks it. The left side has the label printer and Egon's fan
export const RATTLE = { x: 431, y: 101 };
