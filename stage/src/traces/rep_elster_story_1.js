import { CH } from '../sim/state.js';
import { TR } from '../week/calendar.js';
import { emote } from '../sim/life.js';

// Frau Elster (event rep_elster_story_1)
export const rep_elster_story_1 = {
  event: 'rep_elster_story_1',
  scenes: [
    { t: 466, who: 'elster', flag: 'path_elster_audit', steps: [['stairsOut'], ['prop', 'clipboard'], ['go', 'muellerSeat'], ['sit', 1, 'write'], ['note', 'trace.rep_elster_story_1.audit', 3], ['until', () => CH.mueller.visible && Math.abs(CH.mueller.x - 690) < 40 && !CH.mueller.path.length, 120], ['say', 2], ['wait', 5], ['do', () => { TR.audited = true; }], ['stand'], ['go', 'stairs'], ['stairsIn']] },
    { t: 580, who: 'elster', flag: 'path_elster_frame', steps: [['stairsOut'], ['prop', 'frame'], ['go', 'behind'], ['face', 1], ['pose', 'inspect'], ['note', 'trace.rep_elster_story_1.frame', 2], ['do', () => { TR.frame = 'broken'; }], ['prop', null], ['wait', 3], ['go', 'stairs'], ['stairsIn']] },
    { t: 570, who: 'elster', flag: 'path_elster_frame', a: 2, steps: [['stairsOut'], ['go', 'behind'], ['face', 1], ['pose', 'reach'], ['do', () => { TR.cake = true; emote(CH.mueller, 'heart', 2); }], ['note', 'trace.rep_elster_story_1.cake', 2], ['wait', 5], ['emote', 'heart', 2], ['go', 'stairs'], ['stairsIn']] },
    { t: 655, who: 'elster', flag: 'path_elster_cat', steps: [['stairsOut'], ['prop', 'phone'], ['go', 'behind'], ['face', 1], ['pose', 'selfie'], ['say', 3], ['emote', 'heart', 3], ['note', 'trace.rep_elster_story_1.photos', 2], ['wait', 9], ['prop', null], ['go', 'stairs'], ['stairsIn']] },
    { t: 705, who: 'mueller', flag: () => TR.frame === 'broken', steps: [['pose', 'tinker'], ['wait', 5], ['do', () => { TR.frame = 'fixed'; }], ['emote', 'idea', 1.5], ['note', 'trace.rep_elster_story_1.frame_fixed', 2], ['pose', 'type']] },
    { t: 790, who: 'elster', flag: () => TR.frame === 'fixed', steps: [['stairsOut'], ['go', 'behind'], ['face', 1], ['emote', 'heart', 3], ['do', () => { TR.frame = null; }], ['prop', 'frame'], ['note', 'trace.rep_elster_story_1.frame_collected', 2], ['go', 'stairs'], ['stairsIn']] },
  ],
};
