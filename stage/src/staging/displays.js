// What a machine's display says while its event stands there, and what it
// says after each answer: read by sim/acts.js, painted by render/live.js
// (the coffee machine) and render/house.js (the racks' lamps). Every line was
// taken from the event's own text, in both languages; a display the text does
// not mention keeps what the day has made of it.
//
//   coffee  { de, en, col, blink }  a text, running if it is longer than the
//           display; { like } one of the machine's own pictures (W.coffee)
//   screen  what stands on Müller's monitor (PROGRAMS, art/screens.js)
//   racks   'red' | 'green' | 'dead' | 'wild' for every lamp in the room
const RED = '#ff6b5a', GREEN = '#5dff8a', AMBER = '#f2c230';
const says = (col, de, en = de, o = {}) => ({ coffee: { de, en, col, ...o } });
const FINE = { coffee: { like: 'ok' } }, DARK = { coffee: { like: 'dead' } };

export const DISPLAYS = {
  cof_empty_1: { ...says(RED, 'ERROR: BEANS EMPTY', undefined, { blink: true }), after: { 1: FINE } },
  cof_revolte_1: { ...says(RED, 'FEED ME - ERROR: TASTE NOT FOUND'), after: { 0: FINE, 1: says(RED, 'FEED ME'), 2: FINE } },
  cof_revolte_2a: says(GREEN, 'MEISTER ERKANNT', 'MASTER RECOGNISED'),
  cof_revolte_2c: says(AMBER, 'DEBUG MODE ACTIVE'),
  cof_hack_1: { ...says(AMBER, 'INSERT SERVICE KEY'), after: { 0: says(GREEN, 'HACK SUCCESS') } },
  cof_hack_2a: says(GREEN, 'HELLO ADMIN'),
  cof_premium_hack_1: { ...says(AMBER, 'PREMIUM RÖSTUNG - NUR FÜR VORSTAND', 'PREMIUM ROAST - BOARD ONLY'), after: { 0: says(RED, 'ERROR 404'), 2: says(GREEN, 'WELCOME MASTER') } },
  cof_descaling_1: says(RED, 'SYSTEM VERKALKT', 'SYSTEM SCALED UP', { blink: true }),
  cof_disaster_1: { ...says(RED, 'ERROR 418'), after: { 0: FINE } },
  cof_disaster_2a: { ...says(RED, 'ERROR 418 666 KICK DETECTED USER BLACKLISTED'), after: { 0: DARK } },
  cof_disaster_2b: { ...says(AMBER, 'ERROR 200 OK BUT HEARTBEAT OVERFLOW', undefined, { blink: true }), after: { 0: FINE, 1: FINE } },
  cof_disaster_2c: says(AMBER, 'ERROR 503 PLOPP UNDEFINED'),
  cof_kevin_hack_2a: { coffee: { like: 'safe' } },
  cof_kevin_hack_2b: { coffee: { like: 'doom' }, after: { 0: DARK } },
  cof_kevin_hack_2c: { coffee: { like: 'bsod' } },
  cof_elster_audit_2a: says(RED, 'LIMIT ERREICHT', 'LIMIT REACHED'),
  cof_descale_absurd_1: { ...says(RED, 'ENTKALKUNG NOTWENDIG', 'DESCALING REQUIRED'), after: { 0: FINE, 2: FINE } },
  cof_sonntag_1: { ...says(RED, 'E-52'), after: { 1: FINE, 2: FINE } },
  cof_machine_broke_1: { after: { 1: DARK } },
  // Müller's monitor, where the text says what is on it
  boss_demo_fail: { screen: 'cards' },
  lunch_desk: { after: { 0: { screen: 'video' } } },
  sq_cake_2a: { screen: 'matrix' },
  sq_boss_snoop: { screen: 'news', after: { 1: { screen: 'code' }, 2: { screen: 'off' } } },
  sq_manual_read_1: { after: { 1: { screen: 'cards' }, 2: { screen: 'log' } } },
  sq_perfect_script_1: { screen: 'cursor' },
  sq_security_audit_1: { screen: 'redterm', after: { 0: { screen: 'off' } } },
  sq_security_audit_2b: { screen: 'redterm', after: { 1: { screen: 'bluescreen' } } },
  // red is the colour of failure
  srv_ceo_visit: { racks: 'red' },
  srv_falle_gruen: { racks: 'green', after: { 0: { racks: 'wild' } } }
};
