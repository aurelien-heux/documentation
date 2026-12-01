"""Copies the ReUI Data Grid (built registry, radix-nova style) from a local clone of
github.com/keenthemes/reui into src/components/reui. Every other component comes from @aitoolbox/react;
src/components/ui holds the re-exports the Data Grid imports."""
import json, re, sys, pathlib
repo = pathlib.Path(sys.argv[1]); out = pathlib.Path('src')
reg = repo / 'public/r/styles/radix-nova'
REUI = {'data-grid': ['data-grid.tsx','data-grid-i18n.tsx','data-grid-table.tsx','data-grid-pagination.tsx','data-grid-column-header.tsx','data-grid-scroll-area.tsx']}
icons = set()
def fix(src):
    src = src.replace('@/registry/bases/radix/ui/', '@/components/ui/')
    src = src.replace('@/app/(create)/components/icon-placeholder', '@/lib/icon-placeholder')
    icons.update(re.findall(r'lucide="([A-Za-z0-9]+)"', src))
    return src
for item, keep in REUI.items():
    j = json.load(open(reg / f'{item}.json'))
    for f in j['files']:
        if keep and f['path'] not in keep: continue
        target = out / f['target']; target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(fix(f['content'])); print('reui', target)
names = sorted(icons)
shim = '''// Resolves ReUI's <IconPlaceholder lucide="..."/> to lucide-react icons (the shadcn CLI does this at install time).
import type { ComponentProps } from "react"
import { %s } from "lucide-react"

const icons = { %s } as const

export function IconPlaceholder({ lucide, tabler: _t, hugeicons: _h, phosphor: _p, remixicon: _r, ...props }: {
  lucide: string; tabler?: string; hugeicons?: string; phosphor?: string; remixicon?: string
} & ComponentProps<"svg">) {
  const Icon = icons[lucide as keyof typeof icons]
  return Icon ? <Icon {...props} /> : null
}
''' % (', '.join(names), ', '.join(names))
(out / 'lib/icon-placeholder.tsx').write_text(shim); print(len(names), 'icons')
