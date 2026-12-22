import { boxBuilt, gossipAtBox } from '../week/calendar.js';

// The accounts' birthday round at box K1 on the IT floor, Thursdays at two
// ('Donnerstag, 14 Uhr, Geburtstagsrunde Buchhaltung. Bitte Karton
// freihalten.', board_meetingpoint, signed by Gabi), for as long as the box
// stands as the meeting point (path_karton_kult, and no copier in it yet).
// Four take part, each in a deed of their own: Gabi keeps the box free and
// lights the candles (lives/gabi.js), Frau Sonntag brings her marble cake
// (cof_sonntag_2), Frau Elster cuts it with the ruler (lives/elster.js), and
// Holger eats two pieces (lives/guests.js). They find each other by the cues
// the cake leaves (LIFE.cues), which the box's drawing reads
// (render/traces/sq_kopierer_karton.js), and nobody waits for the others for
// long: whoever does not come, the rest go on without them.

export const K1_OPEN = { flag: 'path_karton_kult' };
/** The box is there as the meeting point, not yet a copier (week/calendar.js). */
export const k1Stands = () => gossipAtBox() && !boxBuilt();
// where each of them stands, round the box (BOX: x 360 to 386, its foot at
// 141): the gossip spot is left of it (SP.gossip, x 350), the stool right of
// it (x 389 to 397), and the place before it is open floor
export const K1_AT = { gabi: [406, 140], sonntag: [392, 147], elster: [378, 147], holger: [364, 147] };
// the guests' steps go to a place and step off it (sim/guests.js deedSteps)
export const k1Off = who => ['go', 'board', K1_AT[who][0] - 377, K1_AT[who][1] - 118];
// on the box, in the order they come: the cake, its candles, the cut, the
// three pieces taken; Frau Sonntag takes them all away with the plate
export const K1_CUES = ['k1Cake', 'k1Candles', 'k1Cut', 'k1Piece1', 'k1Piece2', 'k1Piece3'];
