// Emergencies: all 38, each read in full (German tree, 13.12.2026).
// Most play where Müller acts: the server room, his screen, his phone. A
// line for an event with a `char` that does not want that person in the
// scene says `cast: []` (Dr. Wichtig on the phone, on television).
// Somebody an option only mentions reacts through `react`, wherever they are.

export const STAGE_BOSSFIGHTS = {
  boss_ransomware: { at: 'rackFront' },
  boss_fire: { at: 'rackFront', react: { 1: { egon: 'note' } } },
  boss_stream: { at: 'muellerSeat', cast: [], medium: 'mobile', caller: 'wichtig' },
  boss_ddos: { at: 'muellerSeat', medium: 'alert' },
  boss_heat: { at: 'cooling' },
  boss_db_purge: { at: 'kevinSeat', cast: ['kevin'], react: { 0: { kevin: 'heart' }, 2: { kevin: '!' } } },
  boss_tiktok: { at: 'rackFront' },
  boss_ups_battery: { at: 'rackFront' },
  boss_skynet_lock: { at: 'rackFront', empty: true },
  boss_coffee_crisis: { at: 'coffee', react: { 1: { kevin: 'anger' } } },
  boss_printer_rage: { at: 'printer' },
  boss_cable_mess: { at: 'rackFront' },
  boss_water_leak: { at: 'sink' },
  boss_vga_fail: { at: 'trainingScreen', cast: ['wichtig'] },
  boss_audit: { at: 'rackFront' },
  boss_flood: { at: 'ceoAquarium', cast: ['wichtig'] },
  boss_demo_fail: { at: 'muellerSeat' },
  boss_ransomware_2: { at: 'muellerSeat', medium: 'alert' },
  boss_ceo_stream_1: { at: 'muellerSeat' },
  boss_water_leak_1: { at: 'rackFront' },
  boss_rogue_ai_1: { at: 'muellerSeat', medium: 'alert' },
  boss_audit_surprise_1: { at: 'rackFront' },
  boss_lockdown_1: { at: 'ctrB' },
  boss_ac_failure_1: { at: 'cooling' },
  boss_ddos_1: { at: 'muellerSeat' },
  boss_excavator_1: { at: 'entrance', cast: ['egon'] },
  boss_db_corruption_1: { at: 'muellerSeat', react: { 1: { elster: 'note' }, 2: { elster: 'anger' } }, medium: 'alert' },
  boss_crypto_police_1: { at: 'receptionDesk', cast: ['gabi'], react: { 0: { kevin: 'sad' }, 2: { kevin: '?' } } },
  boss_phishing_ceo_1: { at: 'muellerSeat', medium: 'alert' },
  boss_coffee_shortage_1: { at: 'coffee' },
  boss_cert_expired: { at: 'muellerSeat', react: { 2: { markus: 'anger' } }, medium: 'alert' },
  boss_broadcast_storm: { at: 'rack', react: { 2: { elster: 'anger' } } },
  boss_recall: { at: 'rackFront' },
  boss_generator_test: { at: 'fuseBox', cast: ['egon'], react: { 0: { egon: 'note' }, 1: { egon: '!' } } },
  boss_frost: { at: 'cooling' },
  boss_delivery_block: { at: 'fuseBox', react: { 3: { chantal: 'note' } } },
  boss_selbstlernend: { at: 'muellerSeat', medium: 'tickets' },
  boss_falsche_nummer: { at: 'muellerSeat', medium: 'call' }
};
