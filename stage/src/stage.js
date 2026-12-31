import { hooks } from './core/hooks.js';
import { CH, W, env, inbox, vals } from './sim/state.js';
import { WEATHER, WEATHER_MAILS, beginWeather, weatherSays } from './sim/weather.js';
import { emote } from './sim/life.js';
import { markAnswer, markClose, markNewDay, markOpen } from './traces/marks.js';
import { standing } from './sim/loop.js';
import { resetHouse, stepHouse } from './sim/offstage.js';
import { stepMarks } from './sim/marked.js';
import { REP_NAMES, STANDING, reactToAnswer, reactToOpen, resetReactions, stepReactions } from './sim/reactions.js';
import { ownPlace, stagingFor } from './staging/index.js';
import { GALA, GALA_END, enterGala, stepGala } from './sim/gala.js';
import { resetGuests, stepGuests } from './sim/guests.js';
import { resetMoments, stepMoments } from './sim/moments.js';
import { closeScene, dropMoods, openScene, showOut, stepScene } from './sim/scene.js';
import { mailSource } from './sim/senders.js';
import { beginDay } from './sim/day.js';
import { setGiven } from './week/calendar.js';
import { setTheme } from './week/theme.js';
import { DRUNK } from './core/drunk.js';

// The stage's public face. The game talks to this module and to nothing else.
//
// Time belongs to the game, and the stage follows it:
//   idle      while the game clock stands (an event, a mail or an emergency is
//             open). People finish what they were doing and the small loops
//             run, but no scheduled scene starts and no rare moment rolls.
//   catch-up  after an answer, advance(minutes) plays those minutes in two to
//             four seconds, with everything that falls into them.
// The demo pages run the other clock, 'auto': a minute of the day per second.
//
// Everything handed over is an id: story flags, event, mail and sender ids.
// Nothing language-dependent is ever compared.

export const STAGE_END = 1150;      // 19:10: the stage plays the evening after the game's day
export const CATCH_UP_MIN_S = 2, CATCH_UP_MAX_S = 4;

/** Start a day from the game's own state: `dayIndex` 1-5 (Monday = 1), and
 *  `storyFlags` as the game keeps them, name -> the dayIndex it was set on
 *  (or `true` outside a week). `mood` is the id of the day's morning screen,
 *  which may name the weather; `run` anything that tells this week from the
 *  last (a number or a string), so that the weather of a weekday is not
 *  always the same. `seen` is every event id played before today (the
 *  game's `usedIDs`): a trace waiting for its follow-up ends once that has
 *  been played (src/traces/marks.js). `answers` is which way the week's
 *  scenes went, in their order: { id, k, ago }, `ago` the days since, 0 for
 *  today (week/calendar.js GIVEN). The clock waits at 7:30 until advance(). */
export function startDay({ dayIndex = 1, storyFlags = {}, mood = null, run: week = 0, seen = [], answers = [], theme = null } = {}) {
  Object.assign(WEATHER, { mood, run: week });
  hooks.house = stepHouse; hooks.guests = stepGuests; hooks.moments = stepMoments; hooks.react = stepReactions; hooks.scene = stepScene; hooks.gala = stepGala; hooks.marks = stepMarks;
  hooks.newDay = () => { resetHouse(); resetGuests(); resetMoments(); resetReactions(); beginWeather(); };
  beginDay({ day: dayIndex - 1, flags: storyFlags });
  setGiven(answers); setTheme(theme);
  markNewDay(seen, ownPlace);
  env.clock = 'game';
  env.target = env.time;
}

/** Play `minutes` of the day: the answer's cost, or 30 for 7:30 to 8:00. */
export function advance(minutes) {
  if (!(minutes > 0) || env.clock !== 'game') return;
  markClose(current.event?.id); closeScene(); current.event = null;
  env.target = Math.min(GALA.on ? GALA_END : STAGE_END, Math.max(env.time, env.target) + minutes);
  const span = env.target - env.time;
  env.ff = span / Math.min(CATCH_UP_MAX_S, Math.max(CATCH_UP_MIN_S, 1.6 + span / 40));
}

/** The game's day is over: the stage plays its evening on its own clock. */
export function endDay() { env.clock = 'auto'; }

/** True while the game's clock stands and the stage has caught up with it. */
export const idle = standing;

/** A mail arrives, is answered, runs out or is closed. The game's mechanic is
 *  untouched: the stage only shows who sent it. The minutes of the answer come
 *  through advance() once the window has gone. */
export function mail(step, mailId, senderId) {
  const src = mailSource(mailId, senderId);
  // the one that says how warm it is out there
  if (step === 'arrive') weatherSays(WEATHER_MAILS[mailId]);
  if (step === 'arrive') inbox.mail = { id: mailId, src, step: 'arrive' };
  else if (inbox.mail && inbox.mail.id === mailId) inbox.mail.step = step;
  if (step === 'close') inbox.mail = null;
  const c = src.cast && CH[src.cast];
  if (!c || !c.visible || c.off) return;
  if (step === 'answer') emote(c, 'idea', 1.6);
  else if (step === 'expire') emote(c, 'sweat', 2.4);
}

/** An event, a call or an emergency opens, is answered, or runs out (an
 *  emergency's `fail`), or closes without an answer. `info` carries what the
 *  game knows, by id only:
 *    pool      the pool the event came from, as the game names it
 *    char loc  the event's `char` and, at the gala, its `loc`
 *    index     the option chosen (its place in `opts`), or for a call or a
 *    result    meeting the name of the result it ended in
 *    m l a b   that option's numbers, as the data writes them
 *    rep loot  its `rep`, and true if it gave an item
 *    item      the id of the item it needed, took or gave (`req`, `rem`,
 *              `loot`), which Müller then holds up
 *  'open' cuts to the event's place with its cast (src/staging); 'answer'
 *  when the result appears puts the faces on; advance() when the player goes
 *  on sends everybody back. The faces age in real time, so the catch-up does
 *  not swallow them. */
export function event(step, eventId, info = {}) {
  if (step === 'open') {
    const st = stagingFor(info.pool, eventId, info);
    // the first event of the party takes the house down to it, at 17:00
    if (info.pool === 'party') enterGala();
    if (st.dark) GALA.dark = true;
    current.event = { id: eventId, pool: info.pool, react: st.react, showOut: st.showOut, inHand: st.inHand };
    // a trace that waits for this scene stands when it opens (src/traces/marks.js)
    markOpen(eventId, st.at);
    openScene({ ...st, id: eventId });
    reactToOpen(info);
  } else if (step === 'answer' || step === 'fail') {
    const ours = current.event?.id === eventId ? current.event : null;
    const own = ours?.react?.[info.result ?? info.index] || null;
    // an answer that sees somebody out of the house brings the guard on first
    const pair = step === 'answer' ? ours?.showOut?.[info.result ?? info.index] : null;
    if (pair) showOut(pair);
    dropMoods();
    // an item the played scene has in his hand by itself is not held up as well
    reactToAnswer({ ...info, item: ours?.inHand.includes(info.index) ? null : info.item, react: info.react || own || null });
    // what the answer leaves behind stands from now on (src/traces/marks.js)
    if (step === 'answer') markAnswer(eventId, info);
  } else if (step === 'close') { markClose(eventId); closeScene(); current.event = null; }
}
export const current = { event: null };

/** Where the player stands: laziness, aggro and the boss radar from 0 to 100
 *  and the open tickets, as the game keeps them. Müller nods off, turns red,
 *  the boss comes downstairs, the ticket board counts - all of it was there
 *  for the director page's sliders and never moved in the game. `found` says
 *  which of the two doors the player knows (the noticeboard, the intranet),
 *  `items` the ids in the backpack, of which the quest items stand at
 *  Müller's desk (art/trophies.js), `rep` how each colleague stands with him,
 *  by the names data_chars writes (sim/reactions.js STANDING), `hideTickets`
 *  that the player has the count switched off: the board then asks, too.
 *  `favours` says until which minute the boss is on the golf course (and by
 *  id who went `along`), his
 *  chair stands beside Müller's and Egon takes stock (sim/favours.js).
 *  `drunk` is how drunk Müller is, 0 to 1, and `shake` whether the picture
 *  may sway with it (render/drunk.js). */
const told = {};
export function values({ l, a, b, tickets, found, items, rep, hideTickets, drunk, shake, favours } = {}) {
  if (Number.isFinite(drunk)) DRUNK.v = Math.max(0, Math.min(1, drunk));
  if (shake !== undefined) DRUNK.shake = !!shake;
  for (const [k, v] of Object.entries({ l, a, b, tickets })) if (Number.isFinite(v)) told[k] = v;
  if (hideTickets !== undefined) W.hideTickets = !!hideTickets;
  keepValues();
  if (found) Object.assign(W.found, found);
  if (Array.isArray(items)) for (const id of Object.keys(W.items)) W.items[id] = items.includes(id);
  if (rep) for (const [name, v] of Object.entries(rep)) if (REP_NAMES[name] && Number.isFinite(v)) STANDING[REP_NAMES[name]] = v;
  if (favours) hooks.lasting?.(favours);
}

/** The numbers are the game's. The stage's own routines count along - Chantal
 *  hands in a ticket, a kicked printer is one - which is right on the
 *  director page, where nobody else does; in the game the board in the IT room
 *  would say something else than the bar above it. Called after every step
 *  (src/embed.js); without `values` there is nothing to keep. */
export function keepValues() { Object.assign(vals, told); }

/** GlobalCorp FM goes on air or off (the game's station, engine_radio.js): the
 *  radio on Müller's desk lights up and plays while it is on (render/live.js),
 *  and a spot that announces something in the house puts it there, by its id
 *  (heardOnAir, a hook only the game sets in src/embed.js).
 *  The station's spots are the game's to schedule. */
export function radio(onAir, spot = null) { W.radio = onAir ? 1 : 0; if (onAir && spot) hooks.onAir?.(spot); if (onAir && spot) hooks.heard?.(spot); }
