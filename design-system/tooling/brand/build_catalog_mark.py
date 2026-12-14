"""Build the Catalog feature mark (adopted 2026-12-14, lab option N "Browse"): a library grid whose fourth cell is a
magnifier. Writes design-system/brand/feature-marks/catalog/{light,dark}/: catalog.svg, catalog-once.svg,
catalog-loop.svg, catalog-lockup.svg, and with --raster the PNGs (16–512), lockup@2x.png and the once / loop GIFs.

usage: python3 design-system/tooling/brand/build_catalog_mark.py [--raster] [--font manrope-latin-800-normal.woff]
  --font   Manrope 800 (e.g. from the npm package @fontsource/manrope), needed for the lockup's outlined name
  --raster needs Playwright for Python or Node on the PATH (see render_frames) and Pillow
"""
import argparse, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[2] / 'brand' / 'feature-marks'
THEMES = {
    'light': dict(P='#39235F', T='#278383', G='#00A56B', bg='#FDF8FD', label='#48454E', name='#1C1B1E'),
    'dark':  dict(P='#A6A2F8', T='#80D5D4', G='#00F29E', bg='#14121E', label='#CAC3DC', name='#ECE5F8'),
}
E = 'cubic-bezier(.2,0,0,1)'


def body(t):
    return (f'<rect class="ct-t1" x="6" y="6" width="23" height="23" rx="5" fill="{t["P"]}"/>'
            f'<rect class="ct-t2" x="35" y="6" width="23" height="23" rx="5" fill="{t["P"]}"/>'
            f'<rect class="ct-t3" x="6" y="35" width="23" height="23" rx="5" fill="{t["T"]}"/>'
            f'<g class="ct-m"><circle cx="44.2" cy="44.2" r="7" fill="none" stroke="{t["G"]}" stroke-width="4.8"/>'
            f'<path d="M50 50l5.4 5.4" stroke="{t["G"]}" stroke-width="5.4" stroke-linecap="round"/></g>')


def pop(name, start, dur):
    a, b, c = start, start + dur * .6, start + dur
    return f'@keyframes {name}{{0%,{a}%{{transform:scale(0)}}{b:.0f}%{{transform:scale(1.14)}}{c:.0f}%,100%{{transform:scale(1)}}}}'


def css(kind):
    box = 'transform-box:fill-box;transform-origin:center;'
    if kind == 'once':   # 1.6 s entrance: the three tiles pop in turn, the magnifier drops into the fourth cell
        k = [pop('ct1once', 0, 26), pop('ct2once', 12, 26), pop('ct3once', 24, 26),
             '@keyframes ctmonce{0%,44%{transform:translate(10px,-12px) rotate(-40deg) scale(.3);opacity:0}'
             '70%{transform:translate(0,0) rotate(8deg) scale(1.1);opacity:1}84%{transform:rotate(-3deg) scale(1);opacity:1}'
             '100%{transform:none;opacity:1}}']
        r = [f'.fm-catalog.run .ct-t{i}{{{box}animation:ct{i}once 1.6s {E} 1 both}}' for i in (1, 2, 3)]
        r.append(f'.fm-catalog.run .ct-m{{{box}animation:ctmonce 1.6s {E} 1 both}}')
        sel = '.fm-catalog.run'
    else:                # 3.2 s working loop (browsing): the magnifier visits each tile, which lifts under it, and comes home
        k = ['@keyframes ctmloop{0%,6%{transform:translate(0,0)}20%,30%{transform:translate(0,-29px)}'
             '44%,54%{transform:translate(-29px,-29px)}68%,78%{transform:translate(-29px,0)}92%,100%{transform:translate(0,0)}}']
        for i, (a, b) in zip((2, 1, 3), ((18, 32), (42, 56), (66, 80))):
            k.append(f'@keyframes ct{i}loop{{0%,{a}%{{opacity:1}}{a + 4}%,{b - 4}%{{opacity:.45}}{b}%,100%{{opacity:1}}}}')
        r = [f'.fm-catalog.loop .ct-m{{animation:ctmloop 3.2s {E} infinite}}']
        r += [f'.fm-catalog.loop .ct-t{i}{{animation:ct{i}loop 3.2s {E} infinite}}' for i in (1, 2, 3)]
        sel = '.fm-catalog.loop'
    return '<style>' + '\n'.join(k + r) + f'\n@media (prefers-reduced-motion: reduce){{{sel} *{{animation:none!important}}}}</style>'


def svg(theme, kind='static'):
    t = THEMES[theme]
    cls = {'static': 'fm-catalog', 'once': 'fm-catalog run', 'loop': 'fm-catalog loop'}[kind]
    style = '' if kind == 'static' else css(kind)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" class="{cls}" width="64" height="64" viewBox="0 0 64 64" role="img" '
            f'aria-label="Catalog" style="overflow:visible">{style}{body(t)}</svg>')


def outline(text, font_path, size, x, baseline):
    from fontTools.ttLib import TTFont
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    f = TTFont(font_path); gs = f.getGlyphSet(); cmap = f.getBestCmap(); s = size / f['head'].unitsPerEm
    out = []
    for ch in text:
        g = cmap[ord(ch)]; pen = SVGPathPen(gs, ntos=lambda v: f'{v:.2f}')
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
        out.append(f'<path d="{pen.getCommands()}"/>'); x += gs[g].width * s
    return ''.join(out), x


def lockup(theme, font_path):
    t = THEMES[theme]
    ref = (ROOT / 'docs' / theme / 'docs-lockup.svg').read_text()          # the "AIToolbox" label is taken as drawn
    label = re.search(r'<g fill="#[0-9A-F]{6}">(.*?)</g>', ref, re.S).group(1)
    name, end = outline('Catalog', font_path, 40, 96, 70.72)
    w = end + 16
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} 96.0" width="{round(w)}" height="96" role="img" aria-labelledby="t">'
            f'<title id="t">AIToolbox Catalog</title><g transform="translate(16 16)">{body(t)}</g>'
            f'<g fill="{t["label"]}">{label}</g><g fill="{t["name"]}">{name}</g></svg>')


def render_frames(theme, kind, seconds, fps=25):
    """Frames of an animated SVG, 256 px on the surface colour, by seeking its CSS animations."""
    from playwright.sync_api import sync_playwright
    from PIL import Image
    import io
    t = THEMES[theme]
    html = (f'<body style="margin:0;background:{t["bg"]}"><div style="width:256px;height:256px;display:grid;place-items:center">'
            + svg(theme, kind).replace('width="64" height="64"', 'width="192" height="192"') + '</div>')
    frames = []
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 256, 'height': 256}); pg.set_content(html)
        pg.evaluate('document.getAnimations().forEach(a => a.pause())')
        n = round(seconds * fps)
        for i in range(n + (1 if kind == 'once' else 0)):
            pg.evaluate('ms => document.getAnimations().forEach(a => a.currentTime = ms)', min(i * 1000 / fps, seconds * 1000 - .01))
            frames.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'))
        b.close()
    return frames


def png(markup, w, h, scale):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=scale)
        pg.set_content(f'<body style="margin:0;background:transparent">{markup}')
        data = pg.screenshot(omit_background=True); b.close()
    return data


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--raster', action='store_true'); ap.add_argument('--font')
    a = ap.parse_args()
    for theme in THEMES:
        d = ROOT / 'catalog' / theme; d.mkdir(parents=True, exist_ok=True)
        (d / 'catalog.svg').write_text(svg(theme))
        (d / 'catalog-once.svg').write_text(svg(theme, 'once'))
        (d / 'catalog-loop.svg').write_text(svg(theme, 'loop'))
        if a.font:
            (d / 'catalog-lockup.svg').write_text(lockup(theme, a.font))
        if a.raster:
            for s in (16, 24, 32, 48, 64, 128, 256, 512):
                m = svg(theme).replace('width="64" height="64"', f'width="{s}" height="{s}" style="display:block"', 1)
                (d / f'catalog-{s}.png').write_bytes(png(m, s, s, 1))
            lk = (d / 'catalog-lockup.svg').read_text()
            w = int(re.search(r'width="(\d+)"', lk).group(1))
            (d / 'catalog-lockup@2x.png').write_bytes(png(lk.replace('<svg ', '<svg style="display:block" ', 1), w, 96, 2))
            once = render_frames(theme, 'once', 1.6); loop = render_frames(theme, 'loop', 3.2)
            once[0].save(d / 'catalog-once.gif', save_all=True, append_images=once[1:], duration=40, optimize=True)   # no loop flag
            loop[0].save(d / 'catalog-loop.gif', save_all=True, append_images=loop[1:], duration=40, loop=0, optimize=True)
        print(theme, sorted(f.name for f in d.iterdir()))


main()
