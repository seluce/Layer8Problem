import { hooks } from '../../core/hooks.js';
import { tx } from '../../core/text.js';
import { TR, age, has } from '../../week/calendar.js';
import { INK, lx } from '../../art/sprites.js';
import { text3 } from '../../art/rooms.js';
import { rect } from '../live.js';

// what the printer leaves to see (event sq_printer_jam_1)
export const sq_printer_jam_1_draw = {
  back(t) {
    // on the printer, and gone with it (render/marks.js)
    if (hooks.gonePieces?.().has('printer')) return;
    if (has('path_printer_manual')) { rect(402, 85, 17, 6, INK); rect(403, 86, 15, 4, '#2f4a7a'); rect(404, 87, 13, 1, '#d6dde4'); rect(422, 104, 6, 8, INK); rect(423, 105, 4, 6, '#f4f4ef'); rect(423, 107, 4, 1, '#d94141'); }
    if (has('path_printer_lie')) { rect(401, 103, 28, 8, INK); rect(402, 104, 26, 6, '#f4f4ef'); text3(lx, tx('sign.broken'), 403, 105, '#d94141'); }
  },
  items(items, t) {
    const la = age('path_printer_lie');
    if (la >= 4 || (la === 3 && TR.newPrinter)) items.push([140, () => { rect(403, 125, 25, 16, INK); rect(404, 126, 23, 14, '#c08a52'); rect(404, 126, 23, 2, '#d8a468'); text3(lx, tx('sign.new'), 410, 131, '#d94141'); rect(406, 138, 19, 1, '#a87a48'); }]);
    if (la >= 2) items.push([132.2, () => { const n = Math.min(16, (la - 1) * 3 + TR.pile); rect(735, 131 - n, 10, n + 1, INK); for (let i = 0; i < n; i++) rect(736, 131 - i, 8, 1, i % 3 ? '#f4f4ef' : '#cfd5da'); }]);
  },
};
