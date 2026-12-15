// the events whose flags leave something visible, with the option texts from the data
export const HIST = [
  { room: 'Küche', ev: 'cof_kevin_hack_1', title: 'Kevins Upgrade', opts: [['path_kevin_hack_ignore', "'Ich trinke heute... Tee.'"], ['path_kevin_hack_stop', "'Bau das sofort zurück!'"], ['path_kevin_hack_help', "'Kann sie auch Bitcoin minen?'"]] },
  { room: 'Küche', ev: 'call_fridge_1', title: "Kühlschrank 'Coolio 3000'", opts: [['path_fridge_angry', "'Vergiss es, Blechbüchse.'"], ['path_fridge_wifi', 'Das Passwort vom WLAN-Zettel ablesen'], ['path_fridge_clean', 'Persönlich hingehen & Sensoren putzen']] },
  { room: 'Küche', ev: 'cof_mold_1', title: 'Kühlschrank-Exkursion', opts: [['path_mold_civ', 'Die Tür zuwerfen und fliehen'], ['path_mold_ally', 'Ihm ein Zuckerpäckchen opfern'], ['path_mold_war', 'Mit Desinfektionsmittel angreifen']] },
  { room: 'Küche', ev: 'cof_revolte_1', title: 'Die Kaffeemaschinen-Revolte', opts: [['path_revolte_buy', 'Nachgeben & teure Bio-Bohnen kaufen'], ['path_revolte_reboot', 'Stecker raus, Stecker rein'], ['path_revolte_hammer', 'Perkussive Wartung mit dem Hammer']] },
  { room: 'Küche', ev: 'cof_spill_1', title: 'Die braune Gefahr', opts: [['path_spill_clean', 'Heldenhaft zum Lappen greifen & wischen'], ['path_spill_warn', 'Warnschild basteln & aufstellen']] },
  { room: 'Küche', ev: 'sq_fire_1', title: 'Alarmstufe Popcorn', opts: [['path_fire_hero', 'Küche stürmen!'], ['path_fire_loot', 'Die Gunst der Stunde nutzen: Plündern'], ['path_fire_rain', 'Pflichtbewusst evakuieren']] },
  { room: 'Flur', ev: 'cof_elevator_stuck_1', title: 'Im Aufzug stecken', opts: [['path_elevator_hero', 'Aufzugstür aufhebeln'], ['path_elevator_tech', 'Notruf drücken & beten'], ['path_elevator_markus', 'Markus tapfer zuhören']] },
  { room: 'Flur', ev: 'sq_plant_1', title: 'Flora in Not', opts: [['path_plant_donut', 'Pflanze mit dem restlichen Donut düngen'], ['path_plant_coffee', 'Den Rest alten Kaffee reinkippen'], ['path_plant_ignore', 'Ignorieren und verwelken lassen']] },
  { room: 'Flur', ev: 'sq_printer_jam_1', title: 'Drucker im Streik', opts: [['path_printer_fix', 'Die Klappe mutig öffnen und reingreifen'], ['path_printer_manual', 'Mit dem Handbuch drohen'], ['path_printer_lie', "'Das ist ein Hardware-Defekt!'"]] },
  { room: 'Flur', ev: 'sq_kopierer_karton', title: 'Der Karton', opts: [['path_karton_kult', 'Den Karton-Stehtisch offiziell machen'], ['path_karton_aufbau', 'Das Ding einfach selbst aufbauen'], ['path_karton_prozess', 'Die Zuständigkeit offiziell klären']] },
  { room: 'Flur', ev: 'cof_gossip_1', title: 'Tratsch am Wasserspender', opts: [['path_gossip_caught', 'Ins Gespräch einsteigen']] },
  { room: 'IT', ev: 'srv_leak_1', title: 'Das leckende Rohr', opts: [['path_leak_tape', 'Mit Panzertape umwickeln'], ['path_leak_bucket', 'Mülleimer drunterstellen'], ['path_leak_hammer', "Rohr mit Hammer 'zurechtbiegen'"]] },
  { room: 'IT', ev: 'srv_overheat_warning_1', title: 'Hitzeflimmern', opts: [['path_overheat_dyson', 'Dyson-Ventilator vom Chef klauen'], ['path_overheat_ignore', 'Tür zu & das Beste hoffen'], ['path_overheat_co2', 'Brutale Lösung: CO2-Löscher']] },
  { room: 'IT', ev: 'sq_dog_found_1', title: 'Ein haariges Problem', opts: [['path_dog_official', "'Das ist der neue Feel-Good-Manager.'"], ['path_dog_secret', "'Dafür haben Sie mir die Erlaubnis gegeben!'"]] },
  { room: 'IT', ev: 'rep_elster_story_1', title: 'Die Inventur', opts: [['path_elster_audit', "'Haben Sie keine Hobbys?'"], ['path_elster_cat', "'Sind das Katzenhaare?'"], ['path_elster_frame', "'Ich fülle Formular 7B aus.'"]] }
];
// the suggested week: which answer, on which day (0 = Monday)
export const DEMO = {
  cof_kevin_hack_1: ['path_kevin_hack_help', 0], cof_elevator_stuck_1: ['path_elevator_tech', 0], srv_leak_1: ['path_leak_bucket', 0], sq_plant_1: ['path_plant_coffee', 0], sq_fire_1: ['path_fire_rain', 0],
  call_fridge_1: ['path_fridge_wifi', 1], sq_printer_jam_1: ['path_printer_lie', 1], sq_dog_found_1: ['path_dog_secret', 1],
  sq_kopierer_karton: ['path_karton_kult', 2], cof_mold_1: ['path_mold_civ', 2], cof_spill_1: ['path_spill_warn', 2], srv_overheat_warning_1: ['path_overheat_dyson', 2], cof_gossip_1: ['path_gossip_caught', 2],
  cof_revolte_1: ['path_revolte_hammer', 3], rep_elster_story_1: ['path_elster_audit', 3]
};
