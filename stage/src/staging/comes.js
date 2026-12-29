// Who comes into a scene that did not open with them: "Kevin explains that
// red is turbo mode", and up to the play test of 15.12.2026 nobody saw
// Kevin. Read by sim/acts.js; written from the events' German text.
//
//   <event>: { <answer, by its place in opts>: 'who how', ... }
//
// Several are parted by commas. `who` is somebody of the house, or, with a
// +, a figure drawn for this scene alone (art/cast.js, art/sprites.js; two
// of a kind are told apart by a number, +clerk1 and +clerk1#2). `how` is a
// word of HOW below, and may name what they have in their hand (takes:box).
// An answer brings them in on foot; under `open` they stand there from the
// start, as the text has it. Only those are here whom the text has in the
// room: whoever is only talked about, or calls, or writes, is not.
export const COMES = {
  // the kitchen
  cof_flirt_2a: { 2: 'wichtig passes' },
  cof_boss_2b: { 1: 'kevin works' },
  cof_empty_1: { 2: 'wichtig looks' },
  cof_meeting_2b: { 2: 'kevin takes:box' },
  cof_sticky_2a: { open: '+clerk1 asks, +clerk2 waits, +hrclerk waits' },
  cof_sticky_2b: { 0: 'kevin works' },
  cof_hack_2b: { 1: 'wichtig panics' },
  cof_markus_flex_1: { 0: 'wichtig looks' },
  cof_markus_flex_2c: { 1: 'markus asks:phone' },
  cof_kevin_learn_1: { 1: 'wichtig looks' },
  cof_kevin_learn_2b: { 1: 'wichtig shakes' },
  cof_kevin_learn_2c: { 0: 'kevin whispers', 1: 'kevin flees' },
  cof_sugar_2c: { 0: 'wichtig takes:bag' },
  cof_kevin_hack_2c: { 1: 'egon works' },
  cof_descale_absurd_1: { open: 'wichtig passes' },
  cof_descale_absurd_2a: { 2: 'chantal takes:mug' },
  cof_grinder_2c: { 1: 'egon despairs' },
  cof_elster_razzia_2a: { 1: 'egon takes:relic' },
  cof_ceo_maschine_2a: { 2: 'gabi whispers' },
  cof_ceo_maschine_2c: { 1: 'wichtig shakes' },
  cof_kaffeekasse_2a: { 0: 'elster notes', 2: 'kevin explains' },
  cof_falle_letzte_tasse: { 1: 'elster looks' },
  cof_freischalt_schlange: { open: '+clerk1 asks, +hrclerk waits' },
  cof_deka_2: { 2: 'kevin gives:mug' },
  cof_deka_4: { 2: 'kevin notes' },
  cof_empfang_1: { 2: 'kevin shrugs' },
  cof_markus_termin_2c: { 1: 'markus shakes' },
  // lunch
  lunch_desk: { 0: 'wichtig scolds', 1: 'wichtig passes' },
  lunch_doener: { open: '+clerk1 waits, +clerk2 waits, +hrclerk waits' },
  lunch_foodtruck: { open: '+clerk2 asks, +clerk1 waits' },
  lunch_tupper_gamble: { open: '+clerk1 laughs, +hrclerk waits' },
  lunch_fancy_restaurant: { open: '+clerk1 asks, +clerk2 waits, +hrclerk waits' },
  lunch_canteen_crash: { open: '+clerk1 waits, +hrclerk waits, +clerk2 waits' },
  lunch_server_fire: { 1: 'wichtig scolds' },
  lunch_tupperware: { 2: 'egon takes:box' },
  // the server room
  srv_bernd_2a: { 1: 'wichtig looks' },
  srv_bernd_2c: { 2: 'egon waits:broom' },
  srv_extinguisher_2b: { 2: 'wichtig shakes' },
  srv_rat_2c: { 1: 'wichtig glares' },
  srv_red_2a: { 1: 'wichtig scolds' },
  srv_loose_rack_2a: { 1: 'wichtig praises' },
  srv_loose_rack_2b: { 1: 'wichtig scolds' },
  srv_night_shift_1: { 2: '+nightshift despairs' },
  srv_night_shift_2b: { 1: 'wichtig shrugs' },
  srv_crypto_miner_1: { 0: 'kevin despairs' },
  srv_disco_led_2c: { 1: 'wichtig scolds', 2: 'wichtig glares' },
  srv_ac_failure_2c: { 1: 'kevin mops' },
  srv_rat_cable_2a: { 1: 'egon works' },
  srv_reel_2c: { 2: 'kevin explains' },
  srv_gabi_tipp: { 2: 'egon leaves' },
  srv_gabi_tipp_2c: { 2: 'chantal cheers' },
  srv_folder_2009_2a: { 0: 'egon explains' },
  srv_folder_2009_2c: { 1: 'kevin takes:folder' },
  srv_usv_beep_2b: { 2: 'egon gives:battery' },
  srv_egon_deal_2a: { 0: 'egon whispers' },
  srv_egon_deal_2b: { 0: 'egon gives:extinguisher' },
  srv_patch23_2a: { 2: 'egon looksat' },
  srv_fremder_stick_2b: { 0: 'egon whispers' },
  srv_fremder_stick_2c: { 1: 'gabi whispers' },
  srv_doku_todo: { 2: 'kevin cheers' },
  srv_doku_todo_2b: { 1: 'kevin films, gabi explains' },
  srv_nach_lte: { 0: 'elster notes', 2: 'egon leaves' },
  srv_nach_wipe: { 2: 'kevin despairs' },
  srv_nach_influencer: { 1: 'chantal explains', 2: 'wichtig praises' },
  srv_nach_anruf_2: { 0: 'elster takes:folder' },
  // the rounds through the house
  sq_package_open_2a: { 0: 'wichtig asks' },
  sq_noise_2a: { 1: 'wichtig asks' },
  sq_lost_stick_2b: { 1: 'wichtig glares' },
  sq_fresh_air_bio: { 0: 'wichtig despairs' },
  sq_printer_jam_2b: { open: '+technician gives:paper' },
  sq_security_audit_1: { 0: 'wichtig notes', 1: 'wichtig asks', 2: 'wichtig looks' },
  sq_security_audit_2a: { 0: 'wichtig despairs' },
  sq_security_audit_2b: { open: '+security waits, +security#2 works' },
  sq_desk_rise_2c: { 1: 'chantal films' },
  sq_dog_found_2b: { open: '+clerk2 cheers, +hrclerk gives:cookie' },
  sq_elster_cat_2b: { 0: 'wichtig scolds, elster glares' },
  sq_wrong_delivery_2c: { 0: 'egon scolds' },
  sq_dance_2a: { open: '+clerk1 laughs' },
  sq_furniture_1: { 1: 'kevin leaves' },
  sq_bday_2c: { 1: 'kevin despairs' },
  sq_delivery_2b: { 1: 'kevin gives:box' },
  sq_meta_donation: { 1: 'wichtig scolds' },
  sq_gemba_walk_2b: { 1: 'wichtig despairs' },
  sq_gemba_walk_2c: { 0: 'kevin explains' },
  sq_raum_phoenix: { 2: 'gabi whispers' },
  sq_lichterkette_2a: { open: '+clerk1 glares', 1: 'chantal cheers' },
  sq_lichterkette_2c: { 1: 'chantal cheers' },
  sq_wc_fall_1: { 0: 'egon works' },
  sq_wc_fall_2: { 2: 'kevin shrugs' },
  // what the house thinks of him
  rep_kevin_story_2c: { 0: 'wichtig praises', 2: 'wichtig praises' },
  rep_kevin_simple_bad_2a: { 1: 'wichtig scolds' },
  rep_kevin_filler_bad_2: { 0: 'wichtig scolds' },
  rep_chantal_bad_2a: { 0: 'wichtig laughs' },
  rep_egon_simple_bad_2b: { 0: 'wichtig shrugs' },
  rep_egon_filler_bad_2: { 1: 'wichtig scolds' },
  rep_elster_nemesis_1: { 1: 'elster notes' },
  rep_elster_nemesis_2b: { 0: 'kevin despairs' },
  rep_markus_filler_good_2: { 0: 'kevin cheers' },
  rep_gabi_story_2c: { 2: 'wichtig scolds' },
  rep_gabi_simple_good_2c: { 0: 'markus praises' },
  rep_gabi_simple_bad_2a: { 2: 'wichtig shrugs' },
  // after a call
  call_cd_stuck: { 2: 'wichtig shakes' },
  call_werner_tablet: { 2: 'wichtig looks' },
  call_tonie_kid: { 0: 'wichtig asks' },
  call_waiting_hell: { 1: 'wichtig shakes' },
  call_junior: { 2: 'wichtig scolds' },
  call_diskret_2: { 2: 'kevin despairs' },
  // the ten stories of 8.2
  cof_satz_1: { 3: 'elster looks' },
  cof_ideen_2b: { 0: 'wichtig looks' },
  cof_gruppe_2a: { open: 'kevin passes' },
  cof_fehler_2a: { 1: 'egon asks' },
  cof_tipp_2c: { open: '+clerk1 asks, +clerk2 waits' },
  srv_schatten_2a: { 2: '+moeller explains, wichtig looks' },
  srv_tipp_2a: { 0: 'markus looks, chantal looks', 2: 'markus looksat' },
  sq_schatten_2c: { 0: '+moeller takes:clipboard', 2: '+moeller notes' },
  sq_kapsel_2b: { 0: 'egon looks' }
};

// What they do once they are there, in the steps of sim/acts.js; `p` is the
// thing after the colon. `far` keeps its distance, as somebody in a doorway
// does; `off` goes again when it has been said; `mute` does not join the
// talk. Nobody is drawn in while a list runs out: they stay, and talk.
const IN_HAND = p => (p ? [['pose', 'show', p]] : []);
export const HOW = {
  explains: { steps: () => [['pose', 'point'], ['say', 2.6], ['pose', 'idle'], ['gest', 'show', 1.4], ['say', 2.4]] },
  asks: { steps: p => [['emote', '?', 2], ...IN_HAND(p), ['say', 2], ['gest', 'shrug', 1.4], ['say', 1.4]] },
  scolds: { steps: () => [['emote', 'anger', 2.6], ['pose', 'yell'], ['say', 2.6], ['pose', 'cross'], ['wait', 1.6], ['say', 1.6]] },
  glares: { steps: () => [['emote', 'anger', 2.8], ['pose', 'cross'], ['wait', 6]], mute: true },
  panics: { steps: () => [['emote', '!', 2], ['speed', 70], ['pose', 'yell'], ['say', 1.6], ['go', 10], ['go', -10], ['go', 6], ['pose', 'yell'], ['say', 1.6], ['pose', 'idle']] },
  praises: { steps: () => [['emote', 'note', 2], ['say', 1.8], ['gest', 'thumbs', 1.8], ['wait', 1.8], ['say', 1.4]] },
  laughs: { steps: () => [['emote', 'note', 2.6], ['pose', 'point'], ['say', 2], ['pose', 'idle'], ['gest', 'cheer', 1], ['say', 1.6]] },
  cheers: { steps: () => [['emote', 'heart', 2.4], ['gest', 'cheer', 1.6], ['say', 2.2], ['gest', 'thumbs', 1.4]] },
  despairs: { steps: () => [['emote', 'sad', 2.8], ['say', 1.8], ['gest', 'shrug', 1.6], ['wait', 2], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle']] },
  shrugs: { steps: () => [['gest', 'shrug', 1.8], ['say', 1.8], ['wait', 1.6], ['gest', 'shrug', 1.4]] },
  whispers: { steps: () => [['emote', '...', 2], ['say', 2.6], ['face', -1], ['wait', 0.6], ['face', 1], ['wait', 0.6], ['face', 'mueller'], ['say', 2]] },
  works: { steps: () => [['pose', 'tinker'], ['wait', 5], ['pose', 'idle'], ['gest', 'thumbs', 1.6]], mute: true },
  // a step into the wet
  mops: { steps: () => [['emote', 'sad', 2], ['go', -14, 13], ['pose', 'mop'], ['wait', 12], ['pose', 'idle']], mute: true },
  looksat: { steps: () => [['pose', 'inspect'], ['wait', 2.4], ['pose', 'idle'], ['say', 2.2], ['pose', 'cross']] },
  films: { steps: () => [['pose', 'phoneup'], ['wait', 3], ['pose', 'selfie'], ['wait', 2], ['pose', 'idle'], ['say', 1.6]] },
  notes: { steps: () => [['emote', '...', 2], ['pose', 'write', 'clipboard'], ['wait', 4], ['pose', 'idle', 'clipboard'], ['say', 1.6]] },
  gives: { steps: p => [['pose', 'show', p], ['say', 1.6], ['wait', 2.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]] },
  waits: { steps: p => (p ? [['pose', 'idle', p], ['wait', 8]] : [['pose', 'cross'], ['wait', 3], ['pose', 'idle'], ['wait', 2]]) },
  takes: { steps: p => [['say', 1.4], ['pose', 'reach'], ['wait', 0.8], ['pose', 'carry', p], ['wait', 0.8]], off: true },
  leaves: { steps: () => [['say', 2], ['gest', 'shrug', 1.4], ['wait', 1.4]], off: true },
  passes: { steps: () => [['emote', 'note', 2], ['say', 1.4], ['gest', 'thumbs', 1.2], ['wait', 1.2]], off: true },
  shakes: { steps: () => [['emote', '...', 2.4], ['wait', 1.2], ['gest', 'shrug', 1.4], ['wait', 1.4]], off: true, far: true },
  flees: { steps: () => [['emote', '!', 2], ['pose', 'cheer'], ['wait', 0.6], ['speed', 80]], off: true, mute: true },
  looks: { steps: () => [['emote', '?', 2], ['wait', 1], ['say', 1.8], ['pose', 'cross'], ['wait', 4]], far: true }
};

/** 'kevin takes:box, +clerk1#2 waits' as [{ id, look, how, prop }]. */
export const comers = line => line.split(', ').map(s => {
  const [who, how] = s.split(' '), [word, prop] = how.split(':');
  return { id: who, look: who[0] === '+' ? who.slice(1).split('#')[0] : null, how: word, prop: prop ?? null };
});
