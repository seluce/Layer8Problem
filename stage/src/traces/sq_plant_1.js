import { TR, age } from '../week/calendar.js';

// the ficus (event sq_plant_1)
export const sq_plant_1 = {
  event: 'sq_plant_1',
  scenes: [
    { t: 650, who: 'egon', flag: 'path_plant_ignore', steps: [['stairsOut'], ['go', 'ficusPot'], ['face', 1], ['pose', 'reach'], ['note', 'trace.sq_plant_1.ficus_out', 2], ['wait', 4], ['do', () => { TR.ficusGone = true; }], ['pose', 'carry', 'box'], ['go', 'stairs'], ['stairsIn']] },
    { t: 590, who: 'egon', flag: 'path_plant_ignore', a: 3, steps: [['stairsOut'], ['pose', 'carry', 'box'], ['go', 'ficusPot'], ['face', 1], ['pose', 'reach', null], ['wait', 3], ['do', () => { TR.plasticIn = true; }], ['note', 'trace.sq_plant_1.plastic_in', 2], ['pose', 'idle'], ['go', 'stairs'], ['stairsIn']] },
    { t: 700, who: 'wichtig', flag: 'path_plant_coffee', steps: [['elevOut'], ['go', 'ficusLook'], ['face', 1], ['pose', 'look'], ['emote', 'heart', 3], ['note', 'trace.sq_plant_1.admired', 2], ['wait', 6], ['go', 'elev'], ['elevIn']] },
    { t: 470, who: null, flag: 'path_plant_coffee', a: 2, x: 503, text: 'trace.sq_plant_1.grown' },
    { t: 740, who: 'chantal', flag: 'path_plant_coffee', a: '3+', steps: [['elevOut'], ['prop', 'phone'], ['go', 'ficusPhoto'], ['face', 1], ['pose', 'selfie'], ['emote', 'heart', 2], ['note', 'trace.sq_plant_1.blooms', 2], ['wait', 6], ['prop', 'iced'], ['go', 'elev'], ['elevIn']] },
    { t: 600, who: 'egon', flag: 'path_plant_donut', a: 2, steps: [['stairsOut'], ['go', 'ficusStrip'], ['face', 1], ['pose', 'reach'], ['wait', 3], ['do', () => { TR.flyStrip = true; }], ['note', 'trace.sq_plant_1.fly_strip', 1], ['go', 'stairs'], ['stairsIn']] },
    { t: 760, who: 'elster', flag: 'path_plant_donut', steps: [['stairsOut'], ['prop', 'paper'], ['go', 'ficusSwat'], ['face', 1], ['pose', 'yell'], ['note', 'trace.sq_plant_1.flies', 2], ['wait', 6], ['prop', null], ['go', 'stairs'], ['stairsIn']] },
  ],
  morning() {
    const pi = age('path_plant_ignore');
    if (pi >= 2) TR.ficusGone = true; else if (!pi) TR.ficusGone = false;
  },
};
