"""Build the seeded test pages: old_* from the prototype, new_* from the module build.

new_* exposes every module's exports as window globals (live getters), so the
harness can drive both builds with the same code.
"""
import re
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import fx_patch
ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = ROOT / 'tools' / 'identity'
SHIM = ('<script>(() => { const s0 = +new URLSearchParams(location.hash.slice(1)).get("seed"); if (!s0) return; '
        'window.requestAnimationFrame = () => 0; let a = s0 >>> 0; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; '
        'let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; '
        'return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();</script>')
layers = [l.strip() for l in (ROOT / 'tools' / 'layers.txt').read_text().split('\n') if l.strip() and not l.startswith('#')]
imports = '\n'.join(f"import * as m{i} from '../../{p}';" for i, p in enumerate(layers))
expose = ('<script type="module">\n' + imports + '\nfor (const ns of [' + ', '.join(f'm{i}' for i in range(len(layers))) + ']) '
          'for (const k of Object.keys(ns)) { try { Object.defineProperty(window, k, { get: () => ns[k], configurable: true }); } catch (err) {} }\n</script>')
MACHINE_ENGLISH = [("text3(lx, 'LEER',", "text3(lx, 'FILL',"), ("'OFFEN ' + ", "'OPEN ' + ")]


# The walk (PLAN.md, „Der Gang“) is the first change to the EVERYDAY picture
# that is meant: the prototype's legs ran backwards and by the clock. So that
# ?px goes on holding everything else, the prototype gets the same walk, and
# gets it by reading the modules, never from a copy kept here: a later change
# to the walk reaches the old pages the next time they are built.
def cut(src, start, end, keep_end=False):
    a = src.index(start); b = src.index(end, a + len(start))
    return src[a:b + (len(end) if keep_end else 0)]
def bare(text):
    return '\n'.join(l[7:] if l.startswith('export ') else l for l in text.split('\n') if not l.startswith('import '))
SPRITES = (ROOT / 'src/art/sprites.js').read_text()
FIGURES = (ROOT / 'src/art/figures.js').read_text()
LOOP = (ROOT / 'src/sim/loop.js').read_text()
STRIDE = bare((ROOT / 'src/core/stride.js').read_text())
line = lambda src, start: cut(src, start, '\n')
WALK_DEFS = bare(cut(FIGURES, '/** Which of the sixteen walk frames', 'export function armsFor'))
DOG_DEFS = bare(cut(FIGURES, '/** Which pair of legs the dog has in the air', 'export function drawDog'))
WALK_PORT = [
    # the sixteen frames, and what reads them
    (lambda old: cut(old, 'const LEGS = {', '\n};\n', True), bare(cut(SPRITES, 'export const LEGS = {', '\n};\n', True))),
    ("const WALK = ['w0', 'w1', 'w2', 'w3'];\n", bare(line(SPRITES, 'export const WALK = ')) + '\n' + STRIDE + '\n' + WALK_DEFS),
    # the frame by the ground covered, the feet on the ground, the body sinking
    # (a played scene's treadmill steps on the spot; nobody treads in the
    # everyday picture, so the prototype takes the walk without it)
    ("  const frame = Math.floor(c.walkT * 8) % 4;\n", re.sub(r'treads \? [^:]+ : ', '', line(FIGURES, '  const frame = ')) + '\n'),
    ("  const Y = y - Math.round(c.lift || 0) + Math.round(c.bob) + (moving && frame % 2 ? -1 : 0);\n", line(FIGURES, '  const feet = y - ') + '\n'),
    ("c.pose === 'kick' ? LEGS.w2 : LEGS.stand, pal, x - 7, Y - 11);", "c.pose === 'kick' ? LEGS.kick : LEGS.stand, pal, x - 7, feet - 11);"),
    (lambda old: line(old, '  if (c.keys) {'), line(FIGURES, '  if (c.keys) {')),
    # the dog
    ("function drawDog(c, t) {\n", DOG_DEFS + "function drawDog(c, t) {\n"),
    ("st = Math.floor(c.walkT * 10) % 2, wag =", "st = dogStep(c), wag ="),
    (lambda old: line(old, '    const legs = moving ? '), line(FIGURES, '    const legs = moving ? ')),
    # the count, where the figure steps
    ("    if (d <= st) { c.x = p.x; c.y = p.y; c.path.shift(); if (!c.path.length && c.arrive) { const f = c.arrive; c.arrive = null; f(); } }\n    else { c.x += dx / d * st; c.y += dy / d * st; }\n    c.walkT += dt;\n  } else c.walkT = 0;\n",
     cut(LOOP, '    const fromX = c.x, fromY = c.y;\n', '  } else { c.walkT = 0; endStride(c); }\n', True)),
]
# The telephone on the two desks (PLAN.md, „Müllers Platz“) is the second:
# every desk of the house has one since the calls pool is staged, and the
# golden stapler moved onto the radio to leave it the room. Read from the
# modules like the walk. The recorded days never open a scene (scene.test
# holds that), so in the everyday picture no handset is off its set and no
# lamp is on: the two things only a scene can do are ported as "never".
LIVE = (ROOT / 'src/render/live.js').read_text()
FURNITURE = (ROOT / 'src/art/furniture.js').read_text()
PHONE_CALL = line(LIVE, "  if (!(d.owner === 'kevin' && W.pizza)) deskPhone(")
assert 'handsetUp(d), phoneLamp(d, t)' in PHONE_CALL
PHONE_DEFS = bare(line(FIGURES, 'export const HANDSET = ') + '\n' + line(FURNITURE, 'export const PHONE_AT = ') + '\n' + cut(FURNITURE, 'export function deskPhone(', '\n}\n', True))
assert PHONE_DEFS.count('lrect(') == 5
DESK_PORT = [
    ("function drawDesk(d, t) {\n", PHONE_DEFS.replace('lrect(', 'rect(') + "function drawDesk(d, t) {\n"),
    ("  rect(x + 8, y - 16, 9, 1, '#d6dadd');\n  if (d.owner === 'kevin') {\n", "  rect(x + 8, y - 16, 9, 1, '#d6dadd');\n" + PHONE_CALL.replace('handsetUp(d), phoneLamp(d, t)', 'false, false') + "\n  if (d.owner === 'kevin') {\n"),
    # what Müller has found is kept under the game's item ids (W.items)
    ("  found: { board: false, intranet: false }, items: { stapler: false, mixtape: false, catpic: false },\n",
     line((ROOT / 'src/sim/state.js').read_text(), '  found: { board: false, intranet: false }, items: ') + '\n'),
]
# The stapler's line went with the other trophies into src/art/trophies.js
# (Block B1), at the same place, and the world keeps them under the game's
# item ids, which the prototype gets above so the two worlds compare. Only
# the game hands the stage a backpack, so on a seeded page nobody holds
# anything, and the prototype's three drawing lines, reading the old names,
# draw nothing either.
# The walk-ons on their rounds (PLAN.md, „Der Alltag im Haus“) are the third,
# and the first that is NOT ported: the courier in the door of the IT floor is
# a new picture, there is nothing of it in the prototype to hold it against.
# On a seeded page they stay outside instead (SEEDED in src/main.js, read off
# the same hash key as the shim above), so ?px goes on comparing the everyday
# picture without them. What they must not do to the simulation is held where
# it can be: the golden record runs with them (tools/bench/run-day.mjs).
# The body (PLAN.md, „Rumpf und Arme“) is the sixth: an arm in two pieces
# with an elbow, long enough to reach past the hip, lit where it lies on the
# body; the torso with a waist. Read from the modules like the walk, and the
# whole table of poses with it, so the swing of the walk comes along. The
# prototype knows no gestures, so poseOf and heldBy are its pose and its prop.
ARM_DEFS = bare(line(FIGURES, 'export const poseOf = ') + '\n' + line(FIGURES, 'export const PRESSED = ') + '\n' + line(FIGURES, 'export const heldBy = ') + '\n'
                + cut(FIGURES, 'export function armsFor(c, t, moving) {', '\n}\n', True) + '\n'
                + cut(FIGURES, '// ---------- the arm ----------', 'export function prop(kind, hx, hy, skin) {'))
assert ARM_DEFS.count('function arm(') == 1 and 'function cutTorso(' in ARM_DEFS
BODY_PORT = [
    (lambda old: cut(old, 'function armsFor(c, t, moving) {', '\n}\n', True) + '\n' + cut(old, 'function arm(sx, sy, hx, hy, col, skin) {', '\n}\n', True), ARM_DEFS),
    ("  if (arms.back) arm(x - 2, U - 19, x - 2 + arms.back[0], U - 19 + arms.back[1], pal.armF, hand);\n",
     cut(FIGURES, '  const near = x + SHOULDER.near', '  if (HAIRBACK[c.id])')),
    ("  } else grid(moving ? LEGS[WALK[frame]] : c.pose === 'kick' ? LEGS.kick : LEGS.stand, pal, x - 7, feet - 11);\n  grid(TORSO[c.id], pal, x - 5, U - 21);\n",
     '  }\n' + cut(FIGURES, '  const legs = c.sit ? null', "  if (c.id === 'chantal' && !c.sit) grid(SKIRT")),
    ("    const hx = x + 2 + arms.front[0], hy = U - 19 + arms.front[1];\n    arm(x + 2, U - 19, hx, hy, pal.arm, hand);\n",
     cut(FIGURES, '    const hx = near + arms.front[0]', '    const inHand = ')),
]
# The ways round what stands (PLAN.md, „Wege um Möbel“) are the fifth: the
# prototype walked straight through the printer, the water cooler and the
# desks. Read from the modules like the walk: the blocks and the planner go in
# ahead of the stepper, and the stepper asks before each stretch.
WAYS_DEFS = bare((ROOT / 'src/sim/blocks.js').read_text()) + '\n' + bare((ROOT / 'src/sim/ways.js').read_text())
WAYS_ASK = line(LOOP, "    if (!c.path[0].way) onWay(c, 'og2');")
WAYS_PORT = [
    ("function stepChar(c, dt) {\n  if (c.path.length) {\n", WAYS_DEFS + "\nfunction stepChar(c, dt) {\n  if (c.path.length) {\n" + WAYS_ASK + '\n'),
]
# The kitchen's standing table (PLAN.md, „Der Stehtisch“) is the sixth: the
# prototype's `ktable` was a spot in the middle of the kitchen floor, where the
# table stands now (its blocks come with WAYS_DEFS); the place is its end. The
# table is drawn among the IT floor's people after the desks, read from the
# modules like the telephone. A trace that replaces it needs a flag no
# recorded day sets before it is drawn, so the old page draws it always.
STATE = (ROOT / 'src/sim/state.js').read_text()
TABLE_DEFS = bare(line(STATE, 'export const KTABLE = ') + '\n' + cut(FURNITURE, 'export const TABLE_LOOK = ', '\n}\n', True)).replace('lrect(', 'rect(')
assert TABLE_DEFS.count('rect(') == 9, TABLE_DEFS.count('rect(')
DESK_ITEMS = "for (const d of DESKS) { items.push([d.y - 0.5, () => chair(d.x, d.y, 1)]); items.push([d.y + 0.5, () => drawDesk(d, t)]); }"
TABLE_PORT = [
    ("ktable: [150, 140],", "ktable: [168, 136],"),
    ("function drawDesk(d, t) {\n", TABLE_DEFS + "\nfunction drawDesk(d, t) {\n"),
    (DESK_ITEMS, DESK_ITEMS + "\n  items.push([KTABLE.y + 0.5, () => standTable(KTABLE.x, KTABLE.y)]);"),
]
# The corner bench under the kitchen window and Gabi's cake (PLAN.md, „Die
# Eckbank“) are the seventh: the bench is drawn among the IT floor's people
# like the table, the cake on the table's top from the minute she puts it
# down, which the gag `cake` now keeps in W.cake (it was a 1 nothing read);
# she puts it down facing the table, which since the sixth is on her left.
BENCH_DEFS = bare(line(STATE, 'export const KBENCH = ') + '\n' + cut(FURNITURE, 'export const BENCH_LOOK = ', '\nexport const ITEM_DRAW = {')).replace('lrect(', 'rect(')
assert BENCH_DEFS.count('rect(') == 29, BENCH_DEFS.count('rect(')
TABLE_ITEM = "  items.push([KTABLE.y + 0.5, () => standTable(KTABLE.x, KTABLE.y)]);"
BENCH_PORT = [
    ("function drawDesk(d, t) {\n", BENCH_DEFS + "\nfunction drawDesk(d, t) {\n"),
    (TABLE_ITEM, TABLE_ITEM + "\n  if (W.cake) items.push([KTABLE.y + 0.6, () => tableCake(KTABLE.x, KTABLE.y - TABLE_LEGS - 4)]);"
        "\n  for (const b of KBENCH) items.push([b.y + 0.5, () => (b.k === 'cornerbench' ? cornerBench : benchArm)(b.x, b.y)]);"),
    ("['go', 'ktable'], ['face', 1], ['pose', 'idle'], ['do', () => { W.cake = 1;", "['go', 'ktable'], ['face', -1], ['pose', 'idle'], ['do', () => { W.cake = env.time;"),
]
# The face (PLAN.md, „Mimik“) is the eighth: what a figure's face shows,
# read off its bubble, its pose and its red skin, which the prototype's
# figures carry too. Read from the modules like the walk: the faces go in
# ahead of the figure, the blink becomes the face's last step, and Markus
# keeps his grin only while he wears no face.
FACE_DEFS = bare(cut(FIGURES, '// ---------- the face ----------', 'export function drawChar(c, t) {'))
assert FACE_DEFS.count('function face(') == 1 and FACE_DEFS.count('put(') == 2, FACE_DEFS.count('put(')
FACE_PORT = [
    ("function drawChar(c, t) {\n", FACE_DEFS + "function drawChar(c, t) {\n"),
    (lambda old: line(old, "  if (c.id === 'markus'"), line(FIGURES, "  if (c.id === 'markus'")),
    ("  if (c.blink > 0 || c.pose === 'sleep') for (const ex of [8, 11]) put(hl + ex, ht + 6, 1, 1, skin);\n", "  face(c, hl, ht, pal, skin);\n"),
]
# The five-column M and W, the line under FINGER WEG as long as it now is, and
# DOOM and PROBLEM a pixel to the left so that they fit their signs.
ROOMS = (ROOT / 'src/art/rooms.js').read_text()
SIGN_PORT = [
    ("    if (ch === ' ') { cx += 3; continue; }\n", "    if (ch === ' ') { cx += 3; continue; }\n" + line(ROOMS, "    if (WIDE[ch]) {") + '\n'),
    ("function text3(ctx, s, x, y, col) {\n", bare(line(ROOMS, 'export const WIDE = ')) + "\nfunction text3(ctx, s, x, y, col) {\n"),
    ("R(538, 86, 38, 1, '#d94141');", "R(538, 86, 40, 1, '#d94141');"),
    ("text3(lx, 'DOOM', X + 1,", "text3(lx, 'DOOM', X,"),
    ("text3(lx, 'PROBLEM', 401,", "text3(lx, 'PROBLEM', 400,"),
]
def port_walk(old, name):
    for a, b in WALK_PORT + DESK_PORT + BODY_PORT + WAYS_PORT + TABLE_PORT + BENCH_PORT + FACE_PORT + SIGN_PORT:
        if callable(a): a = a(old)
        assert old.count(a) == 1, (name, a[:60], old.count(a))
        old = old.replace(a, b)
    return old
for name, page in [('week', 'index.html'), ('monday', 'monday.html')]:
    old = fx_patch.rewrite((ROOT / 'prototype' / f'{name}.html').read_text())
    # machines speak English in both languages: the prototype's two German screens, changed the same way
    for a, b in MACHINE_ENGLISH:
        assert old.count(a) == 1, (name, a); old = old.replace(a, b)
    old = port_walk(old, name)
    for once in ('function face(', 'function armsFor(', 'function arm(', 'function cutTorso(', 'const SHOULDER = ', 'const HANDSET = ', 'const ARM_SWING = ', 'const PRESSED = ', 'const BLOCKS = ', 'function wayAround(', "onWay(c, 'og2')", 'ktable: [168, 136],', 'function cornerBench(', 'const KBENCH = ', 'W.cake = env.time;', 'function standTable(', 'const KTABLE = ', 'const WIDE = '):
        assert old.count(once) == 1, (name, once, old.count(once))
    i = old.index('<script>')
    (HERE / f'old_{name}.html').write_text(old[:i] + SHIM + '\n' + old[i:i + 8] + fx_patch.FX_JS + '\n' + old[i + 8:])
    new = (ROOT / page).read_text()
    assert '<script type="module" src="src/main.js"></script>' in new
    (HERE / f'new_{name}.html').write_text(new.replace('<script type="module" src="src/main.js"></script>', SHIM + '\n' + expose))
print('pages built for', len(layers), 'modules')
