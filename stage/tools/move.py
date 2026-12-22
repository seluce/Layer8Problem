"""Move top-level declarations between modules: move.py FROM TO name [name ...]

A module is cut into top-level chunks: a chunk starts at a line that begins in
column 0 with anything but a closing bracket, and comment lines attach to the
chunk that follows them. A chunk moves with every name it declares. Run
reimport.py afterwards.
"""
import re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent


def chunks(text):
    out, cur, pending = [], [], []
    for line in text.split('\n'):
        starts = line[:1] not in ('', ' ', '\t', '}', ')', ']')
        if starts and line.startswith('//'):
            if cur:
                out.append(cur); cur = []
            pending.append(line); continue
        if starts:
            if cur:
                out.append(cur)
            cur = pending + [line]; pending = []
        else:
            if pending and not cur:
                cur = pending; pending = []
            (cur if cur else pending).append(line)
    if cur:
        out.append(cur)
    if pending:
        out.append(pending)
    return ['\n'.join(c) for c in out]


def names_of(chunk):
    m = re.search(r'^(?:export )?(?:async )?(?:function\s+([\w$]+)|(?:const|let|var)\s+([\w$]+))', chunk, re.M)
    if not m:
        return set()
    first = chunk.split('\n')
    found = set()
    for line in first:
        mm = re.match(r'^(?:export )?(?:async )?function\s+([\w$]+)', line)
        if mm:
            found.add(mm.group(1))
        mm = re.match(r'^(?:export )?(?:const|let|var)\s+(.*)', line)
        if mm:
            for part in re.findall(r'(?:^|,\s*)([A-Za-z_$][\w$]*)\s*=', mm.group(1)):
                found.add(part)
    return found


if __name__ == '__main__':
    src, dst, wanted = ROOT / sys.argv[1], ROOT / sys.argv[2], set(sys.argv[3:])
    text = src.read_text()
    keep, move = [], []
    for c in chunks(text):
        (move if names_of(c) & wanted else keep).append(c)
    got = set().union(*[names_of(c) for c in move]) if move else set()
    if not wanted <= got:
        print('NOT FOUND', sorted(wanted - got)); sys.exit(1)
    extra = got - wanted
    if extra:
        print('ALSO MOVES (same chunk):', sorted(extra))
    src.write_text('\n'.join(keep).rstrip('\n') + '\n')
    old = dst.read_text().rstrip('\n') + '\n\n' if dst.exists() else ''
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(old + '\n'.join(move).rstrip('\n') + '\n')
    print('moved', sorted(got), sys.argv[1], '->', sys.argv[2])
