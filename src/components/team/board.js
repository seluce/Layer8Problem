/**
 * The cork board of the colleagues (TeamView.svelte), as a drawing: the frame,
 * the cork and the threads. The noticeboard is the same one without them. The
 * photographs, the notes and the plate are elements on top of it.
 *
 * One board, two hands. In the pixel look it is painted in squares of `cell`
 * page pixels, in the classic one with round strokes at the screen's own
 * resolution. Both take their places from AT, so a thread always ends at the
 * pin it belongs to.
 *
 * Everything is measured in units of `u`: the board is ROWS of them high, and
 * as wide as the window lets it.
 */
export const ROWS = 176;
/** Where everybody hangs, as a share of the board: across and down. */
export const AT = {
    mueller: [0.5, 0.5],     wichtig: [0.5, 0.17],    kevin: [0.23, 0.205], chantal: [0.77, 0.205],
    egon:    [0.12, 0.5],    elster:  [0.88, 0.5],    markus: [0.263, 0.807], gabi:  [0.737, 0.807]
};
/** How crooked, in degrees. */
export const TILT = { mueller: -1, wichtig: 1.5, kevin: -3, chantal: 2.5, egon: 2, elster: -2, markus: 2, gabi: -2.5 };
/** A photograph is this wide, and its pin sits this far above its middle. */
export const PHOTO = 31, PIN = 17;
/** The narrowest board on which three photographs still hang side by side. */
export const NARROW = 118;

/** The unit for a board of this size. */
export const unitOf = (w, h) => Math.min(h / ROWS, w / NARROW);
/** The middle of a photograph, in page pixels - kept inside the frame. */
export function spotOf(id, w, h) {
    const u = unitOf(w, h), edge = (6 + PHOTO / 2 + 3) * u;
    return [Math.min(w - edge, Math.max(edge, AT[id][0] * w)), AT[id][1] * h];
}
const pinOf = (id, w, h) => { const [x, y] = spotOf(id, w, h); return [x, y - PIN * unitOf(w, h)]; };

/** The same cork every time: what hangs on it moves, the board does not. */
const seeded = (n) => {
    let a = n >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};

/** Honey and petrol. The first version was brown cork full of dark specks in a
 *  frame of dark wood, and it made a new window look like an old game. The case
 *  of the achievements has the same two the other way round (ArchiveView.svelte).
 *  Light cork carries no light thread: whatever is drawn on it is dark. */
export const CORK = { ground: '#e6bd80', light: '#eecb94', dark: '#dcb06f', deep: '#cf9e5c', under: '#d6a666', beside: '#deb274', ring: '#d2a46a', shade: '#cb9b60' };
export const FRAME = { face: '#2a788a', top: '#62b4be', left: '#3f92a2', foot: '#1a5262', brush: '#277283', lit: '#33859a', dim: '#246b7d' };

/** The threads: { from, to, kind, n } - how somebody stands with him, and, for
 *  whoever is chosen, their friends and the one who takes it badly. */
export const YARN = {
    good:   { col: '#1d7a3e', lit: '#5cc476' },
    bad:    { col: '#c02a26', lit: '#ea5a4e' },
    flat:   { col: '#2f3b63', lit: '#4a5da0', dash: true },
    friend: { col: '#2764bb', lit: '#5a98e4' },
    rival:  { col: '#8a2b78', lit: '#b55ba3', dash: true }
};
const SAG = { good: 5, bad: 0, flat: 7, friend: 13, rival: 9 };

/** `ring`: whether somebody has put a cup down on it. The noticeboard is the
 *  same board without threads and without the cup (BoardView.svelte). */
export function drawBoard(canvas, { w, h, cell, smooth, dpr = 1, threads, ring = true }) {
    const u = unitOf(w, h);
    if (smooth) return drawSmooth(canvas, w, h, u, dpr, threads, ring);
    const W = Math.floor(w / cell), H = Math.floor(h / cell), k = u / cell;
    canvas.width = W; canvas.height = H;
    const c = canvas.getContext('2d'), r = seeded(11);
    const box = (x, y, bw, bh, col) => { c.fillStyle = col; c.fillRect(Math.floor(x), Math.floor(y), Math.floor(bw), Math.floor(bh)); };

    box(0, 0, W, H, '#14141f');
    box(1, 1, W - 2, H - 2, FRAME.face); box(1, 1, W - 2, 1, FRAME.top); box(1, 2, 1, H - 4, FRAME.left); box(1, H - 2, W - 2, 1, FRAME.foot);
    for (let i = 0; i < W * 0.4; i++) box(2 + r() * (W - 14), r() < 0.5 ? 2 + r() * 3 : H - 5 + r() * 2, 5 + r() * 9, 1, FRAME.brush);
    box(6, 6, W - 12, H - 12, '#14141f'); box(7, 7, W - 14, H - 14, CORK.ground);
    for (let i = 0; i < W * H / 13; i++) {
        const q = r(), tone = r();
        box(7 + r() * (W - 16), 7 + r() * (H - 14), q < 0.12 ? 2 : 1, 1, tone < 0.58 ? CORK.light : tone < 0.88 ? CORK.dark : CORK.deep);
    }
    box(7, 7, W - 14, 2, CORK.under); box(7, 9, 2, H - 18, CORK.beside);
    // somebody put their coffee down here, back when it lay on a table
    const [rx, ry] = [0.635 * W, 0.375 * H];
    for (let i = 0; ring && i < 200; i++) {
        const t = i / 100 * Math.PI, q = (9 + (i % 7 === 0 ? 1 : 0)) * k;
        if (i <= 120 || i >= 138) box(rx + Math.cos(t) * q, ry + Math.sin(t) * q * 0.95, 1, 1, CORK.ring);
    }

    const line = (a, b, sag, { col, lit, dash }) => {
        const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 1.3), pts = [];
        for (let i = 0; i <= n; i++) {
            const t = i / n;
            pts.push([Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t + Math.sin(Math.PI * t) * sag), i]);
        }
        const on = pts.filter(p => !dash || p[2] % 6 < 4);
        for (const p of on) box(p[0] + 1, p[1] + 2, 1, 1, CORK.shade);
        for (const p of on) box(p[0], p[1], 1, 1, p[2] % 3 === 0 ? lit : col);
    };
    const pin = (id) => pinOf(id, w, h).map(v => v / cell);
    for (const { from, to, kind, n = 1, sag = SAG[kind] } of threads) {
        const a = pin(from), b = pin(to);
        for (let i = 0; i < n; i++) {
            // what is taut lies side by side, what hangs hangs a little lower each
            const off = kind === 'bad' ? i : 0;
            line([a[0], a[1] + off], [b[0], b[1] + off * 2], kind === 'bad' ? (i ? 2 : 0) : (sag + i * 3) * k, YARN[kind]);
        }
    }
}

function drawSmooth(canvas, w, h, u, dpr, threads, ring) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const c = canvas.getContext('2d'), r = seeded(11);
    c.scale(dpr, dpr);
    const rim = 6 * u, round = (x, y, bw, bh, rad) => { c.beginPath(); c.roundRect(x, y, bw, bh, rad); };

    const paint = c.createLinearGradient(0, 0, w, h);
    paint.addColorStop(0, FRAME.lit); paint.addColorStop(0.5, FRAME.face); paint.addColorStop(1, FRAME.dim);
    c.fillStyle = paint; round(0, 0, w, h, 10); c.fill();
    // the light on its upper edge
    c.strokeStyle = FRAME.top; c.lineWidth = 1.5; c.globalAlpha = 0.7; c.beginPath(); c.moveTo(10, 1); c.lineTo(w - 10, 1); c.stroke(); c.globalAlpha = 1;

    c.fillStyle = CORK.ground; round(rim, rim, w - 2 * rim, h - 2 * rim, 3); c.fill();
    c.save(); round(rim, rim, w - 2 * rim, h - 2 * rim, 3); c.clip();
    for (let i = 0; i < w * h / 55; i++) {
        const t = r();
        c.fillStyle = t < 0.4 ? 'rgba(200,136,66,.2)' : t < 0.78 ? 'rgba(252,222,168,.3)' : t < 0.95 ? 'rgba(190,120,54,.2)' : 'rgba(166,96,42,.3)';
        c.beginPath(); c.ellipse(r() * w, r() * h, 0.7 + r() * 1.9, 0.5 + r() * 1.1, r() * 3.2, 0, 7); c.fill();
    }
    // the frame throws its shadow onto the cork, and somebody put a cup down
    c.shadowColor = 'rgba(124,62,20,.55)'; c.shadowBlur = 14; c.shadowOffsetY = 4 * dpr;
    c.strokeStyle = FRAME.dim; c.lineWidth = 4; round(rim - 2, rim - 2, w - 2 * rim + 4, h - 2 * rim + 4, 4); c.stroke();
    c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(164,94,36,.4)'; c.lineWidth = 0.9 * u;
    if (ring) { c.beginPath(); c.arc(0.635 * w, 0.375 * h, 9 * u, 2.5, 8.3); c.stroke(); }
    c.restore();

    const line = (a, b, sag, { col, lit, dash }) => {
        const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag * 2];
        const path = () => { c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...mid, ...b); };
        c.lineCap = 'round';
        c.setLineDash(dash ? [7, 7] : []);
        c.shadowColor = 'rgba(124,62,22,.5)'; c.shadowBlur = 3 * dpr; c.shadowOffsetX = 1.5 * dpr; c.shadowOffsetY = 3.5 * dpr;
        c.strokeStyle = col; c.lineWidth = 2.8; path(); c.stroke();
        c.shadowColor = 'transparent';
        // the twist of the yarn
        c.setLineDash(dash ? [3, 11] : [3, 4]); c.strokeStyle = lit; c.lineWidth = 1.1; path(); c.stroke();
        c.setLineDash([]);
    };
    for (const { from, to, kind, n = 1, sag = SAG[kind] } of threads) {
        const a = pinOf(from, w, h), b = pinOf(to, w, h);
        for (let i = 0; i < n; i++) {
            const off = kind === 'bad' ? i * 0.9 * u : 0;
            line([a[0], a[1] + off], [b[0], b[1] + off * 2], kind === 'bad' ? i * u : (sag + i * 3) * u, YARN[kind]);
        }
    }
}
