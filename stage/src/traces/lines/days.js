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
// and, for the things alone, `days`; `closed` is for one its own scene plays,
// a thing or what is worn: it stands there once that has closed. `from: 1` is for what the text has
// come only the next morning: it does not stand on the day of the answer.
// `wait` is for what it has come later that day, in minutes after the answer
// ('Zwei Stunden später steht auf dem Flur ein neuer Karton'); a day taken
// up from the save does not know the minute, and has it there at once.
// `untilScene` is for a state of a piece the player's actions use, the
// coffee machine taped over, apart or unplugged: the next scene in its room
// ends it, for that scene has the machine running (src/traces/marks.js).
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
  noCoffee: { by: [['boss_coffee_crisis', 1]], thing: 'noCoffee', at: 'coffee', untilScene: true },
  // 'Die Maschine stirbt mit einem traurigen Fiepen. Kein Kaffee heute.'
  hackUnplugged: { by: [['cof_kevin_hack_2b', 0]], closed: true, thing: 'noCoffee', at: 'coffee', untilScene: true },
  // window smashed: the cold air came in, and a few pigeons with it
  pigeons: { by: [['boss_heat', 0]], closed: true, thing: 'pigeonsIn', at: 'racks', rack: 3 },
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
  // back from the döner shop: 'die Kollegen rümpfen die Nase'; or the yoghurt
  // zipped into the jacket: 'Kollegen halten beim Vorbeigehen unauffällig die Luft an'
  garlic: { by: [['lunch_vegan', 0], ['lunch_doener', 1], ['lunch_microwave_war', 0], ['cof_elster_razzia_2c', 0]], who: 'mueller', does: 'garlic' },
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
  xmasBox: { by: [['cof_advent_july', 0], ['cof_advent_july', 2]], closed: true, thing: 'xmasBox', at: 'micro', dx: -6, days: 4 },
  // hung from an office chair: 'Die Kette hängt schief'
  xmasLights: { by: [['cof_advent_july', 1]], closed: true, thing: 'xmasLights', at: 'kwin', dx: -30, days: 4 },
  // Müller and his döner, pink, all over the house, or what he tore down of it
  posters: { by: [['rep_chantal_nemesis_1', 1], ['rep_chantal_nemesis_1', 2]], closed: true, thing: 'donerPosters', at: 'hallMid', also: { thing: 'donerPoster', at: 'receptionDesk' } },
  postersTorn: { by: [['rep_chantal_nemesis_1', 0]], closed: true, thing: 'donerRags', at: 'hallMid', also: { thing: 'donerPoster', at: 'receptionDesk' } },
  // five pallets of long-life milk the fridge ordered, until somebody knows where to
  milk: { by: [['call_fridge_2a', 1]], closed: true, thing: 'milkPallets', at: 'waiting', dx: -38 },
  // 'diese Woche testweise entkoffeiniert', whatever he does about it
  clearHead: { by: [['cof_deka_1', 1], ['cof_deka_1', 2]], closed: true, thing: 'clearHead', at: 'coffee', dx: -18, days: 4 },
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
  // ---------- the IT floor, by how often a player meets them (19.12.2026) ----------
  // the half sip: 'Der Rest-Zentimeter Kaffee steht dort noch drei Tage als Mahnmal'
  lastCup: { by: [['cof_falle_letzte_tasse', 1]], closed: true, thing: 'lastCup', at: 'coffee', days: 3 },
  // the oily beans filled in: 'Die Maschine steht, die Schlange wächst'
  bioJam: { by: [['cof_falle_bio', 2]], closed: true, thing: 'bioJam', at: 'coffee', untilScene: true },
  // 'Du klebst einen Zettel über das Display und machst dich schnell aus dem Staub'
  descaleSign: { by: [['cof_descaling_1', 0]], closed: true, thing: 'descaleSign', at: 'coffee', untilScene: true },
  // 'Die Kaffeemaschine ist zerlegt' - whatever Müller says, Egon is at it
  // until the next scene in the kitchen (its follow-ups find it running again)
  machineApart: { by: [['cof_egon_fix_1', '*']], closed: true, thing: 'machineApart', at: 'coffee', untilScene: true },
  // ignored: '*ZZZAPP*. Dunkelheit im ganzen Stockwerk' - the dark is the
  // scene's and its follow-up's (staging, `blackout`); the strip it burnt
  // stays for the day, as after the plug pulled (lines/coffee.js)
  blownFuse: { by: [['cof_machine_broke_1', 2]], closed: true, thing: 'scorchedStrip', at: 'coffee', dx: 64 },
  // left alone: 'Zur Probe. Bis Ende der Woche.' - nobody comes for it
  chromeStays: { by: [['cof_automat_1', 2]], closed: true, thing: 'chromeMachine', at: 'micro', dx: 30, days: 4 },
  // 'ACHTUNG: STARK' - photographed, shared, ignored, 'Aber es hängt da'
  strongSign: { by: [['cof_entkalken_2a', 1]], closed: true, thing: 'strongSign', at: 'coffee', days: 4 },
  // the machine in service mode, a paper on it: till the next scene there
  serviceSign: { by: [['cof_kaffeetrick_schlange', 3]], closed: true, thing: 'serviceSign', at: 'coffee', untilScene: true },
  // the cup sensor taped over: the trick is over, nobody knows why
  sensorTape: { by: [['cof_kaffeetrick_schlange', 0]], closed: true, thing: 'sensorTape', at: 'coffee', days: 4 },
  // the second tin, 'IT-Notfallkasse': it has its ups and downs
  emergencyTin: { by: [['cof_kaffeekasse_2a', 1]], closed: true, thing: 'emergencyTin', at: 'coffee', days: 4 },
  // the machine dead of its scale: 'DEFEKT - Techniker informiert', and no
  // technician is; till the next scene there
  kalkDead: { by: [['cof_entkalken_2b', 0]], closed: true, thing: 'kalkSign', at: 'coffee', untilScene: true },
  // the Mettigel left alone: 'die tickende biologische Zeitbombe'
  mettigel: { by: [['lunch_mettigel', 0]], closed: true, thing: 'mettigel', at: 'ktable' },
  // the throne stormed: 'Zuckerpäckchen regnen wie Konfetti durch das Büro'
  throneDown: { by: [['cof_sugar_2b', 0]], closed: true, thing: 'throneDown', at: 'bin' },
  // the consultant walked past: 'Später hängt in der Teeküche ein Aushang'
  transformNotice: { by: [['sq_berater_3', 1]], wait: 60, thing: 'transformNotice', at: 'micro', dx: 30, days: 4 },
  // 'Vor der Küche steht eine Palette. Dr. Wichtig hat ... die
  // Vorstandsmaschine bestellen lassen' - whatever Müller answers, it stays
  // where its scene put it till the evening; nobody carries it in (the
  // operator, 20.12.2026: the kitchen and the corridor have no room for it)
  boardMachine: { by: [['cof_ceo_maschine_2b', '*']], closed: true, thing: 'boardMachine', at: 'elev', dx: -23 },
  // ---------- the corridor ----------
  // 'Ihr schneidet das Kabel gemeinsam aus dem Boden. Der Teppich hat jetzt
  // einen hässlichen Riss.' (sq_loose_cable_2a)
  carpetTear: { by: [['sq_loose_cable_2a', 0]], closed: true, thing: 'carpetTear', at: 'hallMid', days: 4 },
  // 'Er montiert die Kamera. Sie zeigt jetzt direkt auf DEINE Bürotür.'
  // (sq_loose_cable_2b)
  corridorCam: { by: [['sq_loose_cable_2b', 1]], closed: true, thing: 'corridorCam', at: 'itdoor', days: 4 },
  // 'Ein Plastikteil bricht ab. Jetzt druckt er gar nicht mehr.'
  // (sq_service_cloud_2b)
  printerKicked: { by: [['sq_service_cloud_2b', 2]], closed: true, thing: 'printerKicked', at: 'printer' },
  // 'Du rennst rum und ziehst Stecker. Der Boden ist voller Clown-Bilder.'
  // (rep_kevin_nemesis_2b)
  clownPrints: { by: [['rep_kevin_nemesis_2b', 2]], closed: true, thing: 'clownPrints', at: 'hallMid' },
  // 'Du schreibst ein wütendes Schild an deine Tür.' (rep_chantal_bad_2b)
  noChocolate: { by: [['rep_chantal_bad_2b', 1]], closed: true, thing: 'noChocolate', at: 'itdoor', days: 4 },
  // 'Du ignorierst es und quetschst dich jeden Tag durch den Spalt.'
  // (rep_egon_filler_bad_2)
  doorTape: { by: [['rep_egon_filler_bad_2', 2]], closed: true, thing: 'doorTape', at: 'itdoor', days: 4 },
  // 'Du legst eine fliegende Leitung quer durch den Flur. Jetzt ist es eine
  // Stolperfalle.' (rep_egon_simple_bad_2b)
  flyingLead: { by: [['rep_egon_simple_bad_2b', 2]], closed: true, thing: 'flyingLead', at: 'kevinSeat' },
  // 'Eskalation. Jetzt liegt der Müll im Flur.' (rep_egon_simple_bad_2a)
  tippedBin: { by: [['rep_egon_simple_bad_2a', 0]], closed: true, thing: 'tippedBin', at: 'ficusStrip' },
  // 'Du hörst, wie draußen Türen eingetreten werden.' (sq_alarm_fail_2)
  kickedDoor: { by: [['sq_alarm_fail_2', 2]], closed: true, thing: 'kickedDoor', at: 'stairs' },
  // ---------- the IT office ----------
  // 'Schild aufstellen: IT, nicht Café!' - for the queue, for weeks
  notCafe: { by: [['cof_sticky_2a', 0]], closed: true, thing: 'notCafe', at: 'queue', days: 4 },
  // 'Dein Schreibtisch ist jetzt ein Süßwarenladen.'
  sweetShop: { by: [['cof_sticky_2a', 1]], closed: true, thing: 'sweetShop', at: 'muellerSeat' },
  // 'Am Ende druckt er es aus und hängt es über seinen Schreibtisch, wo es
  // hängen bleibt.' (srv_nach_rollback)
  rollbackPages: { by: [['srv_nach_rollback', 0]], closed: true, thing: 'rollbackPages', at: 'kevinSeat', days: 4 },
  // 'Du hältst ein Feuerzeug dran ... Ihr löscht es gemeinsam.'
  // (rep_egon_nemesis_2b)
  charredHeap: { by: [['rep_egon_nemesis_2b', 1]], closed: true, thing: 'charredHeap', at: 'queue' },
  // 'Egon kippt den Karton auf deinen Schreibtisch aus und geht.'
  // (rep_egon_nemesis_2c)
  egonJunk: { by: [['rep_egon_nemesis_2c', 2]], closed: true, thing: 'egonJunk', at: 'muellerSeat' },
  // 'Du schneidest das Kabel einfach durch. Tja. Totalschaden.'
  // (rep_ceo_nemesis_2a)
  cutCable: { by: [['rep_ceo_nemesis_2a', 0]], closed: true, thing: 'cutCable', at: 'queue' },
  // 'Dein Monitor wurde abgeholt.' - whatever Müller does about it, today
  // (rep_markus_nemesis_2a); its scene has it gone from the start
  noMonitor: { by: [['rep_markus_nemesis_2a', '*']], closed: true, thing: 'noMonitor', at: 'muellerSeat' },
  // 'Stattdessen steht da ein knarrender, zerschlissener Holzstuhl', unless
  // Müller takes one from the open-plan office (sq_furniture_1)
  woodChair: { by: [['sq_furniture_1', 0], ['sq_furniture_1', 1]], closed: true, thing: 'woodChair', at: 'muellerSeat' },
  poshChair: { by: [['sq_furniture_1', 2]], closed: true, thing: 'poshChair', at: 'muellerSeat' },
  // ---- the basement: the corridor, the server room's door, the workshop, the store ----
  // 'Du stellst ihn vor die Serverraum-Tür. Jetzt bleibt sie offen'
  doorStopper: { by: [['srv_extinguisher_2a', 0]], closed: true, thing: 'doorStopper', at: 'serverDoor' },
  // 'Jetzt hast du eine Waschbären-Kolonie vor der IT', and Egon feeds them
  raccoonColony: { by: [['srv_raccoon_2b', 0]], closed: true, thing: 'raccoonColony', at: 'fuseBox', dx: 60, days: 4 },
  // 'Raum versiegeln': taped off, the mess left inside till tomorrow
  sealedRoom: { by: [['srv_raccoon_2c', 2]], closed: true, thing: 'sealedRoom', at: 'serverDoor', dx: 20, also: { thing: 'sealedMess', at: 'racks', dx: 18 } },
  // 'Der Chef lässt die Tür aufbrechen'
  doorForced: { by: [['rep_egon_nemesis_2a', 0]], closed: true, thing: 'doorForced', at: 'serverDoor', dx: -18, days: 4 },
  // 'Klirr! Du kletterst durch die Scherben', and the elbow's 'Es splittert'
  doorPane: { by: [['boss_skynet_lock', 0], ['boss_skynet_lock', 1]], closed: true, thing: 'doorPane', at: 'serverDoor', dx: 6 },
  // 'Du trittst die Tür ein und reißt das Fenster auf'
  doorKicked: { by: [['lunch_server_fire', 0]], closed: true, thing: 'doorKicked', at: 'serverDoor', dx: 8, also: { thing: 'cellarOpen', at: 'cooling', dx: -40 } },
  // 'Die Feuerwehr hat die Tür aufgebrochen'
  archiveForced: { by: [['call_locked_in', 2]], closed: true, thing: 'archiveForced', at: 'archiveShelves', dx: -64, also: { thing: 'archivePane', at: 'archiveShelves', dx: -50 } },
  // 'Er stellt es sich in die Werkstatt, als Trophäe'
  switchTrophy: { by: [['call_egon_switch', 2]], closed: true, thing: 'switchTrophy', at: 'workbench', dx: 60, days: 4 },
  // 'Der Karton steht danach acht Monate im Lager'
  namedBox: { by: [['sq_bernd_schreibtisch', 3]], closed: true, thing: 'namedBox', at: 'archiveShelves', dx: -28, days: 4 },
  // 'Du hinterlässt dreckige Abdrücke', across the floor Egon has just mopped
  mudPrints: { by: [['rep_egon_simple_bad_1', 1]], closed: true, thing: 'mudPrints', at: 'fuseBox', dx: -20, also: { thing: 'wetSign', at: 'fuseBox', dx: -8 } },
  // ---------- the IT floor's rack, the boss's office, Müller's back ----------
  // the AI's central server under the hammer: 'Sachschaden: 10.000€'
  rackSmashed: { by: [['call_skynet', 2]], closed: true, thing: 'rackSmashed', at: 'rack' },
  // 'wir haben 500 Golfbälle in sein Büro geliefert'
  golfBalls: { by: [['sq_cable_hunt_2c', 0]], closed: true, thing: 'golfBalls', at: 'ceoCarpet' },
  // the extinguisher left on the boss's desk
  deskBottle: { by: [['sq_fire_drill_2a', 1]], closed: true, thing: 'deskBottle', at: 'ceoSeat' },
  // 'Du bewegst dich im 45-Grad-Winkel durch den Flur', 'du läufst heute wie
  // der Glöckner von Notre-Dame': bent, in short steps, for the day
  backBent: { by: [['sq_chair_2b', 0], ['sq_chair_2b', 1], ['sq_fragile_drive_1', 1]], closed: true, who: 'mueller', wears: 'bent' },
  // ---------- the basement's rest ----------
  // the book pulled from under the table's leg: 'Der Tisch kippt. Der Monitor
  // fällt ihm auf den Fuß'
  tableDown: { by: [['srv_manual_2b', 0]], closed: true, thing: 'tableDown', at: 'rackFront' },
  // the delivery in four labelled towers against the wall, waiting to be fetched
  deliveryTowers: { by: [['boss_delivery_block', 0]], closed: true, thing: 'deliveryTowers', at: 'fuseBox' },
  // Chantal popping bubble wrap in the server room half the afternoon
  poppedWrap: { by: [['call_chantal_breakdown_2a', 0]], thing: 'poppedWrap', at: 'rackFront' },
  // 'Das Löschgas flutet den Serverraum': the sign over the racks
  gasSign: { by: [['call_kevin_button_1', 'res_disaster']], thing: 'gasSign', at: 'serverDoor' },
  // the loaner stays in the store: 'In vier Monaten wird jemand fragen'
  loanerLaptop: { by: [['call_update_mittag', 2]], closed: true, thing: 'loanerLaptop', at: 'archiveLadder', days: 4 },
  // the Billy shelf, put up at night
  billyShelf: { by: [['sq_shelf_2c', 2]], closed: true, thing: 'billyShelf', at: 'archiveShelves', days: 4 },
  // 'Kevin joggt jetzt 8 Stunden am Tag': on the treadmills, on and off
  kevinJogs: { by: [['rep_ceo_story_2c', 1]], who: 'kevin', does: 'jog' },
  // ---------- the server room ----------
  // 'Du trittst die Kartons um. Kevin weint fast.'
  fortDown: { by: [['srv_sleep_2a', 1]], closed: true, thing: 'fortDown', at: 'racks', rack: 5, days: 2 },
  // 'Du reißt das Tape ab. Das Kabel bricht sofort wieder.'
  tornTape: { by: [['srv_cable_2a', 1]], closed: true, thing: 'tornTape', at: 'racks', dx: -60 },
  // 'Ein Wisch mit dem Ärmel. Der Staub ist weg (auf deinem Pulli).'
  dustyJumper: { by: [['srv_dust_disaster_2b', 1]], who: 'mueller', wears: 'dusty' },
  // 'Der Putzmann starrt schockiert auf die Beule.'
  polisherDent: { by: [['srv_loose_rack_2a', '*']], closed: true, thing: 'polisherDent', at: 'racks', rack: 5, days: 4 },
  // 'Hoffentlich platzt der nie.' / 'Du stellst eine Schüssel ... auf den
  // Boden und fliehst.' / 'Du brauchst 20 Becher, aber die Blase ist weg.'
  cocoon: { by: [['srv_leak_2a', 0]], closed: true, thing: 'cocoon', at: 'racks', dx: 100, days: 4 },
  bubbleBowl: { by: [['srv_leak_2a', 1]], closed: true, thing: 'bubbleBowl', at: 'racks', dx: 100, days: 2 },
  cupsAbout: { by: [['srv_leak_2a', 2]], closed: true, thing: 'cupsAbout', at: 'racks', rack: 5 },
  // 'Handgelötet, RGB-Beleuchtung' - 'Bauen Sie es ein.' / 'Es leuchtet in
  // Regenbogenfarben.'
  titanIn: { by: [['srv_consultant_fail_2b', '*']], closed: true, thing: 'titanIn', at: 'racks', rack: 5, days: 4 },
  // 'Dein Werk wird jetzt wie ein heiliger Schrein behandelt.' / 'Du klebst
  // ein Schild dran: Modern Art - Do not touch.'
  shrineTape: { by: [['srv_cable_spaghetti_2ab', 1]], closed: true, thing: 'shrineTape', at: 'racks', rack: 5, days: 4 },
  artSign: { by: [['srv_cable_spaghetti_2ab', 2]], closed: true, thing: 'artSign', at: 'racks', rack: 5, days: 4 },
  // 'Du nennst sie Cisco und lässt sie in Frieden.' / 'Egon stellt gnadenlos
  // Fallen auf.'
  ratCisco: { by: [['srv_rat_cable_2a', 0]], closed: true, thing: 'ratCisco', at: 'racks', rack: 5, days: 4 },
  ratTraps: { by: [['srv_rat_cable_2a', 1]], closed: true, thing: 'ratTraps', at: 'racks', rack: 5, days: 2 },
  // the visit is tomorrow: 'PRIVATE CLOUD - ZUTRITT NUR FÜR PREMIUM' and blue
  // LED light / 'Bedauerlicherweise ist die Cloud morgen in Wartung.'
  cloudShow: { by: [['srv_cloud_2a', 0]], closed: true, thing: 'cloudShow', at: 'racks', rack: 5, days: 1 },
  cloudShut: { by: [['srv_cloud_2a', 2]], closed: true, thing: 'cloudShut', at: 'racks', rack: 5, days: 1 },
  // 'Am nächsten Tag steht eine gebrauchte Autobatterie mit Starthilfekabeln
  // neben der USV.'
  carBattery: { by: [['srv_usv_beep_2a', 2]], from: 1, thing: 'carBattery', at: 'racks', rack: 5, days: 3 },
  // 'Das Panel hat jetzt ein Mahnmal.'
  portGrave: { by: [['srv_patch23_2c', 0]], closed: true, thing: 'portGrave', at: 'racks', rack: 5, days: 4 },
  // 'Provisorien haben hier bekanntlich die längste Lebenserwartung im Haus.'
  dripBucket: { by: [['srv_falle_tape', 0]], closed: true, thing: 'dripBucket', at: 'racks', rack: 5, days: 4 },
  // 'Das Gehäuse mit dem Drachen bleibt im Rack.' / '... und danach steht
  // dort ein Gerät, von dem das Netzwerk weiß.'
  kevinRackPc: { by: [['srv_kevin_eigenbau', 0], ['srv_kevin_eigenbau', 2]], closed: true, thing: 'kevinRackPc', at: 'racks', rack: 5, days: 4 },
  // 'Du hängst die Rekonstruktion neben den Racks auf, wo sie außer dir
  // niemand liest.'
  callMap: { by: [['srv_nach_anruf_2', 1]], closed: true, thing: 'callMap', at: 'racks', rack: 5, days: 4 },
  // 'Sie hängt drei Tage im Serverraum, bis jemand sie mitnimmt.'
  teamGuide: { by: [['srv_nach_rollback', 2]], closed: true, thing: 'teamGuide', at: 'racks', dx: -30, days: 3 },
  // 'du musst ihn alle 10 Minuten leeren' / 'Zwei Switches sterben den
  // Wassertod.' / 'Klitschnass, aber es hält dicht.' / 'Egon findet ihn zwei
  // Tage später'
  leakBucket: { by: [['boss_water_leak_1', 0]], closed: true, thing: 'leakBucket', at: 'racks', rack: 5 },
  deadSwitches: { by: [['boss_water_leak_1', 1]], closed: true, thing: 'deadSwitches', at: 'racks', rack: 5 },
  soakedShirt: { by: [['boss_water_leak_1', 2]], who: 'mueller', wears: 'soaked' },
  wetSwitch: { by: [['boss_water_leak_1', 3]], closed: true, thing: 'wetSwitch', at: 'racks', rack: 5, days: 2 },
  // 'Nur die Wasserspur bleibt und wird morgen früh jemandem auffallen' /
  // 'Du klebst eine Rinne aus Panzertape ... es hält vier Wochen länger als
  // geplant.'
  frostTrail: { by: [['boss_frost', 0]], closed: true, thing: 'frostTrail', at: 'racks', rack: 5, days: 1 },
  frostGutter: { by: [['boss_frost', 1]], closed: true, thing: 'frostGutter', at: 'racks', rack: 5, days: 4 },
  // ---------- the server room: the day's disasters ----------
  // 'Die Sprinkleranlage geht an. Du bist nass, der Serverraum ist nass' /
  // 'Das Feuer ist aus, die Hardware ist Schrott.' / 'Die Feuerwehr regelt das.'
  sprinkled: { by: [['srv_mining_2a', 1]], closed: true, thing: 'sprinklerPool', at: 'racks' },
  sprinkledShirt: { by: [['srv_mining_2a', 1]], who: 'mueller', wears: 'soaked' },
  burntRig: { by: [['srv_mining_2a', 0], ['srv_mining_2a', 2]], closed: true, thing: 'burntRig', at: 'racks', rack: 5 },
  // 'Technisch gesehen steht der Stromverteiler immer noch im Wasser. Aber du
  // hast Feierabend.'
  leakSign: { by: [['srv_leak_2b', 0]], closed: true, thing: 'leakSign', at: 'racks', rack: 6, also: { thing: 'leakPool', at: 'racks', dx: 98 } },
  // 'Du kippst den Kantinen-Reis in den Server. ... Der Switch stirbt trotzdem.'
  riceSwitch: { by: [['srv_leak_2c', 1]], closed: true, thing: 'riceSwitch', at: 'racks', rack: 5, also: { thing: 'rackDark', at: 'racks', rack: 6 } },
  // 'Server 3 kontrolliert herunterfahren' / 'Du organisierst jeden
  // Ventilator des Gebäudes und baust eine Windschneise.'
  rackShut: { by: [['srv_gabi_tipp_2b', 1]], closed: true, thing: 'rackDark', at: 'racks', rack: 5 },
  fanLane: { by: [['srv_gabi_tipp_2b', 2]], closed: true, thing: 'fanLane', at: 'racks', rack: 5 },
  // 'Die Server sind staubig, aber sicher.'
  tiktokPowder: { by: [['boss_tiktok', 1]], closed: true, thing: 'powder', at: 'racks' },
  // 'Es hält den Druck... gerade so. Zeitbombe entschärft (für heute).'
  tapedBattery: { by: [['boss_ups_battery', 1]], closed: true, thing: 'tapedBattery', at: 'racks', rack: 5 },
  // 'Egal, lass tropfen' - 'Ein Switch ist kurzgeschlossen.' / 'ziehst die
  // nasse Deckenplatte ... Server gerettet, Teppich nicht.'
  greenDrip: { by: [['call_egon', 0]], closed: true, thing: 'greenDrip', at: 'racks', rack: 5, also: { thing: 'neonPool', at: 'racks', rack: 6 } },
  tileOut: { by: [['call_egon', 1]], closed: true, thing: 'tileOut', at: 'racks', rack: 6, also: { thing: 'greenStain', at: 'canteenTable1', dx: 32 } },
  // 'Er zieht den Hauptstecker. Es wird warm, aber der Server ist tot.' /
  // 'Die Rohre platzen mit einem lauten Knall. Egon ist jetzt ein Eiszapfen.'
  climateDead: { by: [['call_climate_emergency', 0]], closed: true, thing: 'racksDarkTwo', at: 'racks', rack: 5 },
  burstPipe: { by: [['call_climate_emergency', 1]], closed: true, thing: 'burstPipe', at: 'racks', rack: 5, also: { thing: 'rimeWall', at: 'racks', rack: 5 } },
  egonPolar: { by: [['call_climate_emergency', 1]], who: 'egon', wears: 'polar' },
  // 'BLUE SCREEN OF DEATH. Alles stürzt ab! Der Serverraum brennt!'
  restoreSoot: { by: [['call_time_2', 1]], closed: true, thing: 'sootRack', at: 'racks', rack: 4 },
  // 'Die Server sterben den plötzlichen Hitzetod.' / 'fährst 40 Maschinen
  // panisch einzeln herunter ... nassgeschwitzt' / 'Es hält genau vier. Dann
  // gibt es einen lauten Knall, Funkenflug'
  coolantWet: { by: [['call_egon_cooling_trap_1', 0], ['call_egon_cooling_trap_1', 1], ['call_egon_cooling_trap_1', 2]], closed: true, thing: 'coolantPool', at: 'racks' },
  coolantDark: { by: [['call_egon_cooling_trap_1', 0]], closed: true, thing: 'racksDarkTwo', at: 'racks', rack: 5 },
  coolantDown: { by: [['call_egon_cooling_trap_1', 1]], closed: true, thing: 'racksDarkSix', at: 'racks', rack: 3 },
  coolantSweat: { by: [['call_egon_cooling_trap_1', 1]], who: 'mueller', wears: 'sweaty' },
  tapedValve: { by: [['call_egon_cooling_trap_1', 2]], closed: true, thing: 'tapedValve', at: 'cooling', also: { thing: 'valveScorch', at: 'racks', rack: 5 } },
  // the firefighters: 'aus dem oberen Rack schlagen Flammen' - burnt out
  fireOut: { by: [['boss_fire', 0]], closed: true, thing: 'sootRack', at: 'racks', rack: 5, days: 4 },
  // 'Server wird heruntergefahren. Verbindung getrennt.' / 'Der Rauchmelder im
  // Serverraum geht an.'
  pagerDark: { by: [['sq_pager', 'shutdown']], closed: true, thing: 'racksDarkFour', at: 'racks', rack: 3 },
  pagerFire: { by: [['sq_pager', 'ignore']], closed: true, thing: 'sootRack', at: 'racks', rack: 5 },
  // 'Kevin hat tatsächlich einen Switch zum Schmelzen gebracht.'
  meltedSwitch: { by: [['sq_phone_kevin_crypto', 'res_fire']], closed: true, thing: 'meltedSwitch', at: 'racks', rack: 5 },
  // the pipe taped: 'Das Provisorium wird hier die nächsten 10 Jahre bleiben'
  tapedPipe: { by: [['boss_water_leak', 2]], closed: true, thing: 'tapedPipe', at: 'sink', days: 4 },
  // Frau Elster's list stays on the fridge: Müller's name struck or not
  razziaList: { by: [['cof_elster_razzia_2b', 0], ['cof_elster_razzia_2b', 1]], closed: true, thing: 'razziaList', at: 'fridge', days: 4 },
  // the coffee on the shirt: 'Du bist nass, verbrannt und hast Mordgedanken'
  coffeeShirt: { by: [['cof_silence_2a', 1]], who: 'mueller', wears: 'coffeeStain' },
  // the printer's black pages, whatever stopped it, and its ink on his face
  rageSheets: { by: [['boss_printer_rage', '*']], closed: true, thing: 'rageSheets', at: 'printer' },
  printerInk: { by: [['boss_printer_rage', 2]], who: 'mueller', wears: 'ink' },
  // Markus's book under the monitor: 'Endlich Nackenschmerzen weg'
  monitorBook: { by: [['cof_markus_pitch_2c', 1]], closed: true, thing: 'monitorBook', at: 'muellerSeat', days: 4 },
  // FIT IM BETRIEB: Müller first at the basket, and behind him the rustle of
  // the others, all day; or the pineapple taken to his office for the week
  basketRaided: { by: [['sq_obstkorb_1', 0]], closed: true, thing: 'fruitBasket', at: 'ktable' },
  trophyPineapple: { by: [['sq_obstkorb_1', 1]], thing: 'trophyPineapple', at: 'muellerSeat', days: 4 },
  // Dr. Wichtig's invoices with his post-it, pushed onto Kevin's desk: 'Er wird
  // es nicht merken, bis es zu spät ist'
  kevinPile: { by: [['cof_ceo_trap_2a', 0]], closed: true, thing: 'kevinPile', at: 'kevinSeat' },
  // the box carried to the container: 'Zwei Stunden später steht auf dem Flur
  // ein neuer Karton. Darauf: NICHT WEGWERFEN'
  newBox: { by: [['sq_moving_box', 0]], wait: 120, thing: 'newBox', at: 'kdoor', dx: 9, days: 4 },
  // the laminated notice at the kitchen door, and the camera it announces
  milkNotice: { by: [['cof_milk_2c', '*']], closed: true, thing: 'milkNotice', at: 'kdoor', days: 4 },
  // the door kicked in: 'Das Schloss bricht. Die Tür ist offen, aber der Rahmen
  // ist hin'; the floor has no door leaf there, the post shows it
  splitPost: { by: [['srv_egon_stash_2c', 0]], thing: 'splitPost', at: 'itdoor' },
  // the corridor smelling of campfire: 'Einen Ventilator aufstellen'
  hallFan: { by: [['sq_smoke_2b', 1]], closed: true, thing: 'hallFan', at: 'board', dx: 10 },
  // the bin locked by Egon: 'Du kippst deinen Papiermüll trotzig vor die Tür'
  paperHeap: { by: [['srv_acid_2c', 0]], closed: true, thing: 'paperHeap', at: 'itDoorOut' },
  // the toy Lambo bought off Kevin, on the desk
  toyLambo: { by: [['srv_crypto_miner_2a', 2]], closed: true, thing: 'toyLambo', at: 'muellerSeat', days: 4 },
  // the boss's call about the printer in the corridor, whatever it is called:
  // nobody in any of the three answers sees to it
  sootPrinter: { by: [['call_boss_wording', '*']], thing: 'sootPrinter', at: 'printer' },
  // an hour on hold: the teeth in the edge of the desk, 'Als Mahnmal'
  biteMark: { by: [['call_waiting_hell', 0]], thing: 'biteMark', at: 'muellerSeat', days: 4 },
  // ---------- what the IT floor's people wear for the rest of the day (20.12.2026) ----------
  // Each scene puts it on where its text does, and the day keeps it from
  // when the scene has closed (`closed`).
  // the elbow through the glass: 'Dein Arm blutet und pocht wie wild'
  armWrap: { by: [['boss_skynet_lock', 1]], closed: true, who: 'mueller', wears: 'armWrap' },
  // Kevin's finger caught by the fan: 'Es blutet wie Sau. Du verarztest ihn'
  kevinFinger: { by: [['srv_cable_mess_2b', 1]], closed: true, who: 'kevin', wears: 'fingerWrap' },
  // the dirt of the raised floor: 'Einfach an der Hose abwischen'
  greasy: { by: [['srv_spilled_screws_2a', 0]], closed: true, who: 'mueller', wears: 'grease' },
  // the toner shaken: 'Du siehst aus wie ein Schornsteinfeger aus dem 19. Jahrhundert'
  tonerSoot: { by: [['sq_package_open_2b', 1]], closed: true, who: 'mueller', wears: 'soot' },
  // made unpaid fire officer: 'Du ziehst die Weste an. Du fühlst die Macht'
  fireVest: { by: [['sq_fire_drill_2a', 0]], closed: true, who: 'mueller', wears: 'vest' },
  // Chantal's makeover, 'Team Love', and her polo for the client meeting:
  // 'Du siehst schrecklich aus, aber sie ist glücklich'
  teamLove: { by: [['rep_chantal_nemesis_2c', 2]], closed: true, who: 'mueller', wears: 'pinkpolo' },
  innovator: { by: [['rep_chantal_filler_good_2', 0]], closed: true, who: 'mueller', wears: 'greenpolo' },
  // glued to the chair: 'Deine Hose reißt am Hintern auf'
  tornSeat: { by: [['rep_kevin_nemesis_2a', 0]], closed: true, who: 'mueller', wears: 'torn' },
  // the jacket with the yoghurt in it, handed on: 'Kevin strahlt und zieht sie
  // sofort an' - he comes for it in the scene with it on
  kevinJacket: { by: [['cof_elster_razzia_2c', 1]], closed: true, who: 'kevin', wears: 'yogJacket' },

  // ---------- the ground floor ----------
  // 'Du reißt dich los und rennst zurück zum Kaffee': nobody takes Gabi's
  // parcel tower down
  parcelTower: { by: [['cof_gabi_sad_2b', 1]], closed: true, thing: 'parcelTower', at: 'receptionDesk', dx: 38 },
  // 'Auf dem Parkplatz stehen Food Trucks.': whatever Müller does about
  // lunch, the truck stands till the evening
  foodTruck: { by: [['lunch_foodtruck', '*']], closed: true, thing: 'foodTruck', at: 'entrance', dx: 108 },
  // the LTE router's day after: 'Der steht immer noch im Hof, mit
  // Absperrband' (srv_nach_lte, a day or more later)
  diggerTaped: { by: [['boss_excavator_1', 2]], thing: 'diggerTaped', at: 'entrance', dx: 44, from: 1, days: 4 },
  // 'Eine schwarze Staubwolke explodiert im Raum': the toner come down on
  // the floor before the counter; 'Er schmiert nur noch mehr' where Müller
  // helped wipe
  tonerSmeared: { by: [['call_sekretary_2b', 0]], closed: true, thing: 'tonerSmeared', at: 'receptionDesk', dx: -12 },
  tonerDust: { by: [['call_sekretary_2b', 1], ['call_sekretary_2b', 2]], closed: true, thing: 'tonerDust', at: 'receptionDesk', dx: -12 },
  // 'Du hinterlässt schwarze Fußabdrücke im Flur'
  tonerPrints: { by: [['call_sekretary_2b', 2]], closed: true, thing: 'tonerPrints', at: 'receptionDesk', dx: -53 },
  // Gabi was in the cloud too: 'Nach einer Stunde sehen ihr beide aus wie
  // Bergarbeiter', and nothing washes it off in the other two
  gabiSoot: { by: [['call_sekretary_2b', '*']], who: 'gabi', wears: 'soot' },
  // 'Die Kiste steht drei Wochen im Foyer': Chantal has it set up within
  // the half hour
  surveyBox: { by: [['call_chantal_umfrage', 2]], thing: 'surveyBox', at: 'receptionDesk', dx: -56, wait: 30, days: 4 },
  // 'Sie hängt binnen zehn Minuten einen Zettel an die Empfangstheke'
  fakeNote: { by: [['call_falle_rueckruf', 3]], thing: 'fakeNote', at: 'receptionDesk', dx: 22, wait: 10, days: 4 },
  // 'Annehmen und ab jetzt vorne parken': place 2 from the next morning on
  muellerCarTwo: { by: [['call_diskret_3', 1]], thing: 'muellerCarTwo', at: 'parkingTwo', from: 1, days: 4 },
  // the gate stuck open: 'Du klebst einen Zettel an den Lautsprecher', or
  // 'Den Lautsprecher mit Tape abkleben' (sq_smile_gate_2b)
  gateNoted: { by: [['sq_smile_gate_2b', 0]], closed: true, thing: 'gateNoted', at: 'menuBoard', dx: -34 },
  gateTaped: { by: [['sq_smile_gate_2b', 1]], closed: true, thing: 'gateTaped', at: 'menuBoard', dx: -34 },
  // 'Die Tür ist jetzt kaputt UND offen' (sq_drafty_door_2a)
  patioBent: { by: [['sq_drafty_door_2a', 1]], thing: 'patioBent', at: 'patioDoor', days: 4 },
  // ---------- the first floor ----------
  // 'Auf dem Flipchart steht jetzt SYMPTOM, darunter dein Name in Klammern'
  flipSymptom: { by: [['meet_review_1', 'res_einlenken']], closed: true, thing: 'flipSymptom', at: 'meetingTable' },
  // 'Sie schreibt ZUSTÄNDIGKEIT ans Flipchart, doppelt unterstrichen'
  flipDuty: { by: [['meet_kultur_1', 'res_warum']], closed: true, thing: 'flipDuty', at: 'meetingTable' },
  // 'Bis dahin rattert der Kopierer weiter durch den Boden, und die
  // Buchhaltung arbeitet mit Gehörschutz. Frau Elster trägt ihren mit einer
  // Würde': the technician comes in three days
  elsterEars: { by: [['call_printer_noise', 0]], closed: true, who: 'elster', wears: 'headphones' },
  // and the copier with it, for the three days
  printerRattle: { by: [['call_printer_noise', 0]], thing: 'printerRattle', at: 'printer', days: 3 },
  // 'Chantal humpelt mit bandagiertem Knöchel', whatever Müller answers
  chantalLimps: { by: [['cof_spill_2b', 0], ['cof_spill_2b', 1]], who: 'chantal', wears: 'limp' },
  // 'Der Vertrieb präsentiert ab sofort leicht gebückt'
  armSunk: { by: [['call_monitor_arm', 2]], closed: true, thing: 'armSunk', at: 'meetingTable', days: 4 },
  // 'Sie sticht den Vertriebsleiter direkt in die Lippe': the follow-up
  // finds him 'wie ein Kugelfisch' hours later
  markusLip: { by: [['sq_fresh_air', 1]], closed: true, who: 'markus', wears: 'swollen' },
  // ---------- the third floor ----------
  // 'Du verlegst ein Netzwerkkabel quer durchs Büro und klebst es mit dem
  // Rest deines Tapes fest'
  floorCable: { by: [['sq_alufolie_einkauf', 0]], closed: true, thing: 'floorCable', at: 'eastSeat1', days: 4 },
  // 'die Geräte an eine Wandhalterung zu setzen, weg von den Schreibtischen'
  routersHung: { by: [['sq_alufolie_einkauf', 2]], closed: true, thing: 'routersHung', at: 'eastSeat2', days: 4 },
  // 'Der Zettel klebt ab morgen an ihrem Monitor'
  passwordNote: { by: [['call_lizenz_admin', 2]], thing: 'passwordNote', at: 'eastSeat1', from: 1, days: 4 },
  // 'Der Zettel hängt bis Freitag'
  rootNote: { by: [['sq_zettel_monitor', 3]], closed: true, thing: 'rootNote', at: 'openSeat1', days: 4 },
  // 'Er arbeitet zwei Stunden an einem hochkant stehenden, um 180 Grad
  // gedrehten Bildschirm, bevor jemand vorbeikommt und fragt'
  screenTurned: { by: [['call_bildschirm_gedreht', 3]], closed: true, thing: 'screenTurned', at: 'openSeat1', minutes: 120 },
  // the socket and a piece of wall in the namesake's hand: the cat calendar
  // over the hole for days, or the hole waiting for Egon till the evening
  catCalendar: { by: [['call_loose_contact_2a', 0]], closed: true, thing: 'catCalendar', at: 'openSeat2', days: 4 },
  wallHole: { by: [['call_loose_contact_2a', 1], ['call_loose_contact_2a', 2]], closed: true, thing: 'wallHole', at: 'openSeat2' },
  // 'Du verteilst die Geräte auf drei getrennte Kreise und beschriftest die
  // Leisten'
  heaterStrips: { by: [['sq_westfluegel_heizung', 3]], closed: true, thing: 'heaterStrips', at: 'openSeat2' },
  // 'Du läufst ins 3. OG und klebst das Kabel sicher und flach an die Wand'
  cableTaped: { by: [['sq_phone_egon_cable', 'res_tape']], closed: true, thing: 'cableTaped', at: 'renovation', days: 4 },
  // 'die Lavalampe steht verwaist im Flur wie ein Mahnmal'
  lavaAlone: { by: [['sq_lichterkette_2b', 2]], closed: true, thing: 'lavaAlone', at: 'mindCorner', days: 4 },
  // 'baut die Ecke neu auf, diesmal stromnetzunabhängig': within the hour
  cornerBattery: { by: [['sq_lichterkette_2a', 1]], thing: 'cornerBattery', at: 'mindCorner', wait: 45, days: 4 },
  // 'Der Drucker im dritten Stock hat den Rest des Tages zu tun'
  printRun: { by: [['call_plomp_tape', 1]], closed: true, thing: 'printRun', at: 'oldCopier' },
};
// The gala's messes: what an answer leaves until the lights go. All of them
// stand, however many, where a room else has its share (traces/marks.js),
// from the moment their own scene, which plays them, has closed
export const MARK_GALA = {
  // Kevin at the tap, laughed at: 'Er lässt das Glas fallen und eine
  // klebrige, schaumige Sauerei ergießt sich über seine neuen Sneaker'
  galaBeer: { by: [['party_bar_3', 1]], closed: true, thing: 'beerFoam', at: 'counter' },
  // the accountant's blue cocktail knocked out of his hand: 'die klebrige Pfütze'
  galaBlue: { by: [['party_bar_4', 2]], closed: true, thing: 'bluePuddle', at: 'counter' },
  // 'Geht alles auf den Chef!': the five bottles of champagne, drunk
  galaBubbly: { by: [['party_bar_5', 0]], closed: true, thing: 'bubbly', at: 'counter' },
  // Chantal's drink with the sparkler, left standing on the counter
  galaPink: { by: [['party_bar_7', 0]], closed: true, thing: 'pinkGlass', at: 'counter' },
  // the chocolate fountain left to run until the carpet was ruined
  galaChoco: { by: [['party_buffet_4', 2]], closed: true, thing: 'chocoFlood', at: 'galaBuffet' },
  // the ketchup by the buffet: slipped in, smeared or stepped round, it stays
  galaKetchup: { by: [['party_buffet_6', '*']], closed: true, thing: 'ketchupSplat', at: 'galaBuffet' },
  // the blocked toilet flushed, and its flood under the washroom door
  galaFlood: { by: [['party_toilet_7', 0]], closed: true, thing: 'wcFlood', at: 'galaToilet' },
};
Object.assign(MARK_DAYS, MARK_GALA);
