// What an answer leaves for the rest of its day (src/traces/marks.js), keyed
// by a name of its own, every event read in full (German tree, 16.12.2026).
// No story flag records these, and the game does not tell the stage on which
// day an event was played: a line here stands from the answer until the
// evening, and the next morning has forgotten it, unless it has `days`, the
// number of mornings after, for what the text has standing there for weeks.
//
// `by` lists the answers: [event, the option's index or a call's or
// meeting's result, or '*' for every answer]. Then one of
//   thing, at, dx   a thing at a place, as in the flag lines, and `also` a
//                   second one in the same way
//   who, wears      something about a person, as in the flag lines
//   who, does       something a person does about it (sim/noticing.js)
// and, for the things alone, `days`, and `closed` for one its own scene plays:
// it stands there once that has closed. `from: 1` is for what the text has
// come only the next morning: it does not stand on the day of the answer.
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
  // the parking permit given to Kevin: 'Anderntags steht sein Kleinwagen auf
  // Stellplatz 2, frisch gewaschen' - from the next morning, and on until revoked
  kevinCar: { by: [['call_diskret_3', 2]], thing: 'kevinCar', at: 'parkingTwo', from: 1, days: 4 },
  // the marten trap: 'Falle in die Lüftung, Zwieback rein, Gitter zu. Der
  // geht heute Abend rein' - the cage behind the grille until the evening
  ventTrap: { by: [['srv_marder_4', 0]], closed: true, thing: 'ventTrap', at: 'rackFront', dx: 14 },
  // the power nap in the server room: 'mit Tastatur-Abdruck im Gesicht'
  keyprint: { by: [['lunch_sleep', 0]], who: 'mueller', wears: 'keyprint' },
  // back from the döner shop: 'die Kollegen rümpfen die Nase'
  garlic: { by: [['lunch_vegan', 0], ['lunch_doener', 1], ['lunch_microwave_war', 0]], who: 'mueller', does: 'garlic' },
  // ---------- the house in another state, or something standing about ----------
  // 'Ersatz kommt in 6-8 Wochen aus Übersee': the empty place, all week
  printerGone: { by: [['sq_printer_2a', 0]], thing: 'noPrinter', at: 'printer', days: 4 },
  // page after page of noughts and ones: 'Du stehst knöcheltief im Müll'
  blackPaper: { by: [['sq_printer_2b', 1]], closed: true, thing: 'blackPaper', at: 'printer' },
  // the PrintHub in the place of the one he smashed, paid for or 'DEFEKT'
  hubPaid: { by: [['sq_printer_2c', 0]], thing: 'printHub', at: 'printer', days: 4 },
  hubBroken: { by: [['sq_printer_2c', 1]], thing: 'printHubOff', at: 'printer', days: 4 },
  // the boss's massage chair, tried or not, stays where it was unpacked
  massage: { by: [['sq_boss_chair', '*']], closed: true, thing: 'massageChair', at: 'ceoCarpet', dx: -40, days: 4 },
  // 'Sie nehmen drei Racks mit. Die Geräte kommen nach acht Monaten zurück'
  racksSeized: { by: [['boss_crypto_police_1', 1]], thing: 'racksSeized', at: 'racks', rack: 1, days: 4 },
  // twenty-two cartons pushed into the server room
  cartons: { by: [['boss_delivery_block', 1]], closed: true, thing: 'cartonRow', at: 'rackFront', days: 4, also: { thing: 'cartonsBehind', at: 'cooling' } },
  // 'Der Karton steht drei Wochen später immer noch da, halb ausgepackt'
  xmasBox: { by: [['cof_advent_july', 0], ['cof_advent_july', 2]], closed: true, thing: 'xmasBox', at: 'micro', dx: 5, days: 4 },
  // hung from an office chair: 'Die Kette hängt schief'
  xmasLights: { by: [['cof_advent_july', 1]], closed: true, thing: 'xmasLights', at: 'kwin', dx: -30, days: 4 },
  // Müller and his döner, pink, all over the house, or what he tore down of it
  posters: { by: [['rep_chantal_nemesis_1', 1], ['rep_chantal_nemesis_1', 2]], closed: true, thing: 'donerPosters', at: 'hallMid', also: { thing: 'donerPoster', at: 'receptionDesk' } },
  postersTorn: { by: [['rep_chantal_nemesis_1', 0]], closed: true, thing: 'donerRags', at: 'hallMid', also: { thing: 'donerPoster', at: 'receptionDesk' } },
  // five pallets of long-life milk the fridge ordered, until somebody knows where to
  milk: { by: [['call_fridge_2a', 1]], closed: true, thing: 'milkPallets', at: 'waiting', dx: -38 },
  // 'diese Woche testweise entkoffeiniert', whatever he does about it
  clearHead: { by: [['cof_deka_1', '*']], closed: true, thing: 'clearHead', at: 'coffee', dx: -26, days: 4 },
  // Kevin's racks: every colour for an evening, or all blue
  racksParty: { by: [['sq_kevin_origin_2', 'res_party']], thing: 'rackParty', at: 'racks', rack: 3 },
  racksBlue: { by: [['sq_kevin_origin_2', 'res_blue']], thing: 'rackBlue', at: 'racks', rack: 3, days: 4 },
  // the crack in the aquarium: 'Panzertape hält alles', or the carpet is ruined
  tankTaped: { by: [['boss_flood', 2]], thing: 'tankTaped', at: 'ceoAquarium', days: 4 },
  soakedRug: { by: [['boss_flood', 0]], thing: 'soakedRug', at: 'ceoAquarium', days: 4 },
  // 'Wartungsarbeiten. Dauer: Unbekannt.' The radiator is gone for the day
  noRadiator: { by: [['rep_egon_nemesis_1', '*']], thing: 'noRadiator', at: 'iwin', dx: -26 },
  // three years of waste paper, with a way shovelled through it
  wasteBags: { by: [['rep_egon_nemesis_2b', 2]], closed: true, thing: 'wasteBags', at: 'queue' },
  // 'Du sitzt jetzt in einem stinkenden Iglu'
  matFort: { by: [['sq_package_open_2a', 1]], closed: true, thing: 'matFort', at: 'muellerSeat' },
  // the sit-stand desk, down at knee height: 'der Tisch ist Schrott'
  kneeDesk: { by: [['sq_desk_rise_2c', 0]], thing: 'kneeDesk', at: 'eastSeat2', days: 4 },
  // Gabi with Müller's headphones on: 'hört ab jetzt nichts mehr davon'
  gabiPhones: { by: [['srv_usv_beep_2c', 0]], who: 'gabi', wears: 'headphones' },
};
// The gala's messes: what an answer leaves until the lights go. All of them
// stand, however many, where a room else has its share (traces/marks.js)
export const MARK_GALA = {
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
Object.assign(MARK_DAYS, MARK_GALA);
