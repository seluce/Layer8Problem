import { SP } from '../sim/places.js';
import { BOX, TR, gossipAtBox } from '../week/calendar.js';

// the box (event sq_kopierer_karton)
export const sq_kopierer_karton = {
  event: 'sq_kopierer_karton',
  scenes: [
    { t: 640, who: 'gabi', flag: 'path_karton_kult', a: 2, steps: [['elevOut'], ['go', [BOX.x + 38, BOX.y]], ['face', -1], ['pose', 'reach'], ['do', () => { TR.stool = true; }], ['note', 'trace.sq_kopierer_karton.stool', 2], ['wait', 2], ['go', 'elev'], ['elevIn']] },
    { t: 670, who: 'chantal', flag: 'path_karton_kult', a: 3, steps: [['elevOut'], ['prop', null], ['go', [BOX.x + 12, BOX.y + 2]], ['face', 1], ['pose', 'reach'], ['wait', 4], ['do', () => { TR.lights = true; }], ['note', 'trace.sq_kopierer_karton.lights', 2], ['prop', 'iced'], ['go', 'elev'], ['elevIn']] },
    { t: 710, who: 'chantal', flag: 'path_karton_kult', a: '1+', steps: [['elevOut'], ['prop', 'phone'], ['go', [BOX.x - 8, BOX.y + 2]], ['face', 1], ['pose', 'selfie'], ['emote', 'heart', 2], ['note', 'trace.sq_kopierer_karton.content', 2], ['wait', 6], ['prop', 'iced'], ['go', 'elev'], ['elevIn']] },
    { t: 610, who: 'elster', flag: 'path_karton_prozess', a: '2+', steps: [['stairsOut'], ['prop', 'paper'], ['go', [BOX.x + 6, BOX.y + 2]], ['face', 1], ['pose', 'reach'], ['wait', 2], ['do', () => { TR.formAdded = true; }], ['note', 'trace.sq_kopierer_karton.form', 2], ['prop', null], ['go', 'stairs'], ['stairsIn']] },
  ],
  morning() {
    SP.gossip = gossipAtBox() ? [BOX.x - 10, BOX.y + 1] : SP.cooler;
  },
};
