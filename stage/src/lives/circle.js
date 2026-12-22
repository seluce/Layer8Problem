import { MEETING_SEATS } from '../sim/places.js';

// Chantal's circle of appreciation, Thursdays in the lunch break ('Aus
// organisatorischen Gründen fand der Kreis in der Mittagspause statt',
// the intranet's blog): at the meeting table on the first floor, on the three
// chairs the new man in controlling has left free. Chantal says what she
// values about each (lives/chantal.js), Lena (lives/lena.js) and Torben
// (lives/torben.js, until Chantal has fled from his soul animal,
// call_chantal_hostage_1) sit with her, and Bernd from sales, standing, is
// moved to tears, which it was the air conditioning's fault, he says later
// (lives/guests.js). They find each other by the cues below, and nobody waits
// for the others for long: whoever does not come, the rest go on without.
// It begins before anybody's lunch and runs into it: they eat afterwards.

/** Each one's chair, [x, y, dir] (sim/places.js MEETING_SEATS; the first is
 *  the new man's, sim/guests.js), and where Bernd stands, off the table. */
export const CIRCLE_AT = { chantal: MEETING_SEATS[1], lena: MEETING_SEATS[2], torben: MEETING_SEATS[3] };
export const BERND_AT = ['go', 'meetingTable', 56, 6];
/** To their chair and down on it, the hands in the lap. */
export const toCircle = who => { const [x, y, dir] = CIRCLE_AT[who]; return [['go', 'meetingTable'], ['at', x, y], ['sit', dir], ['hands', 'idle', null]]; };
export const CIRCLE_CUES = ['circle', 'circleLena', 'circleBernd', 'praiseLena', 'praiseBernd', 'circleOver'];
