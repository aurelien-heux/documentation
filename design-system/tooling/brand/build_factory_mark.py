"""Build the Factory feature mark (adopted 2026-12-16, proposal B "Conveyor" of eight): a conveyor belt carrying two
packages, the last one checked. It is the mark of the Software Factory (build chain and artifact versioning). Writes
design-system/brand/feature-marks/factory/{light,dark}/: factory.svg, factory-once.svg, factory-loop.svg,
factory-lockup.svg, and with --raster the PNGs (16–512), lockup@2x.png and the once / loop GIFs.

usage: python3 design-system/tooling/brand/build_factory_mark.py [--raster] [--font manrope-latin-800-normal.woff] [--chrome /usr/bin/google-chrome]
  --font   Manrope 800 (e.g. from the npm package @fontsource/manrope), needed for the lockup's outlined name
  --raster needs Playwright for Python and Pillow; --chrome uses an installed Chrome instead of Playwright's own
"""
import argparse, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[2] / 'brand' / 'feature-marks'
THEMES = {
    'light': dict(P='#39235F', T='#278383', G='#00A56B', bg='#FDF8FD', label='#48454E', name='#1C1B1E'),
    'dark':  dict(P='#A6A2F8', T='#80D5D4', G='#00F29E', bg='#14121E', label='#CAC3DC', name='#ECE5F8'),
}
E = 'cubic-bezier(.2,0,0,1)'
CHROME = None


def body(t):
    return (f'<rect class="fc-belt" x="6" y="41" width="52" height="15" rx="7.5" fill="none" stroke="{t["P"]}" stroke-width="5"/>'
            f'<circle class="fc-r1" cx="16" cy="48.5" r="2.6" fill="{t["P"]}"/><circle class="fc-r2" cx="32" cy="48.5" r="2.6" fill="{t["P"]}"/>'
            f'<circle class="fc-r3" cx="48" cy="48.5" r="2.6" fill="{t["P"]}"/>'
            f'<rect class="fc-b1" x="9" y="21" width="14" height="14" rx="3.8" fill="{t["T"]}"/>'
            f'<g class="fc-b2"><rect x="31" y="11" width="24" height="24" rx="5.5" fill="{t["G"]}"/>'
            f'<path class="fc-c" d="M37.5 23.3l3.8 3.8 7.4-7.6" pathLength="1" fill="none" stroke="{t["bg"]}" stroke-width="3.4" '
            f'stroke-linecap="round" stroke-linejoin="round"/></g>')


def pop(name, start, dur):
    a, b, c = start, start + dur * .6, start + dur
    return f'@keyframes {name}{{0%,{a}%{{transform:scale(0)}}{b:.0f}%{{transform:scale(1.14)}}{c:.0f}%,100%{{transform:scale(1)}}}}'


def css(kind):
    box = 'transform-box:fill-box;transform-origin:center;'
    if kind == 'once':   # 1.6 s entrance: the belt pops, the rollers follow, the packages ride in from the left, the check draws
        k = [pop('fcbonce', 0, 26), pop('fcr1once', 14, 16), pop('fcr2once', 20, 16), pop('fcr3once', 26, 16),
             '@keyframes fcb1once{0%,52%{transform:translateX(-16px);opacity:0}74%,100%{transform:none;opacity:1}}',
             '@keyframes fcb2once{0%,34%{transform:translateX(-26px);opacity:0}62%{transform:translateX(2px);opacity:1}72%,100%{transform:none;opacity:1}}',
             '@keyframes fcconce{0%,72%{stroke-dashoffset:1}94%,100%{stroke-dashoffset:0}}']
        r = [f'.fm-factory.run .fc-belt{{{box}animation:fcbonce 1.6s {E} 1 both}}']
        r += [f'.fm-factory.run .fc-r{i}{{{box}animation:fcr{i}once 1.6s {E} 1 both}}' for i in (1, 2, 3)]
        r += [f'.fm-factory.run .fc-b1{{animation:fcb1once 1.6s {E} 1 both}}', f'.fm-factory.run .fc-b2{{animation:fcb2once 1.6s {E} 1 both}}',
              f'.fm-factory.run .fc-c{{stroke-dasharray:1;animation:fcconce 1.6s {E} 1 both}}']
        sel = '.fm-factory.run'
    else:                # 3.0 s working loop (building): the rollers turn over in a chase, the small package nudges forward, the check redraws
        k = [f'@keyframes fcr{i}loop{{0%,{a}%{{opacity:1}}{a + 7}%{{opacity:.3}}{a + 16}%,100%{{opacity:1}}}}' for i, a in ((1, 6), (2, 18), (3, 30))]
        k += ['@keyframes fcb1loop{0%,22%{transform:none}40%,52%{transform:translateX(4px)}70%,100%{transform:none}}',
              '@keyframes fccloop{0%,46%{stroke-dashoffset:0}56%,62%{stroke-dashoffset:1}84%,100%{stroke-dashoffset:0}}']
        r = [f'.fm-factory.loop .fc-r{i}{{animation:fcr{i}loop 3s {E} infinite}}' for i in (1, 2, 3)]
        r += [f'.fm-factory.loop .fc-b1{{animation:fcb1loop 3s {E} infinite}}', f'.fm-factory.loop .fc-c{{stroke-dasharray:1;animation:fccloop 3s {E} infinite}}']
        sel = '.fm-factory.loop'
    return '<style>' + '\n'.join(k + r) + f'\n@media (prefers-reduced-motion: reduce){{{sel} *{{animation:none!important}}}}</style>'


def svg(theme, kind='static'):
    t = THEMES[theme]
    cls = {'static': 'fm-factory', 'once': 'fm-factory run', 'loop': 'fm-factory loop'}[kind]
    style = '' if kind == 'static' else css(kind)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" class="{cls}" width="64" height="64" viewBox="0 0 64 64" role="img" '
            f'aria-label="Factory" style="overflow:visible">{style}{body(t)}</svg>')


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
    name, end = outline('Factory', font_path, 40, 96, 70.72)
    w = end + 16
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} 96.0" width="{round(w)}" height="96" role="img" aria-labelledby="t">'
            f'<title id="t">AIToolbox Factory</title><g transform="translate(16 16)">{body(t)}</g>'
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
        b = p.chromium.launch(**({'executable_path': CHROME} if CHROME else {})); pg = b.new_page(viewport={'width': 256, 'height': 256}); pg.set_content(html)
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
        b = p.chromium.launch(**({'executable_path': CHROME} if CHROME else {})); pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=scale)
        pg.set_content(f'<body style="margin:0;background:transparent">{markup}')
        data = pg.screenshot(omit_background=True); b.close()
    return data


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--raster', action='store_true'); ap.add_argument('--font'); ap.add_argument('--chrome')
    a = ap.parse_args()
    global CHROME
    CHROME = a.chrome
    for theme in THEMES:
        d = ROOT / 'factory' / theme; d.mkdir(parents=True, exist_ok=True)
        (d / 'factory.svg').write_text(svg(theme))
        (d / 'factory-once.svg').write_text(svg(theme, 'once'))
        (d / 'factory-loop.svg').write_text(svg(theme, 'loop'))
        if a.font:
            (d / 'factory-lockup.svg').write_text(lockup(theme, a.font))
        if a.raster:
            for s in (16, 24, 32, 48, 64, 128, 256, 512):
                m = svg(theme).replace('width="64" height="64"', f'width="{s}" height="{s}" style="display:block"', 1)
                (d / f'factory-{s}.png').write_bytes(png(m, s, s, 1))
            lk = (d / 'factory-lockup.svg').read_text()
            w = int(re.search(r'width="(\d+)"', lk).group(1))
            (d / 'factory-lockup@2x.png').write_bytes(png(lk.replace('<svg ', '<svg style="display:block" ', 1), w, 96, 2))
            once = render_frames(theme, 'once', 1.6); loop = render_frames(theme, 'loop', 3.0)
            once[0].save(d / 'factory-once.gif', save_all=True, append_images=once[1:], duration=40, optimize=True)   # no loop flag
            loop[0].save(d / 'factory-loop.gif', save_all=True, append_images=loop[1:], duration=40, loop=0, optimize=True)
        print(theme, sorted(f.name for f in d.iterdir()))


main()
