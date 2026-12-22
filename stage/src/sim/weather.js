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
export const WEATHER_KINDS = ['clear', 'cloudy', 'rain'];
/** Of twenty days without a word from the game: clear, cloudy, rain. */
export const WEATHER_SHARE = { clear: 10, cloudy: 6, rain: 4 };
/** The morning screen's moods that name the weather (data_moods.js). `dry`
 *  only says it is not raining: a grey sky still is not rain. */
export const WEATHER_MOODS = { mood_aggro_1: 'rain', mood_normal_46: 'rain', mood_normal_3: 'dry', mood_lazy_6: 'clear' };

// `run` is whatever the game hands over to tell one week from another, so
// that Monday is not always grey; `mood` the id of the day's morning screen;
// `fixed` keeps the sky clear on the seeded pages of the identity check.
export const WEATHER = { now: 'clear', run: 0, mood: null, fixed: false };
/** How much darker the house is by day and at dusk under cloud and in rain:
 *  the lamps show. Night is night under any sky. */
export const WEATHER_DIM = { clear: 0, cloudy: 0.07, rain: 0.15 };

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
/** A new day's sky: the morning mood's word if it has one, else the day's own. */
export function beginWeather(day = DAY) {
  if (WEATHER.fixed) { WEATHER.now = 'clear'; return; }
  const said = WEATHER_MOODS[WEATHER.mood], own = weatherOfDay(day);
  WEATHER.now = said === 'dry' ? (own === 'rain' ? 'cloudy' : own) : said || own;
}
/** A scene says what it is like outside (its staging row's `weather`): so it is from now on. */
export function weatherSays(kind) {
  if (WEATHER.fixed || !kind) return;
  if (kind === 'dry') { if (WEATHER.now === 'rain') WEATHER.now = 'cloudy'; return; }
  if (WEATHER_KINDS.includes(kind)) WEATHER.now = kind;
}
