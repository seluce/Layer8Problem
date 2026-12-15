"""The source reading reimport.py rests on: comments and strings stripped, the names a module uses, its declarations."""
import re

DECL = re.compile(r'^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)|^(const|let|var)\s+(.*)$')
IDENT = re.compile(r'(?<![\w$.])([A-Za-z_$][\w$]*)\b')


def split_declarators(rest):
    """Names declared by 'a = 1, b = [2, 3], c' (commas only at depth 0)."""
    names, depth, cur, quote = [], 0, '', None
    for ch in rest:
        if quote:
            cur += ch
            if ch == quote:
                quote = None
            continue
        if ch in '\'"`':
            quote = ch
        elif ch in '([{':
            depth += 1
        elif ch in ')]}':
            depth -= 1
        if ch == ',' and depth == 0:
            names.append(cur); cur = ''
        else:
            cur += ch
    names.append(cur)
    out = []
    for n in names:
        m = re.match(r'\s*([A-Za-z_$][\w$]*)\s*(=|;|$)', n)
        if m:
            out.append(m.group(1))
    return out


def strip_noise(src):
    """Drop comments and string contents so words inside them are not 'uses'."""
    out, i, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if src.startswith('//', i):
            j = src.find('\n', i); i = n if j < 0 else j; continue
        if src.startswith('/*', i):
            j = src.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c in '\'"':
            j = i + 1
            while j < n and src[j] != c:
                j += 2 if src[j] == '\\' else 1
            out.append('""'); i = j + 1; continue
        if c == '`':
            j, buf = i + 1, []
            while j < n and src[j] != '`':
                if src.startswith('${', j):
                    depth, k = 1, j + 2
                    while k < n and depth:
                        depth += {'{': 1, '}': -1}.get(src[k], 0); k += 1
                    buf.append(' ' + src[j + 2:k - 1] + ' '); j = k; continue
                j += 2 if src[j] == '\\' else 1
            out.append('`' + ''.join(buf) + '`'); i = j + 1; continue
        out.append(c); i += 1
    return ''.join(out)


METHOD = re.compile(r'\s*\([^()]*\)\s*\{')
KEYWORDS = {'if', 'for', 'while', 'switch', 'catch', 'function', 'with'}


def uses(code):
    """Identifiers read by the code, minus object-literal keys ('{ W: 1, ox: 2 }')."""
    found = set()
    for m in re.finditer(r'(?<![\w$])([A-Za-z_$][\w$]*)\b', code):
        if code[max(0, m.start() - 1):m.start()] == '.' and code[max(0, m.start() - 3):m.start()] != '...':
            continue  # a property, but not a spread
        before = code[:m.start()].rstrip()[-1:]
        after = code[m.end():].lstrip()[:2]
        if before in '{,' and after[:1] == ':' and after != '::':
            continue
        if before in '{,' and METHOD.match(code, m.end()) and m.group(1) not in KEYWORDS:
            continue  # a method in an object literal: 'idle(dt) {'
        found.add(m.group(1))
    return found


