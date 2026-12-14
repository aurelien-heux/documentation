"""Vendor ReUI / shadcn primitives (Radix base, Nova style) into src/components.

usage: python3 tools/vendor-reui.py /path/to/keenthemes/reui [all|ui|reui]

What `npx shadcn add @reui/<name>` would write, done from a checkout of https://github.com/keenthemes/reui (MIT):
- shadcn primitives (registry/bases/radix/ui) carry `cn-*` style classes; each is replaced by the classes the Nova
  style applies to it (registry/styles/style-nova.css).
- ReUI primitives (registry-reui/bases/radix/reui) carry `style-<name>:` variants; only the `style-nova:` ones are kept.
- `<IconPlaceholder lucide="X" … />` becomes `<X />` from lucide-react; `next-themes` is replaced by our theme hook.
The AIToolbox look is NOT applied here: it comes from the theme (src/styles), from tools/aitoolbox-skin.py (run it
next) and from the hand edits listed in src/components/README.md (button, input, textarea, sonner).
"""
import re, sys, pathlib

SRC = pathlib.Path(sys.argv[1])
OUT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'components'

UI = ['accordion', 'alert-dialog', 'avatar', 'button', 'card', 'checkbox', 'collapsible', 'dialog', 'dropdown-menu',
      'empty', 'field', 'input', 'kbd', 'label', 'popover', 'progress', 'radio-group', 'scroll-area', 'select',
      'separator', 'sheet', 'skeleton', 'sonner', 'switch', 'table', 'tabs', 'textarea', 'toggle',
      'toggle-group', 'tooltip']
REUI = ['alert', 'badge', 'stepper', 'timeline', 'frame']
STYLES = 'vega|nova|maia|lyra|mira|luma|sera|rhea'


def style_map(css_path):
    css = css_path.read_text()
    m = {}
    for sel, body in re.findall(r'((?:\.cn-[\w-]+\s*,?\s*)+)\{\s*@apply\s+([^;]*);\s*\}', css):
        for name in re.findall(r'\.(cn-[\w-]+)', sel):
            m[name] = (m.get(name, '') + ' ' + body).strip()
    return m


def resolve_cn(code, smap, missing):
    def lit(mt):
        q, body = mt.group(1), mt.group(2)
        def tok(t):
            if t.startswith('cn-'):
                if t in smap: return smap[t]
                missing.add(t); return ''
            return t
        parts = [tok(t) for t in re.split(r'(\s+)', body)]
        out = re.sub(r'[ \t]{2,}', ' ', ''.join(parts)).strip()
        return q + out + q
    return re.sub(r'(["`])((?:(?!\1)[^\n])*\bcn-[\w-]+(?:(?!\1)[^\n])*)\1', lit, code)


def resolve_style_variants(code):
    """Keep `style-nova:x` as `x`, drop the other styles' tokens; only inside string literals that carry them."""
    tok = re.compile(r'\bstyle-(' + STYLES + r'):([^\s"\'`{}]+)')
    def lit(m):
        q, body = m.group(1), m.group(2)
        body = tok.sub(lambda t: t.group(2) if t.group(1) == 'nova' else '', body)
        return q + re.sub(r'[ \t]{2,}', ' ', body).strip() + q
    return re.sub(r'(["\'`])((?:(?!\1)[^\n])*\bstyle-(?:' + STYLES + r'):(?:(?!\1)[^\n])*)\1', lit, code)


def icons(code):
    used = set()
    def rep(m):
        name = re.search(r'lucide="(\w+)"', m.group(0)).group(1)
        rest = re.sub(r'\s(lucide|tabler|hugeicons|phosphor|remixicon)="[^"]*"', '', m.group(1))
        used.add(name)
        return f'<{name}{rest}/>'
    code = re.sub(r'<IconPlaceholder((?:\s+[\w-]+=(?:"[^"]*"|\{[^}]*\}))*)\s*/>', rep, code, flags=re.S)
    code = re.sub(r'import \{ IconPlaceholder \} from "[^"]+"\n', '', code)
    if used:
        code = re.sub(r'(import [^\n]+\n)', r'\1import { ' + ', '.join(sorted(used)) + ' } from "lucide-react"\n', code, count=1)
    return code


def common(code, here):
    code = code.replace('from "cn"', 'from "@/lib/utils"')
    code = re.sub(r'from "@/registry/bases/radix/ui/([\w-]+)"', r'from "@/components/ui/\1"', code)
    code = re.sub(r'from "@/registry/bases/radix/reui/([\w-]+)"', r'from "@/components/reui/\1"', code)
    code = re.sub(r'from "@/registry/bases/radix/(lib|hooks)/([\w-]+)"', r'from "@/\1/\2"', code)
    code = icons(code)
    code = re.sub(r'\n[ \t]+(?=\n)', '', code)
    code = re.sub(r'(<[A-Z]\w*Icon)\n\s*/>', r'\1 />', code)
    return re.sub(r'(<[A-Z]\w*Icon)\n\s+(className=)', r'\1 \2', code)


def main():
    only = sys.argv[2] if len(sys.argv) > 2 else 'all'   # all | ui | reui
    smap = style_map(SRC / 'registry/styles/style-nova.css')
    missing = set()
    (OUT / 'ui').mkdir(parents=True, exist_ok=True); (OUT / 'reui').mkdir(parents=True, exist_ok=True)
    for n in (UI if only in ('all', 'ui') else []):
        code = (SRC / f'registry/bases/radix/ui/{n}.tsx').read_text()
        code = common(resolve_cn(code, smap, missing), 'ui')
        if n == 'sonner':
            code = code.replace('import { useTheme } from "next-themes"', 'import { useTheme } from "@/lib/theme"')
        (OUT / 'ui' / f'{n}.tsx').write_text('// Vendored from ReUI (MIT, keenthemes/reui), Radix base, Nova style. See ../README.md.\n' + code)
    for n in (REUI if only in ('all', 'reui') else []):
        p = SRC / f'registry-reui/bases/radix/reui/{n}.tsx'
        code = common(resolve_style_variants(p.read_text()), 'reui')
        (OUT / 'reui' / f'{n}.tsx').write_text('// Vendored from ReUI (MIT, keenthemes/reui), Radix base, Nova style. See ../README.md.\n' + code)
    leftovers = [f.name for f in OUT.rglob('*.tsx') if re.search(r'\bcn-[a-z]|style-(' + STYLES + '):|IconPlaceholder|@/registry', f.read_text())]
    print('missing style classes:', sorted(missing) or 'none')
    print('files with leftovers:', leftovers or 'none')


main()
