// The window's sizes, and what the player chose (8.0).
//
// Up to 7.2 there was full screen or a window of 1366 by 768, and every start
// began in full screen again. A stream or a screen share wants a window of a
// known size - 1280 by 720 goes through Discord without being scaled - so the
// display settings offer a few, and the choice is kept in window.json beside
// the save. Beside it and not in it: the save travels to the player's other
// machines, and a window that fits the desktop does not fit the laptop.
//
// Pure, no Electron in here: week-flow.test.mjs loads this file as it is.
const SIZES = { '1280x720': [1280, 720], '1600x900': [1600, 900], '1920x1080': [1920, 1080], '2560x1440': [2560, 1440] };
const SMALLEST = '1280x720';
const FULL = 'full';

/** The sizes that fit a screen's work area. The smallest is always there. */
const fitting = (area) => Object.keys(SIZES).filter(k => k === SMALLEST || (SIZES[k][0] <= area.width && SIZES[k][1] <= area.height));

/** What window.json says, or full screen where it says nothing usable. */
function parse(text) {
    let got = null;
    try { got = JSON.parse(text); } catch { /* no file yet, or half of one */ }
    return { full: got?.full !== false, size: Object.hasOwn(SIZES, got?.size) ? got.size : SMALLEST };
}

/** The choice after the page asked for `want`: 'full', a size, or 'toggle'.
 *  Anything else changes nothing. */
function choose(now, want) {
    if (want === 'toggle') return { ...now, full: !now.full };
    if (want === FULL) return { ...now, full: true };
    if (Object.hasOwn(SIZES, want)) return { full: false, size: want };
    return now;
}

module.exports = { SIZES, FULL, fitting, parse, choose };
