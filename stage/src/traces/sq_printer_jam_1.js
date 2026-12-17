import { hooks } from '../core/hooks.js';
import { CH, W } from '../sim/state.js';
import { TR, age, has } from '../week/calendar.js';
import { ROUTINE, emote, note, printerJam, run, setPrinterJam } from '../sim/life.js';

// the printer (event sq_printer_jam_1)
export const sq_printer_jam_1 = {
  event: 'sq_printer_jam_1',
  scenes: [
    { t: 630, who: 'gabi', flag: 'path_printer_lie', a: 3, steps: [['elevOut'], ['prop', 'mail'], ['go', 'behind'], ['face', 1], ['say', 2], ['do', () => { TR.newPrinter = true; emote(CH.mueller, 'sweat', 2.5); }], ['note', 'trace.sq_printer_jam_1.delivery', 3], ['prop', null], ['wait', 3], ['go', 'elev'], ['elevIn']] },
  ],
  morning() {
    const pf = age('path_printer_fix');
    CH.mueller.hands = pf === 1 ? '#262a33' : pf === 2 ? '#6a707a' : null;
  },
};

// Markus prints elsewhere while the printer is "broken"
for (const entry of ROUTINE.markus) {
  const orig = entry[1];
  if (orig.toString().includes('printing')) entry[1] = c => has('path_printer_lie')
    ? run(c, [['elevOut'], ['prop', 'paper'], ['go', 'behind'], ['face', 1], ['pose', 'point'], ['say', 2], ['do', c2 => {
        const a = age('path_printer_lie'), n = ++TR.pile;
        note(a === 1 && n === 1 ? 'trace.sq_printer_jam_1.markus_first'
          : TR.newPrinter || a >= 4 ? 'trace.sq_printer_jam_1.markus_again'
          : 'trace.sq_printer_jam_1.markus_pile', c2.x, 2, 'markus');
      }], ['wait', 5], ['prop', 'phone'], ['go', 'elev'], ['elevIn']], 'print-elsewhere')
    : orig(c);
}
// the printer behaves since it has seen the manual, while there is one
export const jamPlain = printerJam;
setPrinterJam(function (c) {
  if (!has('path_printer_manual') || hooks.gonePieces?.().has('printer')) return jamPlain(c);
  W.printer = 'ok';
  run(c, [['pose', 'thumbs'], ['do', c2 => { if (!TR.seen.manual) { TR.seen.manual = true; note('trace.sq_printer_jam_1.manual_works', c2.x, 2, 'markus'); } }], ['wait', 1.5], ['go', 'elev'], ['elevIn']], 'printed');
});
