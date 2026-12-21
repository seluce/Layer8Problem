// The drawing surface the benches give the stage instead of a canvas: every
// call does nothing, and the few the drawing code reads an answer from give
// one. It was a Proxy in front of each bench's context, which ran a regular
// expression on every property read and every write - a tenth of a bench's
// time. Here a name is looked up once and then stands on the object itself,
// and what a bench brings of its own (a fillRect that counts) stands there
// from the start.
const noop = () => {};
const grad = { addColorStop: noop };
const made = (k, width) => (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) })
  : /Gradient|Pattern/.test(String(k)) ? () => grad : k === 'measureText' ? () => ({ width }) : noop);
/** A 2D context whose calls do nothing: `own` first (a fillRect that counts),
 *  then whatever is asked for, made on the first question; `width` is what
 *  measureText says of any text. */
export function fakeContext(own = {}, { width = 10 } = {}) {
  const behind = new Proxy({}, {
    get: (o, k, me) => {
      if (k in o) return o[k];
      const v = made(k, width);
      Object.defineProperty(me, k, { value: v, writable: true, configurable: true, enumerable: true });
      return v;
    },
  });
  return Object.setPrototypeOf(own, behind);
}
