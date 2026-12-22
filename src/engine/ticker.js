/**
 * How a headline runs along its strip (components/TerminalHeader.svelte).
 *
 * Up to 7.2.2 the run was one animation over a time worked out from the
 * number of characters. The speed that came out of it - 118 px a second in
 * the pixel look - lay just beside a whole pixel per picture, so the letters
 * stood between two pixels most of the time: a third of the bright pixels
 * went half-tone and back twice a second. That flicker, more than the speed,
 * was what made it hard to read. Now the run goes in steps of one pixel of
 * the SCREEN, at a speed that is a whole number of them per picture at 60 Hz.
 *
 * And the speed follows the letters: `CHARS_PER_SEC` of the font that is on
 * screen, measured, whatever the look, the zoom or the phone make of it.
 */
export const CHARS_PER_SEC = 8;

/** Whoever asked their system for less motion gets pages instead of a run:
 *  the text stands, and jumps on by most of the strip, so the last words of
 *  one page are the first of the next. `inset` keeps the first word clear of
 *  the edge the headline fades out at. */
export const PAGE = { share: 0.85, charsPerSec: 14, extraMs: 1200, inset: 24 };

/** The clock that takes a headline down when nothing has run it to its end
 *  (no strip on screen, a pointer left resting on it). */
export const NEWS_MAX_MS = 180000;

/**
 * @param left   where the strip begins on the page, in CSS pixels: on a scaled
 *               screen it begins between two pixels, and the text must not
 * @param strip  the strip's width in CSS pixels
 * @param width  the text's width in CSS pixels
 * @param chars  how many characters that is
 * @param dpr    screen pixels per CSS pixel
 * @param still  no running, pages
 * @returns      where the text begins and ends (CSS pixels), in how many
 *               steps, over how long, and `lead`: half a step, so that a
 *               picture is never taken on the edge between two of them
 */
export function tickerRun({ left = 0, strip, width, chars, dpr = 1, still = false }) {
    const perChar = width / Math.max(1, chars);
    if (still) {
        const page = strip * PAGE.share;
        const steps = Math.max(1, Math.ceil((width + 2 * PAGE.inset - strip) / page) + 1);
        const pageMs = PAGE.extraMs + strip / perChar / PAGE.charsPerSec * 1000;
        return { from: PAGE.inset, to: PAGE.inset - steps * page, steps, ms: steps * pageMs, lead: 0 };
    }
    // whole screen pixels per picture at 60 Hz; the slower one when in doubt
    const pace = Math.max(1, Math.ceil(CHARS_PER_SEC * perChar * dpr / 60 - 0.5));
    const steps = Math.round((strip + width) * dpr);
    const from = Math.round((left + strip) * dpr) / dpr - left;
    const ms = steps / (60 * pace) * 1000;
    return { from, to: from - steps / dpr, steps, ms, lead: ms / steps / 2 };
}
