import { age } from '../../week/calendar.js';
import { INK } from '../../art/sprites.js';
import { rect } from '../live.js';

// what the dog leaves to see (event sq_dog_found_1)
export const sq_dog_found_1_draw = {
  items(items, t) {
    const dof = age('path_dog_official'), ds = age('path_dog_secret');
    if (dof) items.push([133.5, () => { rect(404, 129, 18, 6, INK); rect(405, 130, 16, 4, '#8a5a3a'); rect(406, 130, 14, 1, '#c9a37a'); }]);
    if (dof >= 2) items.push([135, () => { rect(424, 131, 8, 4, INK); rect(425, 132, 6, 2, '#3b82c4'); rect(426, 132, 1, 1, '#a8743f'); rect(428, 132, 1, 1, '#a8743f'); }]);
    if (ds >= 2) items.push([130.8, () => { rect(704, 130, 24, 4, INK); rect(705, 131, 22, 2, '#6a5acd'); for (let x = 707; x < 726; x += 5) rect(x, 131, 2, 2, '#9d8fe6'); }]);
  },
};
