import { DAY } from '../week/calendar.js';

// The weather outside, a day at a time. Drawn, and read by nothing of the
// simulation, so it is the same under any sky. The one reader is a going of
// the game's own (sim/goings.js, Egon's lunch on the roof stays indoors in the
// rain), with its own dice and outside the recorded days.
//
// The game names the weather in a handful of places, always by id: a morning
// mood (the drizzle on the way in, "es regnet nicht"), the fire alarm's car
// park in the rain, the drizzle at lunch, the sun on the roof. Those win:
// WEATHER_MOODS here, `weather` in a staging row (src/staging). Every other
// day reads its own off the day and the run, without a die.
//
// SNOW is the winter's (sim/snow.js): in December, January and February some
// of the grey and the rainy days have it instead. Only the game says which
// month it is (src/embed.js), so the recorded pages and the benches that name
// none never see any.
export const WEATHER_KINDS = ['clear', 'cloudy', 'rain'];
/** Every sky there is: the days' own three, and the winter's. */
export const SKIES = [...WEATHER_KINDS, 'snow'];
/** Of twenty days without a word from the game: clear, cloudy, rain. */
export const WEATHER_SHARE = { clear: 10, cloudy: 6, rain: 4 };
/** The morning screen's moods that name the weather (data_moods.js). `dry`
 *  only says it is not raining: a grey sky still is not rain. The bench reads
 *  the texts, so a new mood that speaks of the sky has to be entered here. */
export const WEATHER_MOODS = {
  mood_aggro_1: 'rain', mood_lazy_7: 'rain', mood_normal_46: 'rain', mood_normal_56: 'rain',
  mood_normal_4: 'cloudy', mood_normal_21: 'cloudy',
  mood_normal_3: 'dry', mood_lazy_6: 'clear'
};

// `run` is whatever the game hands over to tell one week from another, so
// that Monday is not always grey; `mood` the id of the day's morning screen;
// `fixed` keeps the sky clear on the seeded pages of the identity check.
// `month` 1 to 12, or null where nobody named one (sim/storm.js);
// `winter`: it is a month it can snow in; `warm`: somebody's text has it so
// warm that no snow lies any more today
export const WEATHER = { now: 'clear', run: 0, mood: null, fixed: false, winter: false, warm: false, month: null };
/** How much darker the house is by day and at dusk under cloud and in rain:
 *  the lamps show. Night is night under any sky. */
export const WEATHER_DIM = { clear: 0, cloudy: 0.07, rain: 0.15, snow: 0.04 };

// slotOf's hash, then mixed: the plain one hands neighbouring days and runs
// related numbers, and forty runs held only eighteen different weeks
export function weatherHash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return h >>> 0;
}
export function weatherOfDay(day = DAY, week = WEATHER.run) {
  const n = weatherHash(`weather:${week}:${day}`) % 20;
  return n < WEATHER_SHARE.clear ? 'clear' : n < WEATHER_SHARE.clear + WEATHER_SHARE.cloudy ? 'cloudy' : 'rain';
}
/** Whether it can snow in a month (1 to 12); none is no winter. */
export const isWinter = month => month === 12 || month === 1 || month === 2;
/** Of a hundred winter days that would be cloudy or rainy, so many have snow
 *  instead; after a day of it more, for it likes to stay. */
export const SNOW_SHARE = { cloudy: 40, rain: 50, again: 75 };
/** Whether a day's own weather is snow. Read forward from the Friday before,
 *  so that a Monday can have some lying: the days before today are what the
 *  week would have had without a word from the game, for the stage is not told
 *  what those mornings said. */
export function snowsOn(day = DAY, week = WEATHER.run) {
  if (!WEATHER.winter) return false;
  let yes = false;
  for (let d = -3; d <= day; d++) {
    const own = weatherOfDay(d, week);
    yes = own !== 'clear' && weatherHash(`snow:${week}:${d}`) % 100 < (yes ? SNOW_SHARE.again : SNOW_SHARE[own]);
  }
  return yes;
}
/** A new day's sky: the morning mood's word if it has one, else the day's
 *  own. "Es regnet nicht" (`dry`) has nothing falling at all. */
export function beginWeather(day = DAY) {
  WEATHER.warm = false;
  if (WEATHER.fixed) { WEATHER.now = 'clear'; return; }
  const said = WEATHER_MOODS[WEATHER.mood], own = snowsOn(day) ? 'snow' : weatherOfDay(day);
  WEATHER.now = said === 'dry' ? (own === 'rain' || own === 'snow' ? 'cloudy' : own) : said || own;
}
/** The one mail that names it: 28 degrees out there. */
export const WEATHER_MAILS = { mail_temperature_1: 'warm' };
/** A scene says what it is like outside (its staging row's `weather`): so it is from now on. */
export function weatherSays(kind) {
  if (WEATHER.fixed || !kind) return;
  if (kind === 'dry') { if (WEATHER.now === 'rain' || WEATHER.now === 'snow') WEATHER.now = 'cloudy'; return; }
  // midsummer, in the text: whatever the month, no snow falls and none lies
  if (kind === 'warm') { WEATHER.warm = true; if (WEATHER.now === 'snow') WEATHER.now = 'clear'; return; }
  if (SKIES.includes(kind)) WEATHER.now = kind;
}
