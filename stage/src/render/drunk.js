import { DRUNK } from '../core/drunk.js';
import { lrect } from '../art/furniture.js';

// Müller drunk: after the whisky with Bernd in the server room or the rum
// cake (the game's drunkEndTime, src/engine/engine_events.js). The classic
// look blurs the terminal, the one place it could show; the pixel look keeps
// the words sharp - the narrator reads them anyway - and makes the picture
// drunk instead: it sways and sees double, and Müller staggers and hiccups.
//
// `DRUNK.v` (core/drunk.js) is how drunk, 1 while he drinks and fading
// over the hour after (src/engine/engine_stage.js stageValues). `shake` is
// the game's screen shake setting, which is there for whoever gets seasick:
// without it the picture holds still, and Müller staggers all the same.
// Drawn only, off the clock, never rolled; the game sets the hooks
// (src/embed.js), so the seeded pages never see any of it.
export { DRUNK };
const drunk = () => DRUNK.v > 0.02;

/** How far Müller's figure leans off his feet: two slow waves. */
export function staggerX(c, t) {
  if (c.id !== 'mueller' || !drunk()) return 0;
  return Math.round((Math.sin(t * 2.2) * 1.3 + Math.sin(t * 0.73 + 1) * 1.8) * DRUNK.v);
}

/** How often he hiccups, and how long its bubbles rise. */
export const HICCUP = { every: 4.6, rise: 1.5 };
/** A hiccup: little bubbles out of his mouth, on the side he faces, and up
 *  past his ear. */
export function hiccup(c, t) {
  if (c.id !== 'mueller' || !drunk() || !c.head) return;
  const a = t % HICCUP.every;
  if (a > HICCUP.rise) return;
  const [x, y] = c.head, side = c.dir < 0 ? -1 : 1;
  for (let i = 0; i < 3; i++) {
    const k = (a - i * 0.2) / 1.1;
    if (k < 0 || k > 1) continue;
    const n = [3, 4, 3][i], bx = x + side * (8 + i * 3) + Math.round(Math.sin(k * 6 + i) * 1.5) - (side < 0 ? n : 0);
    const by = Math.round(y + 10 - k * 18), al = (0.95 * (1 - k)).toFixed(2), ring = `rgba(96,140,176,${al})`;
    lrect(bx, by, n, 1, ring); lrect(bx, by + n - 1, n, 1, ring); lrect(bx, by, 1, n, ring); lrect(bx + n - 1, by, 1, n, ring);
    lrect(bx + 1, by + 1, n - 2, n - 2, `rgba(214,236,250,${al})`); lrect(bx + 1, by + 1, 1, 1, `rgba(255,255,255,${al})`);
  }
}

let copy = null;
/** The whole picture sways a little, and a second one drifts beside it. */
export function swayPicture(ox, out, t) {
  if (!drunk() || !DRUNK.shake) return;
  const k = DRUNK.v, W = out.width, H = out.height;
  copy ??= document.createElement('canvas');
  if (copy.width !== W || copy.height !== H) { copy.width = W; copy.height = H; }
  const cx = copy.getContext('2d');
  cx.clearRect(0, 0, W, H); cx.drawImage(out, 0, 0);
  const s = W / 640, dx = Math.sin(t * 0.9) * 5 * s * k, dy = Math.sin(t * 0.6 + 1) * 3 * s * k, rot = Math.sin(t * 0.5) * 0.012 * k, zoom = 1 + 0.035 * k;
  ox.save(); ox.setTransform(1, 0, 0, 1, 0, 0);
  ox.fillStyle = '#0d1222'; ox.fillRect(0, 0, W, H);
  ox.translate(W / 2 + dx, H / 2 + dy); ox.rotate(rot); ox.scale(zoom, zoom);
  ox.drawImage(copy, -W / 2, -H / 2);
  const g = (7 + 4 * Math.sin(t * 1.3)) * s * k;
  ox.globalAlpha = 0.3 * k; ox.drawImage(copy, -W / 2 + g, -H / 2 + g * 0.25);
  ox.restore();
}
