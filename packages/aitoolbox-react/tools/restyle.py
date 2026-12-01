"""Helpers to re-skin vendored primitives: replace the first class string of cn(...) or className="..." in a function."""
import re, pathlib, sys

UI = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'components'


def restyle(file, func, new, nth=0, attr=False, lit=False):
    p = UI / file
    s = p.read_text()
    i = s.index(f'function {func}(')
    j = s.find('\nfunction ', i + 1)
    j = len(s) if j < 0 else j
    body = s[i:j]
    pat = r'className="([^"]*)"' if attr else (r'"([^"\n]{30,})"' if lit else r'cn\(\s*"([^"]*)"')
    ms = list(re.finditer(pat, body))
    if len(ms) <= nth and new == '':
        return  # already removed (re-run)
    if len(ms) <= nth:
        sys.exit(f'{file}:{func}: no class string #{nth}')
    m = ms[nth]
    a, b = m.span(1)
    body = body[:a] + new + body[b:]
    p.write_text(s[:i] + body + s[j:])
