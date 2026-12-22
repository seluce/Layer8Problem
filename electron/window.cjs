// The window's sizes, and what the player chose (8.0).
//
// Up to 7.2 there was full screen or a window of 1366 by 768, and every start
// began in full screen again. A stream or a screen share wants a window of a
// known size - 1280 by 720 goes through Discord without being scaled - so the
// display settings offer a few, and the choice is kept in window.json beside
// the save. Beside it and not in it: the save travels to the player's other
// machines, and a window that fits the desktop does not fit the laptop.
//
// A size is meant in the pixels of the screen, because that is what a stream
// or a recording gets. Electron counts in points: on a screen scaled to 150 %
// a window of 1920 points is 2880 pixels wide. So every size goes through the
// screen's scale (`place`), and a window that comes out narrower than the
// layout was made for is drawn smaller instead of falling into the phone's.
//
// Offered is what the screen has room for beside its taskbar. Its own full
// size is not among them: a window that large has its title bar outside, and
// full screen is the same picture without one.
//
// `screen` is Electron's Display: workArea and size in points, scaleFactor.
//
// Pure, no Electron in here: week-flow.test.mjs loads this file as it is.
const SIZES = { '1280x720': [1280, 720], '1600x900': [1600, 900], '1920x1080': [1920, 1080], '2560x1440': [2560, 1440] };
const SMALLEST = '1280x720';
const FULL = 'full', WINDOW = 'window';

// Electron rounds the points, so 2560 pixels at 150 % come back as 2560.5: a
// screen has an even number of them.
const pixels = ({ width, height }, scale) => [width, height].map(v => Math.round(v * scale / 2) * 2);

/** The sizes this screen has room for, the largest first. The smallest is
 *  always there. */
const fitting = ({ workArea, size, scaleFactor = 1 }) => {
    const [w, h] = pixels(workArea, scaleFactor), [, all] = pixels(size, scaleFactor);
    return Object.keys(SIZES).filter(k => k === SMALLEST || (SIZES[k][0] <= w && SIZES[k][1] <= h && SIZES[k][1] < all)).reverse();
};

/** What full screen is on this screen, in its own pixels. */
const whole = ({ size, scaleFactor = 1 }) => pixels(size, scaleFactor).join('x');

/** The size a window gets here: the chosen one, or the largest there is room
 *  for. That is the one to recommend, so it is what somebody gets who never
 *  chose - Full HD on a WQHD screen - and what a size chosen at the desk
 *  becomes on the laptop. The choice itself stays. */
const sizeOn = (screen, size) => {
    const there = fitting(screen);
    return there.includes(size) ? size : there[0];
};

/** The window for a size, in points. */
const place = (screen, size) => {
    const [w, h] = SIZES[sizeOn(screen, size)], scale = screen.scaleFactor || 1;
    return { width: Math.round(w / scale), height: Math.round(h / scale) };
};

/** How large the page is drawn: 1, or less where it would have fewer points
 *  than the smallest window it was laid out for. Full HD at 200 % is 960. */
const zoomOn = (screen, { full, size }) => Math.min(1, (full ? screen.size : place(screen, size)).width / SIZES[SMALLEST][0]);

/** What window.json says, or full screen where it says nothing usable. */
function parse(text) {
    let got = null;
    try { got = JSON.parse(text); } catch { /* no file yet, or half of one */ }
    return { full: got?.full !== false, size: Object.hasOwn(SIZES, got?.size) ? got.size : null };
}

/** The choice after the page asked for `want`: 'full', 'window', a size, or
 *  'toggle'. Anything else changes nothing. */
function choose(now, want) {
    if (want === 'toggle') return { ...now, full: !now.full };
    if (want === FULL || want === WINDOW) return { ...now, full: want === FULL };
    if (Object.hasOwn(SIZES, want)) return { full: false, size: want };
    return now;
}

module.exports = { SIZES, FULL, fitting, whole, sizeOn, place, zoomOn, parse, choose };
