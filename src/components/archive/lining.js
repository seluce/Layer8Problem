/**
 * What the case of the achievements is made of in the pixel look: the weave of
 * its lining and the grain of its frame, as tiles of squares laid under the
 * colours in ArchiveView.svelte. Flat, the lining was a painted panel, and the
 * board of the colleagues beside it is made of something.
 *
 * The same tile every time, and `cell` page pixels to a square, as wide as the
 * case's own outline.
 */
const cell = 4;

/** A tile of `w` by `h` squares: every colour gets `n` specks of 1 to `long`. */
function tile(w, h, n, long, seed, colours) {
    let a = seed;
    const roll = (to) => { a = a * 48271 % 2147483647; return a % to; };
    const paths = colours.map(col => {
        let d = '';
        for (let i = 0; i < n; i++) {
            const len = 1 + roll(long);
            d += `M${roll(w - len + 1) * cell} ${roll(h) * cell}h${len * cell}v${cell}h-${len * cell}z`;
        }
        return `<path fill='${col}' d='${d}'/>`;
    });
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w * cell}' height='${h * cell}' shape-rendering='crispEdges'>${paths.join('')}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const WEAVE = tile(48, 40, 34, 2, 5, ['#3990a3', '#2a7c8f']);
export const GRAIN = tile(90, 2, 7, 12, 9, ['#d1964b']);
