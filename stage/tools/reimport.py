"""Recompute every module's imports from what it uses (after moving code).

src/ is the source. Move a function from one module to another by cutting and
pasting its text, then run this: it exports every top-level declaration and
rewrites each module's import lines. It reports
  - names a module assigns although they are imported (not allowed in ESM),
  - upward references against LAYERS (a cycle risk: a module evaluated
    before the one it needs),
  - names nobody declares and that are element ids (window named access
    would hand back the element silently, as `log` once did).
"""
import os, re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from split_modules_lib import strip_noise, uses, split_declarators, DECL

ROOT = pathlib.Path(__file__).resolve().parent.parent
LAYERS = [l.strip() for l in (ROOT / 'tools' / 'layers.txt').read_text().split('\n') if l.strip() and not l.startswith('#')]
LOCAL_ONLY = {'src/art/figures.js': {'frame', 'age'}, 'src/render/traces/sq_fire_1.js': {'lo'}, 'src/render/traces/sq_printer_jam_1.js': {'lo'}, 'src/ui/page.js': {'hist'}}
IMPORT_LINE = re.compile(r'^import \{[^}]*\} from [\'"][^\'"]+[\'"];\n')

mods = []
for target in LAYERS:
    path = ROOT / target
    src = path.read_text()
    # every import line is the tool's: drop them wherever they stand, a header comment included
    src = '\n'.join(l for l in src.split('\n') if not IMPORT_LINE.match(l + '\n')).lstrip('\n')
    src = re.sub(r'\n{3,}', '\n\n', src)
    declared, lines = [], src.split('\n')
    for k, line in enumerate(lines):
        bare = line[7:] if line.startswith('export ') else line
        m = DECL.match(bare)
        if not m:
            continue
        declared += [m.group(1)] if m.group(1) else split_declarators(m.group(3))
        lines[k] = 'export ' + bare
    body = '\n'.join(lines)
    mods.append({'target': target, 'src': body, 'declared': declared, 'used': uses(strip_noise(body))})

missing = sorted(set(str(p.relative_to(ROOT)) for p in (ROOT / 'src').rglob('*.js')) - set(LAYERS))
if missing:
    print('NOT IN layers.txt:', missing); sys.exit(1)

owner = {}
for idx, m in enumerate(mods):
    for name in m['declared']:
        if name in owner:
            print('DUPLICATE', name, owner[name][1]['target'], m['target'])
        owner[name] = (idx, m)

ids = set()
for page in ROOT.glob('*.html'):
    ids |= set(re.findall(r'id="([^"]+)"', page.read_text()))

upward = []
for idx, m in enumerate(mods):
    wanted = {}
    for name in sorted(m['used'] - set(m['declared']) - LOCAL_ONLY.get(m['target'], set())):
        if name in owner:
            j, src_mod = owner[name]
            wanted.setdefault(src_mod['target'], []).append(name)
            if j > idx:
                upward.append((m['target'], name, src_mod['target']))
        elif name in ids:
            print('ELEMENT-ID NAME', m['target'], name)
    here = os.path.dirname(m['target'])
    head, code = [], strip_noise(m['src'])
    for target, names in sorted(wanted.items(), key=lambda kv: LAYERS.index(kv[0])):
        for name in names:
            if re.search(r'(?<![\w$.])' + re.escape(name) + r'\s*([-+*/]?=(?!=)|\+\+|--)', code):
                print('ASSIGNS IMPORT', m['target'], name)
        rel = os.path.relpath(target, here)
        head.append('import { ' + ', '.join(names) + " } from '" + (rel if rel.startswith('.') else './' + rel) + "';")
    (ROOT / m['target']).write_text('\n'.join(head) + ('\n\n' if head else '') + m['src'].rstrip('\n') + '\n')

print('modules:', len(mods), ' exports:', sum(len(m['declared']) for m in mods), ' upward:', len(upward))
for t, name, s in upward:
    print('   UP', t, '<-', name, 'from', s)
