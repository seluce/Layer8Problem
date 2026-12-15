import { cof_kevin_hack_1 } from './cof_kevin_hack_1.js';
import { call_fridge_1 } from './call_fridge_1.js';
import { cof_mold_1 } from './cof_mold_1.js';
import { cof_revolte_1 } from './cof_revolte_1.js';
import { sq_fire_1 } from './sq_fire_1.js';
import { cof_elevator_stuck_1 } from './cof_elevator_stuck_1.js';
import { sq_plant_1 } from './sq_plant_1.js';
import { sq_printer_jam_1 } from './sq_printer_jam_1.js';
import { sq_kopierer_karton } from './sq_kopierer_karton.js';
import { cof_gossip_1 } from './cof_gossip_1.js';
import { srv_leak_1 } from './srv_leak_1.js';
import { srv_overheat_warning_1 } from './srv_overheat_warning_1.js';
import { sq_dog_found_1 } from './sq_dog_found_1.js';
import { rep_elster_story_1 } from './rep_elster_story_1.js';
import { cof_spill_1 } from './cof_spill_1.js';
import { friday } from './friday.js';

// Every event that leaves a trace, in the order each layer runs them. A new
// event is a new file in this folder and one more name in this list.
export const TRACES = [cof_kevin_hack_1, call_fridge_1, cof_mold_1, cof_revolte_1, sq_fire_1, cof_elevator_stuck_1, sq_plant_1, sq_printer_jam_1, sq_kopierer_karton, cof_gossip_1, srv_leak_1, srv_overheat_warning_1, sq_dog_found_1, rep_elster_story_1, cof_spill_1, friday];
export const XSCHED = TRACES.flatMap(t => t.scenes || []);
