// What the calls leave behind (src/traces/marks.js), one line per story flag.
// Nearly every call ends somewhere the stage does not show, a caller's desk
// or another building; what is left is what happens to Müller himself.
export const MARKS_CALLS = {
  // Gabi's toner cloud from its follow-up on: Müller grey as a chimney sweep
  // for the rest of the day, whatever he answers her
  call_sekretary_rage: { who: 'mueller', wears: 'soot', after: true },
  // 'Er wickelt Router und Kopfhörer ein': Herr Aluhut's router in foil
  // until his follow-up, which unwraps it in two answers and leaves it to
  // path_folie_bleibt in the other two
  path_aluhut_folie: { thing: 'foilRouter', at: 'eastSeat1' },
  // three routers of purchasing in foil until sq_alufolie_einkauf: it stays
  // where Müller lays a cable past it, and comes off in the other three
  path_folie_bleibt: { thing: 'threeFoils', at: 'eastSeat2', fate: { sq_alufolie_einkauf: { 0: 'stays', 1: 'gone', 2: 'gone', 3: 'gone' } } },
  // 'Sie hat Kaffee in die Steckdosenleiste gekippt. Stromausfall in der
  // Buchhaltung.' The strip lies scorched under Frau Meyer's desk until
  // Egon hears of it and comes with his toolbox (call_meyer_2). The dark is
  // the scene's, never a lasting state
  meyer_blackout: { thing: 'meyerStrip', at: 'openSeat3' },
};
