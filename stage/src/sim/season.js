import { GALA } from './gala.js';
import { SCENE } from './scene.js';
import { WEATHER } from './weather.js';

// Which time of the year it is out there: what the trees behind the car park
// wear (art/trees.js), what lies on the asphalt (sim/leaves.js) and whether
// the fans stand in the offices (sim/fans.js).
//
// THE MORNING'S WORD GOES FIRST, as with the snow and the storm: "Mitte
// November" is November in every month of the year. Then what a scene says,
// for as long as it stands, and then the month the game begins its day with
// (src/embed.js). Without a month - the recorded pages, a bench that names
// none - there is no season at all: no tree, no leaf, no fan.

/** The morning screen that names its month (data_moods.js), and the scenes
 *  that do ("Es ist Dezember", "Es ist Hochsommer", "Es ist Juli"). season.test.mjs reads
 *  the texts, so a new one has to be entered here. */
export const MOOD_MONTH = { mood_normal_46: 11 };
export const SCENE_MONTH = { sq_window_1: 12, lunch_mettigel: 7, cof_advent_july: 7 };

/** The month of this day, or null. */
export const monthOfDay = () => (WEATHER.month ? MOOD_MONTH[WEATHER.mood] ?? WEATHER.month : null);
/** The month of this moment: a scene's, while it stands. */
export const monthNow = () => (WEATHER.month ? SCENE_MONTH[SCENE.id] ?? monthOfDay() : null);

/** What the trees wear in each month, January first. */
export const YEAR = ['bare', 'bare', 'buds', 'blossom', 'fresh', 'green', 'green', 'green', 'turning', 'gold', 'last', 'bare'];
export const LOOKS = [...new Set(YEAR)];
const LEAFY = m => m >= 5 && m <= 9;
/** What they wear now. With 28 degrees in somebody's text, and on the evening
 *  of the summer party, no tree is bare. */
export function treeLook() {
  const m = monthNow();
  if (!m) return null;
  return YEAR[(SCENE_MONTH[SCENE.id] || LEAFY(m) || !(WEATHER.warm || GALA.on) ? m : 7) - 1];
}
/** For the key of the painted house (render/live.js). */
export const seasonKey = () => { const look = treeLook(); return look ? `${look}${monthNow()}` : ''; };
