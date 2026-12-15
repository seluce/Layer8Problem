import { CH } from '../sim/state.js';
import { age } from '../week/calendar.js';

// the dog (event sq_dog_found_1)
export const sq_dog_found_1 = {
  event: 'sq_dog_found_1',
  scenes: [
    { t: 690, who: 'elster', flag: 'path_dog_official', a: '1+', steps: [['stairsOut'], ['go', 'dogBed'], ['face', 1], ['pose', 'inspect', null], ['emote', 'heart', 2.5], ['note', 'trace.sq_dog_found_1.treat', 2], ['wait', 4], ['go', 'stairs'], ['stairsIn']] },
    { t: 780, who: 'wichtig', flag: 'path_dog_secret', a: 3, steps: [['elevOut'], ['go', 'behind'], ['face', 1], ['pose', 'look'], ['emote', '?', 3], ['note', 'trace.sq_dog_found_1.sniff', 3], ['wait', 6], ['go', 'elev'], ['elevIn']] },
  ],
  morning() {
    const d = CH.dog, ds = age('path_dog_secret'), dof = age('path_dog_official');
    if ((ds || dof) && d.off) Object.assign(d, { visible: true, off: false, x: dof ? 412 : 716, y: dof ? 134 : 133, pose: 'sleep', path: [], under: !!ds });
    if (!ds && !dof) Object.assign(d, { visible: false, off: true, path: [] });
    d.tie = !!dof;
  },
};
