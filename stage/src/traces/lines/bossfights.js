// What the emergencies leave behind (src/traces/marks.js), one line per
// story flag, every event and its follow-up read in full (German tree,
// 16.12.2026). Most of an emergency is over with its answer; what stays
// for the days after is what a follow-up's text still finds there. The rest
// lasts until the evening (lines/days.js).
export const MARKS_BOSSFIGHTS = {
  // two bursts of the extinguisher on the burning rack: the soot stands on
  // its empty slot until the fire report is filled in (srv_nach_brand,
  // whose scene draws the same mark)
  path_boss_fire_geloescht: { thing: 'sootRack', at: 'racks', rack: 5, fate: { srv_nach_brand: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // the koi netted out of the cracked tank: they swim in a rain barrel in the
  // meeting room, and the boss's tank stands empty with its crack taped,
  // until somebody sees to them (srv_nach_kois)
  path_boss_kois: { thing: 'koiBarrel', at: 'meetingTable', dx: 36, also: { thing: 'emptyTank', at: 'ceoAquarium' }, fate: { srv_nach_kois: { 0: 'stays', 1: 'stays', 2: 'evening' } } },
};
