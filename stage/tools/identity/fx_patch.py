"""Randomness that only decorates (particles, the camera's drift) draws from its own
generator, fx(), so the simulation's stream does not depend on what is drawn.

The same rewrite is applied to the prototype pages for the identity check: if old
and new still agree after it, the modules equal the prototype except for this.
"""
import re
FX_SEED = 0x5EED
# lines whose Math.random() calls become fx(): matched by their start, after indentation
LINES = [
    'function spawn(p) {', 'export function spawn(p) {',
    'for (let i = 0; i < n; i++) spawn({ kind: \'spark\'',
    'function puff(c) {', 'export function puff(c) {',
    'if (motes.length < 50) motes.push(',
    'this.pan = 8 + Math.random() * 5;',
    "const busyRooms = ['kitchen', 'corridor', 'it'].map(",
    'if (Math.random() < 0.18) { cut(',
    'setCam(cx[0] + 30 * (Math.random() < 0.5 ? -1 : 1)',
    "if (CH.kevin.pose === 'tinker' && W.cables && ROOM(CH.kevin.x) === 'kitchen') { nextSpark -= dt;",
    'if (W.smoke > 0) { nextSmoke -= dt;',
    'if (W.smell > 0) { nextSmell -= dt;',
]
EXPECTED = 11  # in one page: spawn, sparks, puff, motes, four camera lines, three emitters


def rewrite(src, expected=EXPECTED):
    out, hits = [], 0
    for line in src.split('\n'):
        body = line.lstrip()
        if any(body.startswith(p) for p in LINES):
            hits += 1
            line = line.replace('Math.random()', 'fx()')
        out.append(line)
    assert hits == expected, f'fx_patch: {hits} lines matched, expected {expected}'
    return '\n'.join(out)


FX_JS = ('const fx = (() => { let a = %d; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; '
         'let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; '
         'return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();' % FX_SEED)
