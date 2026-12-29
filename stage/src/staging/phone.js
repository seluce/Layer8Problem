// How Müller sits through a call when his script has nothing for him to do,
// which is most of it: the player is reading.
//
// Until now a hand on the telephone was a hand nobody moved, and whoever rang,
// he sat there with the receiver at his ear. What he does is written from the
// call's text: held away from the ear where somebody shouts, small circles on
// the pad where somebody goes on and on, a hand at the brow where it is bad
// news, the receiver against the chest where somebody whispers and nobody in
// the room may know, and between ear and shoulder where he is looking it up
// meanwhile. A call that stands in none of the lists has a bit of everything.
// The poses are art/figures.js, who does which when is sim/acts.js; a script may
// ask for each of them (`gest`).

export const PHONE_WAYS = {
  shouted: ['callaway', 'callaway', 'callbrow'],
  long: ['calldoodle', 'calldrum', 'callcord', 'calldoodle'],
  grave: ['callbrow', 'calldrum', 'callcord'],
  hushed: ['callchest', 'callcord', 'calldoodle'],
  looks: ['callclamp', 'callclamp', 'calldoodle'],
  any: ['callcord', 'calldoodle', 'calldrum', 'callclamp']
};
const CALLS = {
  shouted: `meyer_1 ceo markus sekretary_1 sekretary_2b vip_1 vip_2 deaf werner_tablet werner_blind tonie_kid boss_wording budget_cut boss_laser_1
    egon_cooling_trap_1 domain_2c fridge_1 fridge_2a grandma_2 junior internet_deleted manager_stress climate_emergency locked_in dance_2c
    boss_tunnel boss_tunnel_2b headset_echo time_1 chor_2a schmidt drno beamer_workshop markus_ambush_1`,
  long: `waiting_hell hotline_queue kalt_1 falle_umfrage orgone_hotline orgone_callback excel_hell nato_1 password_caps_1 password_caps_2 grandma_1 erna_1
    erna_2 pw_reset_grind recruit_1 phish phish_2a scam_microsoft petzold_handbuch grabowski_1 chantal_breakdown_1 chantal_breakdown_2b intern_mom
    boss_pocket vpn_privat ceo_sonnenwind tennis_1 mutter_1 mutter_2c silence_creepy umfrage_folge kevin_backup kevin_gerettet cd_stuck cup_holder
    ergonomic_mouse_1 plomp_tape ideen_2a tipp_2b maus_hof egon_blau`,
  grave: `meyer_2 auditor fbi_1 domain_2a domain_2b zeit_revision elster_budget_trap_1 kevin_button_1 kevin_button_2 kevin_button_3 kevin_formatiert kevin
    kevin2 awkward_2c chantal_breakdown_2c workout_2b loose_contact_2a loose_contact_2b egon egon_switch audit_testserver cnc bernd_rechner fehler_1
    fehler_2c kevin_microsoft lena markus_papier brandt_screenshare orgone_invoice fridge_2b fridge_2c skynet junior_2a`,
  hushed: 'aluhut aluhut_1 aluhut_2 aluhut_folie diskret_1 diskret_2 markus_demo chantal chantal_hostage_1 gabi_gossip_1 deka_stimmung chantal_schach angebot_2c chef_kaffeetrick',
  looks: `kamera_schwarz neuer_kollege lizenz_admin scanner_riesig signatur_weg teams_immer_gelb puschel any_key_1 physical_window_1 bildschirm_gedreht satz_2b
    kalender_geist geistertermin wlan_gast loose_contact_1 pw_lost zeiterfassung chantal_umfrage lena_bewerbung update_mittag falle_werkstudent
    falle_datenschutz falle_rueckruf drucker_konfetti maus_akku elster_excel wlp_geruch heizluefter`
};
/** Event id -> which of PHONE_WAYS. */
export const CALL_KIND = Object.fromEntries(Object.entries(CALLS).flatMap(([kind, ids]) => ids.trim().split(/\s+/).map(id => [`call_${id}`, kind])));
export const waysOf = id => PHONE_WAYS[CALL_KIND[id] ?? 'any'];
/** Those that need the desk under the other hand. */
export const AT_DESK_ONLY = ['calldoodle', 'calldrum', 'callclamp'];
/** The receiver is nowhere near the mouth: over when he speaks. */
export const OFF_THE_EAR = ['callaway', 'callchest'];
