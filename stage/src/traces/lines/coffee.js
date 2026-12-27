// What the coffee pool's decisions leave behind (src/traces/marks.js), one
// line per story flag, every event and its follow-ups read in full (German
// tree, 14.12.2026). Almost all of it happens at the machine in the IT
// floor's kitchen, so each scene there has a part of its own (art/things.js):
// two scenes never draw on the same part, and the kitchen stays a kitchen.
// The cracked display (path_revolte_hammer) is the hand-made revolt trace's.
export const MARKS_COFFEE = {
  // the leak sealed with half a roll of gaffa round the tank; Egon: 'Das hält
  // zehn Jahre.'
  path_machine_tape: { thing: 'tapedTank', at: 'coffee', keeps: true },
  // the plug pulled in time: the power strip on the floor under it, scorched
  // and still smoking when the boss comes in
  path_machine_plug: { thing: 'scorchedStrip', at: 'coffee', dx: 64, fate: { cof_machine_broke_2b: { 0: 'evening', 1: 'evening' } } },
  // Chantal's answer to the pulled plug, found in the follow-up: Müller's face
  // printed out and crossed through, over the machine; one answer tears it down
  path_chantal_tiktok_ruin: { thing: 'crossedFace', at: 'coffee', after: true, fate: { cof_chantal_tiktok_2b: { 0: 'gone' } } },
  // the chrome machine on trial, until the salesman fetches it on his sack
  // truck two days later; it stands right of the microwave, because left of
  // the old machine the revolt's bought beans stand for good
  cof_automat_genuss: { thing: 'chromeMachine', at: 'micro', dx: 30 },
  // the slap: the side panel loose and rattling, and after its follow-up
  // still, under two strips of silver tape in one answer
  path_grinder_hit: { thing: 'loosePanel', at: 'coffee', fate: { cof_grinder_2a: { 0: 'stays', 1: 'stays' } } },
  // unplugged, a DEFEKT sign beside it; the machine stands still into the
  // follow-up
  path_grinder_ticket: { thing: 'defektSign', at: 'coffee', fate: { cof_grinder_2b: { 0: 'evening', 1: 'evening' } } },
  // the dummy camera over the coffee fund, until Chantal finds it: made her
  // ambassador's ward or sat out, it hangs on ('Die Attrappe hängt weiter');
  // held up in the meeting as evidence, it is down
  path_kasse_kamera: { thing: 'dummyCam', at: 'coffee', dx: -38, fate: { cof_kaffeekasse_2b: { 0: 'stays', 1: 'gone', 2: 'stays' } } },
  // the grinder burst, as the follow-up finds it: coffee up to the ceiling
  path_grinder_endure: { thing: 'groundsBurst', at: 'coffee', after: true },
  // the standing table that wobbles: screwed into the floor, a beer mat under
  // the leg (Kevin saws it down in the follow-up), or kicked in (Chantal
  // makes art of the wreck); each is the table now, for days
  path_table_screw: { thing: 'screwedTable', at: 'ktable', dx: -29, keeps: true },
  path_table_coaster: { thing: 'coasterTable', at: 'ktable', dx: -29, keeps: true },
  path_table_kick: { thing: 'wreckedTable', at: 'ktable', dx: -29, keeps: true },
  // the chocolate left on the microwave: three days later melted and hard
  path_choc_ignore: { thing: 'chocolate', at: 'micro' },
  // the carton crushed: a white tsunami over the kitchen floor in front of the
  // sink, mopped up by the next morning; where the scene stands, the fridge
  // app's boxes pile up (call_fridge_1)
  path_milk_destroy: { thing: 'milkPuddle', at: 'fridge', dx: 36, days: 0 },
  // the smart plug burst into flame and the sprinklers went off: the kitchen
  // and the corridor under water into the next day
  path_iot_fire: { thing: 'flood', at: 'ktable', days: 1, fate: { cof_iot_fail_2b: { 0: 'evening', 1: 'evening' } } },
  // the hammer pocketed: the water cooler stays without its front panel,
  // the toolbox open, until the technician asks after it
  path_worker_steal: { thing: 'coolerOpen', at: 'cooler', fate: { cof_worker_2a: { 0: 'evening', 2: 'evening' } } },
  // the passive-aggressive post-it with three exclamation marks, on the tiles
  // beside the machine; an hour later in the follow-up five more beside it,
  // and one answer takes them all down
  path_empty_note: { thing: 'noteWar', at: 'coffee', fate: { cof_empty_2c: { 0: 'evening', 1: 'gone', 2: 'evening' } } },
  // the double espresso key broken off: in the follow-up a notice at the
  // machine, filter coffee from the jug only, and it hangs until the key is
  // back, which no text says
  path_sticky_broken: { thing: 'filterNotice', at: 'coffee', after: true, keeps: true },
  // the hammer at the coin slot: the housing dented, and it stays dented
  // (Egon: 'Niemand verbeult meine Lady.')
  path_premium_broken: { thing: 'dentedSlot', at: 'coffee', keeps: true },
  // all 73 steps: the machine shines like a diamond until the follow-up,
  // where nobody has dared to use it yet
  path_descale_brav: { thing: 'shine', at: 'coffee', fate: { cof_descale_absurd_2a: { 1: 'evening' } } },
  // coffee a basic right: in the follow-up Frau Elster's note beside the
  // display, two cups a day for IT, and a rule does not come down overnight
  path_elster_audit_fight: { thing: 'rationNote', at: 'coffee', after: true, keeps: true },
  // 'Für alle?' on the chocolate: gone in seconds, the wrapper left on the
  // microwave and the post-it on its door
  path_choc_share: { thing: 'chocShared', at: 'micro' },
  // Chantal's smoothie knocked over: a green puddle spreads, mopped by the
  // next morning
  path_meeting_push: { thing: 'smoothiePuddle', at: 'micro', days: 0 },
  // Müller on the kitchen floor popping bubble wrap: the sheet left where he
  // sat, for the day
  path_machine_confused: { thing: 'bubbleWrap', at: 'coffee', days: 0 },
  // the decaf notice on the [0] path: up through the group staring at it in
  // cof_deka_2 until the pilot's end, whose scene finds only a corner of its
  // foil (staging cof_deka_3 replaces it)
  cof_deka_brav: { thing: 'clearHead', at: 'coffee', dx: -18, until: ['cof_deka_3'] },
  // real coffee stashed in the server room for the week without caffeine: the
  // French press behind the spare parts crates and the tin that says screws,
  // until the interim report praises IT for working without it
  cof_deka_geheim: { thing: 'pressStash', at: 'cooling', fate: { cof_deka_4: { 0: 'stays', 1: 'gone', 2: 'stays' } } },

  // ---- Müller's desk and the doorway: what lands there in a follow-up ----
  // the stress ball burst over the laptop in the follow-up: red foam on the
  // keyboard, where in the same scene's other answer Sabine's banana lies
  path_chewing_ball: { thing: 'foamCrumbs', at: 'muellerSeat', after: true, fate: { cof_chewing_2b: { 1: 'gone', 2: 'gone' } } },
  // the boss's parcel with the child's sippy cup ('Safety First!'), and it
  // stays on the desk
  path_spill_clean: { thing: 'sippyCup', at: 'muellerSeat', after: true, keeps: true, fate: { cof_spill_2a: { 0: 'gone' } } },
  // coffee taken from the boss: the pile of invoices waiting at his place,
  // to be done by five; one answer passes it on to Kevin
  path_ceo_trap_taken: { thing: 'invoicePile', at: 'muellerSeat', after: true, fate: { cof_ceo_trap_2a: { 0: 'gone', 1: 'ends' } } },
  // the whole cake carried into the office 'for later', on the filing
  // cabinet until the boss bursts in with the Japanese delegation
  path_cake_steal: { thing: 'cakeStolen', at: 'muellerSeat' },
  // Frau Elster's tearful note on the kitchen door about her chocolate, and
  // nobody takes it down
  path_choc_steal: { thing: 'tearNote', at: 'kdoor', after: true, keeps: true },
  // Bernd's sugar stand in the corridor, from his scene to the end of the
  // day: sugar against pens, post-its and canteen vouchers
  path_sugar_dealer: { thing: 'sugarStand', at: 'ctrB', after: true },

  // ---- on people ----
  // the stress ball pocketed from the salesman's box, in Müller's hand when
  // the salesman points at it in the follow-up
  path_ball_taken: { who: 'mueller', carries: 'ball' },
  // the management's last donut wrapped in a napkin, still with him when
  // Chantal comes looking for it; nobody carries a donut overnight
  path_donut_taken: { who: 'mueller', carries: 'donut', days: 0 },
  // the green smoothie from Chantal's feel-good meeting, after 45 minutes
  // about his feelings; for the day, like the donut
  path_meeting_join: { who: 'mueller', carries: 'smoothie', days: 0 },
  // Jürgen talked into silence: the headphones stay on until he leans on
  // Müller's desk ('Die Kopfhörer sitzen noch.')
  path_juergen_nc: { who: 'mueller', wears: 'headphones', days: 4, fate: { cof_juergen_2a: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // the button broken off and tea instead, until somebody sees the mug ('Du
  // wirst mit deiner Teetasse gesehen.')
  path_sticky_tea: { who: 'mueller', carries: 'tea', days: 4 },
  // the board's buffet: a fat stain of remoulade on the shirt, for the day
  path_cat_eat: { who: 'mueller', wears: 'stain', fate: { cof_catering_2b: { 0: 'evening', 1: 'evening' } } },
  // the stress ball on the nose: Markus wears an enormous plaster until he
  // comes with his form
  path_markus_hit: { who: 'markus', wears: 'plaster', days: 4, fate: { cof_markus_flex_2a: { 0: 'stays', 1: 'stays' } } },
  // handed the manual, Kevin carries it until he knows page 103 by heart
  path_kevin_manual: { who: 'kevin', carries: 'manual', days: 4 },
  // listened to the lawn mower: Jürgen lurks at the water dispenser with his
  // mug for the heat pump, until he has told it ('Jürgen lauert schon')
  path_juergen_listen: { who: 'juergen', waits: ['cooler', 'drink', 'mug', { dx: 14, dy: 4, dir: -1 }], days: 4 },
  // the new controller followed Müller to his place and stays there, beside
  // the desk, until he asks him to lunch ('Einfach da')
  path_newbie_friend: { who: 'newbie', waits: ['muellerSeat', 'idle', null, { dx: 52, dy: 1, dir: -1 }], days: 4 },
  // listened to the funeral speech for the cactus: Gabi waits for him beside
  // the fridge, until she jumps out with the empty pot ('Sie hat auf dich
  // gewartet'); the scene stands her where she waited, a step further out
  path_gabi_listen: { who: 'gabi', lurks: ['fridge', 'idle', null, { dx: -33, dy: -1, dir: 1 }], days: 4 },
  // only hot water, he said: Frau Elster stands by the machine with her
  // clipboard and watches the door ('lauert dir wieder auf')
  path_elster_audit_lie: { who: 'elster', lurks: ['coffee', 'idle', 'clipboard', { dx: -20, dy: -1, dir: 1 }], days: 4 },

  // ---- at the IT floor's rack, where Kevin asked about the little man ----
  // Both from the follow-up's scene on: one answer eats the pralines or tears
  // the rolls down, the other leaves them.
  // the e-mail goblin: what the follow-up finds behind the rack
  path_kevin_kobold: { thing: 'goblinPlate', at: 'rack', after: 'scene', fate: { cof_kevin_learn_2c: { 0: 'gone', 1: 'evening' } } },
  // the lesson taken to heart: the follow-up finds the toilet rolls on the fans
  path_kevin_explain: { thing: 'fanRolls', at: 'rack', after: 'scene', fate: { cof_kevin_learn_2a: { 0: 'stays', 1: 'gone' } } },

  // ---- Müller's desk ----
  // the remark about Sabine's chewing: her threat on his keyboard, eaten or
  // thrown away in the follow-up
  path_chewing_rude: { thing: 'banana', at: 'muellerSeat', after: 'scene', fate: { cof_chewing_2c: { 0: 'gone', 1: 'gone' } } },
};
