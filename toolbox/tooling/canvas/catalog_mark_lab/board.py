import sys, re
sys.path.insert(0, sys.argv[1])
from marks import MARKS, THEMES, svg
FM = sys.argv[2]
def neighbour(f, th, size):
    s = open(f'{FM}/{f}/{th}/{f}.svg').read()
    s = re.sub(r'<title>.*?</title>', '', s, flags=re.S)
    s = re.sub(r'\swidth="64" height="64"', '', s)
    s = s.replace('<svg ', f'<svg width="{size}" height="{size}" aria-hidden="true" ', 1).replace('role="img" ', '')
    return s.replace('\n', '')
def mark(n, th, size, label=None):
    s = svg(n, th, size)
    return s.replace('role="img" aria-label="Catalog"', f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"')

OPTS = [
 ('drawer', 'A', 'Card drawer', 'The library card catalogue: a cabinet of two drawers with index cards standing out of the top. Pairs with the Docs shelf; the cards are the skills, tools and MCP servers.',
  'Once: the cards drop into the drawer, the drawer settles. Loop: the top drawer slides out, a card lifts and falls back.'),
 ('cards', 'B', 'Card stack', 'The Browse cards fanned out; the front card carries the sparkle of a skill and a title line.',
  'Once: the cards are dealt in, the sparkle pops. Loop: the back cards fan in and out like a shuffle.'),
 ('blocks', 'C', 'Blocks', 'Three pieces in place, a fourth being dropped in: pick what you need, add your own.',
  'Once: three blocks pop in, the fourth drops and lands. Loop: the fourth lifts, turns and lands again.'),
 ('plugin', 'D', 'Plug-in', 'An extension piece snaps into place, with the green check of an installed item.',
  'Once: the piece slides in and snaps, the ticks flash, the check pops. Loop: it unplugs and plugs back.'),
 ('crate', 'E', 'Crate', 'An open box with pieces coming out: take what you need, put yours in.',
  'Once: the box lands, the pieces pop out. Loop: the pieces bob up and down in turn.'),
 ('shelf', 'F', 'Shelf', 'A unit of four cubbies with something different in each: the range on display.',
  'Once: the frame draws, the items drop onto their shelves. Loop: one item after the other lifts and comes back.'),
 ('book', 'G', 'Catalogue', 'The printed catalogue, open on a spread of items; one item per kind is picked out in colour.',
  'Once: the book opens, the tiles appear in rows. Loop: a page turns, the coloured tiles move.'),
 ('tabs', 'H', 'Index tabs', 'Three dividers with their tabs, one per kind: skills, tools, MCP servers.',
  'Once: the dividers slide up from back to front. Loop: the front divider drops, the next comes forward.'),
 ('tag', 'I', 'Tags', 'Two labels on one ring: every item is named, versioned and tagged.',
  'Once: the tags swing in and settle. Loop: the back tag swings out and back.'),
 ('hive', 'J', 'Cells', 'A honeycomb that grows: building blocks that fit together, the newest one checked in.',
  'Once: the cells pop in one by one, the check draws. Loop: the top cell lifts, turns and locks back.'),
 ('store', 'K', 'Storefront', 'The shop with its awning: the place you go to get things. The sign every marketplace uses.',
  'Once: the awning unrolls, the shop draws under it. Loop: the awning ripples from left to right.'),
 ('grid', 'L', 'Library grid', 'Tiles in a grid and a plus: everything available, and room to add yours.',
  'Once: the tiles pop in, the plus draws. Loop: the plus turns into a tile and back.'),
 ('list', 'M', 'Listing', 'A page of items, each a thumbnail and two lines: what a catalogue page looks like.',
  'Once: the rows slide in from the top. Loop: the coloured thumbnail moves down the list.'),
 ('browse', 'N', 'Browse', 'The same grid as L with a magnifier in the fourth cell: look through what exists.',
  'Once: the tiles pop in, the magnifier lands. Loop: the magnifier circles in its cell, the tiles light up in turn.'),
 ('volume', 'O', 'Catalogue volume', 'The closed catalogue with its items printed on the cover, a second volume behind.',
  'Once: the volume slides out of the one behind. Loop: the coloured tile moves round the cover.'),
]
SURF = {'light': ('#FDF8FD', '#EDE4FF', '#1C1B1E', '#48454E', '#CAC4CF'), 'dark': ('#14121E', '#1D1A27', '#E6E1E6', '#CAC4CF', '#494458')}

def rail(n, th):
    bg, nav, ink, sub, line = SURF[th]
    items = [('sweep', 'Sweep'), ('environments', 'Envs'), ('docs', 'Docs')]
    cells = ''.join(f'<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; width: 56px">{neighbour(f, th, 24)}<span style="font-size: 11px; font-weight: 600; color: {sub}">{l}</span></div>' for f, l in items)
    cells += (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; width: 56px">'
              f'<div style="width: 56px; height: 32px; border-radius: 16px; background: {"#DED7EB" if th == "light" else "#484454"}; display: flex; align-items: center; justify-content: center">{mark(n, th, 24)}</div>'
              f'<span style="font-size: 11px; font-weight: 700; color: {ink}">Catalog</span></div>')
    return f'<div style="display: flex; justify-content: space-between; align-items: flex-end; padding: 10px 12px; border-radius: 12px; background: {nav}">{cells}</div>'

def column(n, letter, name, idea, motion):
    out = []
    for th in ('light', 'dark'):
        bg, nav, ink, sub, line = SURF[th]
        sizes = ''.join(mark(n, th, z) for z in (48, 32, 24, 16))
        out.append(
            f'<div style="background: {bg}; border: 1px solid {line}; border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 16px">'
            f'<div style="display: flex; align-items: center; justify-content: center; height: 150px">{mark(n, th, 128, "Catalog, option " + letter + " " + th)}</div>'
            f'<div style="display: flex; align-items: center; justify-content: center; gap: 20px">{sizes}</div>'
            f'{rail(n, th)}</div>')
    return (f'<section style="display: flex; flex-direction: column; gap: 12px; min-width: 0">'
            f'<h2 class="ui" style="margin: 0; font-size: 22px; font-weight: 800; color: #1C1B1E">{letter} · {name}{" · adopted" if letter == "N" else ""}</h2>'
            + ''.join(out) +
            f'<p style="margin: 0; font-size: 14px; line-height: 21px; color: #1C1B1E">{idea}</p>'
            f'<p style="margin: 0; font-size: 13px; line-height: 20px; color: #48454E">{motion}</p></section>')

cols = ''.join(column(*o) for o in OPTS)
html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Catalog feature mark lab</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&amp;family=Open+Sans:wght@400;600;700&amp;display=swap">
<style>
body{{margin:0;font-family:'Open Sans',system-ui,sans-serif;color:#1C1B1E}}
a{{color:#39235F}}a:hover{{color:#14085E}}
.ui{{font-family:Manrope,'Toolbox Type','Segoe UI',system-ui,sans-serif}}
</style>
</helmet>
<div style="width: 1760px; box-sizing: border-box; padding: 48px; background: #FDF8FD; display: flex; flex-direction: column; gap: 32px">
<header style="display: flex; flex-direction: column; gap: 8px">
<h1 class="ui" style="margin: 0; font-size: 36px; line-height: 44px; font-weight: 800; color: #39235F">Catalog feature mark · N adopted (fifteen proposals)</h1>
<p style="margin: 0; font-size: 16px; line-height: 24px; color: #48454E; max-width: 1000px">Skills, tools and MCP servers for the assistant and Sweep. Each mark is drawn like Sweep, Docs and Environments: 64 × 64, filled shapes, the Sweep purple leading, teal and green as the second and third colours, cut-outs in the surface colour, one file for light and one for dark. Shown at 128, 48, 32, 24 and 16 px, and at 24 px in the navigation rail next to its neighbours.</p>
</header>
<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 40px 24px">
{cols}
</div>
<footer style="display: flex; gap: 24px; padding: 16px 20px; border-radius: 12px; background: #FFFFFF; border: 1px solid #CAC4CF; font-size: 14px; line-height: 21px">
<div style="flex: 1 1 0; min-width: 0"><b class="ui" style="display: block; font-size: 15px; margin-bottom: 2px">Decided 2026-12-14: N · Browse</b>Rounds 1 and 2 (A to J) drew an object for the idea and none read as a catalogue at first sight; round 3 (K to O) used signs people already know. N was chosen after its magnifier was resized to the cell of the plus in L: three tiles and a magnifier, look through what exists.</div><div style="flex: 1 1 0; min-width: 0; color: #48454E"><b class="ui" style="display: block; font-size: 15px; margin-bottom: 2px; color: #1C1B1E">Delivered</b>Static, once (1.6 s) and loop (3.2 s) SVGs, PNGs 16 to 512 px, lockup, once and loop GIFs in design-system/brand/feature-marks/catalog/, light and dark; the Catalog item of the navigation rail in the React library. At 16 px the lens closes: prefer 24 px and up.</div></footer>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1760,"height":2400}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
open(sys.argv[3], 'w').write(html)
print(len(html))
