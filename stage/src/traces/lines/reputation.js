// What the reputation chains leave behind (src/traces/marks.js), one line per
// story flag, every follow-up and its answers read (German tree,
// 14.12.2026). The forms are the coffee and server pools'.
export const MARKS_REPUTATION = {
  // ---- the IT floor and its corridor ----
  // Egon's wet-floor sign before Müller's office from its follow-up on, and
  // it stays: hidden, it is back five minutes later; overpainted, it stands
  path_egon_fail: { thing: 'slipSign', at: 'itdoor', after: true, keeps: true },
  // Kevin's three monitors from the morning his cable went missing, for the
  // day: in every answer the monitors stay, only the cable is in question
  path_kevin_war: { thing: 'kevinMonitors', at: 'kevinSeat', after: true },
  // the petition on the noticeboard from its scene on, torn down in one answer
  path_kevin_trap: { thing: 'petitionNote', at: 'board', after: 'scene', fate: { rep_kevin_nemesis_2c: { 0: 'evening', 1: 'gone' } } },
  // the pink glitter on Müller's workplace from its follow-up on; it never
  // goes away entirely (the keyboard is thrown out in one answer, the
  // glitter in his eyebrows weeks later)
  path_chantal_glitter: { thing: 'glitterDesk', at: 'muellerSeat', after: true, keeps: true },
  // the boss's cat poster from its scene on (torn down in one answer)
  path_ceo_poster: { thing: 'catPoster', at: 'muellerSeat', after: 'scene', fate: { rep_ceo_simple_bad_2a: { 0: 'gone', 1: 'stays', 2: 'stays' } } },

  // ---- the other floors ----
  // three treadmills in the server room from the test run on, for the day
  // (stopped in one answer, standing in all)
  path_ceo_treadmill: { thing: 'treadmills', at: 'cooling', after: true },
  // the server logs printed for Frau Elster, until she has read them
  path_elster_spam: { thing: 'logStacks', at: 'elsterSeat' },

  // ---- on people ----
  // the boss in sunglasses indoors: after the video of 2018, and after the
  // matrix screensaver (pushed up in one answer, still on his head)
  path_ceo_shame: { who: 'wichtig', wears: 'shades', after: true },
  path_ceo_cyber: { who: 'wichtig', wears: 'shades', after: true },
  // Markus in sunglasses indoors after the ten-million deal
  path_markus_success: { who: 'markus', wears: 'shades', after: true },
};
