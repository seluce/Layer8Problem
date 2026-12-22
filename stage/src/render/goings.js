import { tx } from '../core/text.js';
import { CORNER, GOINGS, GREEN, PILE, VAN, goingPeople } from '../sim/goings.js';
import { INK } from '../art/sprites.js';
import { SITE_THINGS } from '../art/site.js';
import { depthOf, drawChar, drawEmote, inFront } from '../art/figures.js';
import { lrect } from '../art/furniture.js';
import { drawPigeon } from './moments.js';

// The pictures of what goes on in the house between two scenes
// (sim/goings.js): the parcel van, the parcels where they lie, the boss's
// golf ball, Egon's pigeons on the roof, and the people of its own. The game hands this to the house's
// painter as hooks.goingItems (src/embed.js), drawn among the furniture of
// each floor like a scene's things.

/** One parcel standing on the floor, its feet at x, y. */
export function drawParcel(x, y, k = 0) {
  const w = [10, 8, 9][k % 3], h = [7, 6, 8][k % 3];
  lrect(x, y - h, w, h, INK); lrect(x + 1, y - h + 1, w - 2, h - 2, k % 2 ? '#c08a52' : '#b57f48');
  lrect(x + Math.floor(w / 2) - 1, y - h + 1, 2, h - 2, '#e9dcc0'); lrect(x + w - 4, y - 3, 2, 1, '#f4f4ef');
}
/** A few of them, the lower ones wider, stacked. */
export function drawPile(x, y, n) {
  const rows = [[0, 0], [11, 0], [4, -7], [1, -14], [12, -7], [7, -13]];
  for (let i = 0; i < Math.min(n, rows.length); i++) drawParcel(x + rows[i][0], y + rows[i][1], i);
}
/** The golf ball, rolling or lying on the mat. */
const drawBall = x => { const bx = Math.round(x); lrect(bx, GREEN.y - 1, 2, 2, '#f4f4ef'); lrect(bx + 1, GREEN.y, 1, 1, '#c9cfd6'); };

export function goingItems(floor, t) {
  const items = [];
  if (floor === 'eg') {
    const post = GOINGS.post;
    if (post) items.push([VAN.y + 0.1, () => SITE_THINGS.van({ y: VAN.y, dir: 1, col: '#f4f4ef', stripe: '#3b6fb0', ink: '#2c4a7a', label: tx('sign.parcels'), turn: post.van.step === 'stand' || post.van.step === 'wait' ? 0 : post.van.x / 4 }, Math.round(post.van.x), t)]);
    if (GOINGS.pile > 0) items.push([PILE.y, () => drawPile(PILE.x, PILE.y, GOINGS.pile)]);
    if (GOINGS.corner > 0) items.push([CORNER.y, () => drawPile(CORNER.x, CORNER.y, GOINGS.corner)]);
  }
  for (const d of GOINGS.dropped) if (d.floor === floor) items.push([d.y, () => drawParcel(d.x, d.y, d.x)]);
  const golf = GOINGS.golf;
  if (floor === 'og5' && golf) {
    for (const x of golf.lying) items.push([GREEN.y + 1, () => drawBall(x)]);
    if (golf.ball && !golf.ball.sunk) items.push([GREEN.y + 1, () => drawBall(golf.ball.x)]);
  }
  const feed = GOINGS.feed;
  if (floor === 'roof' && feed) {
    for (const c of feed.crumbs) items.push([c.y, () => lrect(c.x, c.y, 2, 1, '#f1e4b6')]);
    feed.birds.forEach((b, i) => {
      if (b.t < 0) return;
      const x = Math.round(b.x), y = Math.round(b.y), up = Math.round(b.up), flying = up > 0;
      items.push([b.y + 0.3, () => {
        // its shadow on the deck while it is in the air
        if (flying) lrect(x - 2, y, 5, 1, `rgba(20,24,32,${Math.max(0.05, 0.3 - up / 300).toFixed(2)})`);
        drawPigeon(x, y - up, b.dir, flying ? Math.floor(t * 10 + i) % 2 + 1 : 0, b.st === 'peck' && Math.floor(t * 4 + i) % 2 === 0);
      }]);
    });
  }
  for (const p of goingPeople()) if (p.floor === floor) items.push([depthOf(p) + inFront(p), () => drawChar(p, t)], [998, () => { if (p.emote && p.head) drawEmote(p.head[0], p.head[1], p.emote, p.emoteAge); }]);
  return items;
}
