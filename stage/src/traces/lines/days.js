// What an answer leaves for the rest of its day (src/traces/marks.js), keyed
// by a name of its own, every event read in full (German tree, 16.12.2026).
// No story flag records these, and the game does not tell the stage on which
// day an event was played: a line here stands from the answer until the
// evening, and the next morning has forgotten it.
//
// `by` lists the answers: [event, the option's index or a call's or
// meeting's result, or '*' for every answer]. Then one of
//   thing, at, dx   a thing at a place, as in the flag lines, and `also` a
//                   second one in the same way
//   who, wears      something about a person, as in the flag lines
//   who, does       something a person does about it (sim/noticing.js)
export const MARK_DAYS = {
  // the extinguisher: 'Du hustest den halben Nachmittag'; and Egon comes by
  // later, looks at the rack and says 'Sauber gemacht.'
  fireCough: { by: [['boss_fire', 1]], who: 'mueller', does: 'cough' },
  fireLook: { by: [['boss_fire', 1]], who: 'egon', does: 'lookAtRack' },
  // 'Retten Sie die Kois!': the boss goes down to see to them
  koiVisits: { by: [['boss_flood', 1]], who: 'wichtig', does: 'seeKoi' },
  // the mini digger stays in the courtyard by its trench whatever is said,
  // and Egon goes and stands by it now and then
  digger: { by: [['boss_excavator_1', '*']], thing: 'diggerSite', at: 'entrance', dx: 44 },
  diggerVisits: { by: [['boss_excavator_1', '*']], who: 'egon', does: 'standByDigger' },
  // plug pulled: 'KEIN KAFFEE MEHR HEUTE', and whoever comes for one goes again
  noCoffee: { by: [['boss_coffee_crisis', 1]], thing: 'noCoffee', at: 'coffee' },
  // window smashed: the cold air came in, and a few pigeons with it
  pigeons: { by: [['boss_heat', 0]], thing: 'pigeonsIn', at: 'racks', rack: 3 },
  // the swollen battery through the window: it went off outside
  burnt: { by: [['boss_ups_battery', 0]], thing: 'burnMark', at: 'entrance', dx: 66 },
  // a hot dog, the mould tin, the Mettigel: the afternoon on the toilet
  runs: { by: [['lunch_foodtruck', 2], ['lunch_tupper_gamble', 2], ['lunch_mettigel', 1]], who: 'mueller', does: 'runs' },
  // Sabine's zucchini cake stays in the kitchen, nearly whole
  zucchini: { by: [['lunch_boring_cake', '*']], thing: 'zucchiniCake', at: 'ktable' },
  // the meeting nobody comes to: the projector runs on, the twelve glasses
  // stand on; left to Gabi, she phones from there
  beamer: { by: [['meet_leer_1', 'res_serientermin'], ['meet_leer_1', 'res_gehen'], ['meet_leer_1', 'res_ueberlassen']], thing: 'idleBeamer', at: 'meetingScreen', also: { thing: 'idleGlasses', at: 'meetingTable' } },
  gabiRoom: { by: [['meet_leer_1', 'res_ueberlassen']], who: 'gabi', does: 'phoneInRoom' },
  // the handbook's pages as paper planes, down on the boss's parking space
  planes: { by: [['lunch_rooftop', 1]], thing: 'paperPlanes', at: 'parkingCeo' },
  // the power nap in the server room: 'mit Tastatur-Abdruck im Gesicht'
  keyprint: { by: [['lunch_sleep', 0]], who: 'mueller', wears: 'keyprint' },
  // back from the döner shop: 'die Kollegen rümpfen die Nase'
  garlic: { by: [['lunch_vegan', 0], ['lunch_doener', 1], ['lunch_microwave_war', 0]], who: 'mueller', does: 'garlic' },
  // ---------- the gala: what an answer leaves until the lights go ----------
  // Kevin at the tap, laughed at: 'Er lässt das Glas fallen und eine
  // klebrige, schaumige Sauerei ergießt sich über seine neuen Sneaker'
  galaBeer: { by: [['party_bar_3', 1]], thing: 'beerFoam', at: 'counter' },
  // the accountant's blue cocktail knocked out of his hand: 'die klebrige Pfütze'
  galaBlue: { by: [['party_bar_4', 2]], thing: 'bluePuddle', at: 'counter' },
  // 'Geht alles auf den Chef!': the five bottles of champagne, drunk
  galaBubbly: { by: [['party_bar_5', 0]], thing: 'bubbly', at: 'counter' },
  // Chantal's drink with the sparkler, left standing on the counter
  galaPink: { by: [['party_bar_7', 0]], thing: 'pinkGlass', at: 'counter' },
  // the chocolate fountain left to run until the carpet was ruined
  galaChoco: { by: [['party_buffet_4', 2]], thing: 'chocoFlood', at: 'galaBuffet' },
  // the ketchup by the buffet: slipped in, smeared or stepped round, it stays
  galaKetchup: { by: [['party_buffet_6', '*']], thing: 'ketchupSplat', at: 'galaBuffet' },
  // the blocked toilet flushed, and its flood under the washroom door
  galaFlood: { by: [['party_toilet_7', 0]], thing: 'wcFlood', at: 'galaToilet' },
};
