/**
 * Where an arrow key leads among things that stand on shelves (8.1).
 *
 * Left and right leaf through the list and round its ends; up and down go to
 * whatever stands nearest there, because how many stand on a shelf depends on
 * the window. `order` is the list of keys, each on its button as data-slot.
 *
 * @returns {string|null} the key to go to, null for any other key press
 */
const DIR = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

export function leafTo(key, frame, order, current) {
    const dir = DIR[key], at = order.indexOf(current);
    if (!dir || at < 0) return null;
    if (dir[0]) return order[(at + dir[0] + order.length) % order.length];
    const mid = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    const slots = [...frame.querySelectorAll('[data-slot]')], from = mid(slots.find(el => el.dataset.slot === current));
    const far = (el) => { const [x, y] = mid(el); return Math.abs(y - from[1]) * 10 + Math.abs(x - from[0]); };
    const next = slots.filter(el => (mid(el)[1] - from[1]) * dir[1] > 8).sort((a, b) => far(a) - far(b))[0];
    return next?.dataset.slot ?? null;
}
