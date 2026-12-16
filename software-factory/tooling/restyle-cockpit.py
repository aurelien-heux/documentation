"""Restyle the Software Factory cockpit mockup with the AIToolbox design system.

Reads the hand copy of the shared mockup (original.html) and writes index.html: AIToolbox tokens 5.0.1 in light and
dark, Toolbox Type and Open Sans, the shapes of the system, and the app shell (header and navigation rail) with the
brand assets inlined. The behaviour of the mockup is not changed.

    python3 software-factory/tooling/restyle-cockpit.py software-factory/mockups/cockpit/original.html software-factory/mockups/cockpit/index.html
"""
import re, sys, pathlib
repo = pathlib.Path(__file__).resolve().parents[2]
src = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
L = src.split('\n')
assert L[2].startswith(':root{color-scheme:light dark') and L[3].startswith('@media(prefers-color-scheme:dark)')

# 1. colour roles: the mockup's variables now carry AIToolbox tokens 5.0.1 (design-system/core/tokens.json)
light = {'surface-2':'#ffffff','page':'#fdf8fd','bg-neutral':'#f2ebfa','bg-accent':'#e3dfff','bg-danger':'#ffdad6','bg-success':'#acf4a2','bg-warning':'#ffdea0','bg-pro':'#9cf1f0',
 'text-primary':'#1c1b1e','text-secondary':'#48454e','text-accent':'#39235f','text-danger':'#93000a','text-success':'#0b5314','text-warning':'#5c4300','text-pro':'#002020',
 'border':'#cac4cf','border-strong':'#79757f','border-stronger':'#79757f','fill-primary':'#39235f','on-primary':'#ffffff','fill-accent':'#004f50','on-accent':'#ffffff',
 'people':'#39235f','on-people':'#ffffff','solid-muted':'#79757f','fill-ghost-selected':'#ded7eb','fill-ghost-hover':'#f2ebfa',
 'nav':'#ede4ff','surface-low':'#faf4ff','ai-c':'#9cf1f0','on-ai-c':'#002020','run':'#dceab4','on-run':'#39235f','sel':'#ded7eb','on-sel':'#1d1a28','prog':'#c4c0ff'}
dark = {'surface-2':'#23202d','page':'#14121e','bg-neutral':'#2b2836','bg-accent':'#413c8a','bg-danger':'#93000a','bg-success':'#0b5314','bg-warning':'#5c4300','bg-pro':'#004f50',
 'text-primary':'#ece5f8','text-secondary':'#cac3dc','text-accent':'#c4c0ff','text-danger':'#ffb4ab','text-success':'#91d888','text-warning':'#fcbc00','text-pro':'#9cf1f0',
 'border':'#494458','border-strong':'#948da5','border-stronger':'#948da5','fill-primary':'#c4c0ff','on-primary':'#2a2473','fill-accent':'#80d5d4','on-accent':'#003737',
 'people':'#c4c0ff','on-people':'#2a2473','solid-muted':'#948da5','fill-ghost-selected':'#484454','fill-ghost-hover':'#2b2836',
 'nav':'#1d1a27','surface-low':'#1d1a27','ai-c':'#004f50','on-ai-c':'#9cf1f0','run':'#dceab4','on-run':'#39235f','sel':'#484454','on-sel':'#e6dff3','prog':'#413c8a'}
v = lambda d: ';'.join('--%s:%s' % kv for kv in d.items())
L[2] = ":root{color-scheme:light dark;" + v(light) + ";--radius:16px;--font-ui:'Toolbox Type','Open Sans',system-ui,sans-serif;--font-body:'Open Sans',system-ui,sans-serif;--font-mono:ui-monospace,Menlo,Consolas,monospace}"
L[3] = "@media(prefers-color-scheme:dark){:root{" + v(dark) + "}}"
src = '\n'.join(L)

def sub1(a, b):
    global src
    assert src.count(a) == 1, (src.count(a), a[:60])
    src = src.replace(a, b)

# hard-coded colours of the original
sub1("outline:2px solid var(--fill-accent);outline-offset:2px", "outline:2px solid var(--fill-primary);outline-offset:2px")
sub1(".dot.agent{background:var(--fill-accent);color:#fff;border-radius:8px}.dot.person{background:var(--people);color:#1c1c1b}", ".dot.agent{background:var(--fill-accent);color:var(--on-accent);border-radius:8px}.dot.person{background:var(--people);color:var(--on-people)}")
sub1("background:var(--people);color:#1c1c1b;font-size:9px", "background:var(--people);color:var(--on-people);font-size:9px")
sub1(":root{--prog:#9fc4ee}@media(prefers-color-scheme:dark){:root{--prog:#1f4f86}}\n", "")

# 2. brand assets, inlined (light and dark copies, ids made unique)
n = [0]
def svg(path, cls):
    s = (repo / path).read_text(encoding='utf-8').strip()
    n[0] += 1
    ids = set(re.findall(r'\bid="([^"]+)"', s))
    for i in ids:
        u = 'm%d%s' % (n[0], i)
        s = s.replace('id="%s"' % i, 'id="%s"' % u).replace('url(#%s)' % i, 'url(#%s)' % u).replace('"#%s"' % i, '"#%s"' % u).replace('aria-labelledby="%s"' % i, 'aria-labelledby="%s"' % u)
    s = re.sub(r'<title[^>]*>.*?</title>', '', s, count=1)
    s = re.sub(r'^<svg ', '<svg class="%s" aria-hidden="true" focusable="false" ' % cls, s)
    s = re.sub(r' role="img"| aria-label(ledby)?="[^"]*"| width="[^"]*"| height="[^"]*"', '', s.split('>', 1)[0]) + '>' + s.split('>', 1)[1]
    return s
both = lambda p: svg(p % 'light', 'lt') + svg(p % 'dark', 'dk')
logo = both('design-system/core/assets/Logos/logo-horizontal-%s.svg')
bot = both('design-system/core/assets/Chatbot/chatbot-brace-box-%s.svg')
fm = lambda f: both('design-system/brand/feature-marks/' + f + '/%s/' + f + '.svg')
ico = lambda d: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="%s" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' % d
dest = [('Sweep', fm('sweep'), 0), ('Envs', fm('environments'), 0), ('Docs', fm('docs'), 0), ('Catalog', fm('catalog'), 0),
        ('Community', ico('M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'), 0),
        ('Factory', ico('M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2zM17 18h1M12 18h1M7 18h1'), 1)]
rail = '<nav id="rail" aria-label="AIToolbox">' + ''.join('<button type="button"%s><span class="ri">%s</span><span>%s</span></button>' % (' aria-current="page"' if a else '', i, t) for t, i, a in dest) + '</nav>'

# 3. the AIToolbox shell: header (logo, page context, Ask, user) and navigation rail
sub1('<div><div id="bt"></div><div id="bs"></div></div><button id="fab" aria-expanded="false">Ask</button></header>',
     '<span class="lg">' + logo + '</span><span class="vd" aria-hidden="true"></span><div class="pc"><div class="pt"><span class="pf">Software Factory · </span><span id="bt"></span></div><div id="bs"></div></div><span class="sp"></span><button id="fab" aria-expanded="false"><span class="cm">' + bot + '</span>Ask</button><span class="vd av0" aria-hidden="true"></span><span class="av" aria-hidden="true">SU</span></header>' + rail)

css = r"""
/* ---- AIToolbox design system: tokens 5.0.1, type, shapes and the app shell (header + navigation rail) ---- */
@font-face{font-family:'Toolbox Type';src:url('../../../design-system/core/fonts/ToolboxType-Regular.woff2') format('woff2');font-weight:500;font-style:normal;font-display:swap}
body{font-family:var(--font-body);background:var(--page)}
h1,h2,h3,button,.t,.pill,.tab,.chip,#tabs b,.num,th,summary,#side .brand,.cell b,.ct b,.box b{font-family:var(--font-ui)}
h1{font-weight:500;letter-spacing:0}h2,h3{letter-spacing:.1px}
button{border-color:var(--border-strong);border-radius:var(--radius)}
select,input,textarea{border-radius:4px;font-family:var(--font-body)}
.plain,.row,.lnk,.col,.stp,.nb0,.inl{border-radius:8px}.row{border-radius:0}
.chip{border-radius:8px}.chip[aria-pressed=true]{background:var(--sel);color:var(--on-sel);border-color:var(--sel)}.chip.bad[aria-pressed=true]{color:var(--on-sel)}
.tab[aria-pressed=true]{background:var(--sel);color:var(--on-sel);border-color:var(--sel)}
.cell{border-radius:8px}.ct,.box{border-radius:12px;background:var(--surface-low);border-color:var(--border)}
.panel{border-color:var(--border)}.dec{border-color:var(--fill-primary);background:var(--surface-low)}.state{background:var(--surface-low);border:1px solid var(--border)}
.pill{font-weight:500;letter-spacing:.3px}.num{background:var(--sel);color:var(--on-sel)}
button.main.run{background:var(--run);color:var(--on-run);border-color:var(--run)}
.lt,.dk{display:block}.dk{display:none}@media(prefers-color-scheme:dark){.lt{display:none}.dk{display:block}}
#bar{background:var(--nav);border-bottom:0;gap:12px;padding:0 8px}
#bar>.pc{flex:1;min-width:0}.pt{font:500 14px/20px var(--font-ui);letter-spacing:.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#bt{font:inherit}#bs{font:400 12px/16px var(--font-body)}
.lg,.vd,.sp,.av{display:none}.lg svg{height:32px;width:auto}
#bar>#fab{display:inline-flex;align-items:center;gap:6px;min-height:40px;min-width:0;padding:0 12px 0 6px;border:0;border-radius:8px;background:var(--ai-c);color:var(--on-ai-c);font:500 14px/20px var(--font-ui)}#fab[aria-expanded=true]{background:var(--ai-c);box-shadow:inset 0 0 0 2px var(--fill-accent)}
.cm svg{width:24px;height:24px}
#side{background:var(--nav);border-right:0}#tabs button{border-radius:var(--radius)}#tabs button[aria-current]{background:var(--sel);color:var(--on-sel)}#tabs b{background:var(--fill-primary);color:var(--on-primary)}
#rail{display:none}
#chat{background:var(--surface-2);border-color:var(--border)}.me{background:var(--sel);color:var(--on-sel)}.card{border-color:var(--border)}
@media(min-width:900px){
 body,body.chat{padding:144px 32px 40px 114px}
 #bar{left:0;right:0;top:0;bottom:auto;height:64px;padding:0 16px;background:var(--nav);z-index:13}
 #mb{display:none}#bar>.pc{display:block;flex:0 1 auto}.pf{display:inline}
 .lg{display:block;flex:none}.vd{display:block;flex:none;width:1px;height:32px;background:var(--border)}.sp{display:block;flex:1}
 .av{display:flex;flex:none;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:var(--sel);color:var(--on-sel);font:500 12px/1 var(--font-ui)}
 #bar>#fab{min-height:32px;height:32px;border-radius:8px;padding:0 12px 0 6px;background:var(--ai-c);color:var(--on-ai-c)}body.chat #fab{display:inline-flex}
 #rail{display:flex;position:fixed;top:66px;left:0;bottom:0;width:80px;flex-direction:column;align-items:center;gap:12px;padding:12px 0;background:var(--nav);z-index:12;overflow-y:auto}
 #rail button{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;min-height:0;padding:4px 0;border:0;border-radius:var(--radius);font:500 12px/16px var(--font-ui);letter-spacing:.5px;color:var(--text-secondary)}
 #rail .ri{position:relative;display:flex;align-items:center;justify-content:center;width:56px;height:32px;border-radius:var(--radius)}#rail svg{width:24px;height:24px}
 #rail button:hover .ri{background:var(--fill-ghost-hover)}#rail [aria-current]{color:var(--text-primary)}#rail [aria-current] .ri{background:var(--sel);color:var(--on-sel)}
 #rail [aria-current] .ri:before{content:"";position:absolute;left:0;top:4px;bottom:4px;width:3px;border-radius:3px;background:var(--fill-primary)}
 #side{top:66px;left:82px;right:0;bottom:auto;width:auto;max-width:none;height:56px;flex-direction:row;align-items:center;gap:16px;padding:0 32px;background:var(--page);border-bottom:1px solid var(--border);overflow:visible;z-index:7}
 #side .brand{display:none}
 #tabs{flex-direction:row;gap:0;flex:1 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;align-self:stretch}
 #tabs button{flex:none;width:auto;min-height:0;height:100%;padding:0 12px;gap:8px;border-radius:0;border-bottom:3px solid transparent;font:500 14px/20px var(--font-ui);color:var(--text-secondary);white-space:nowrap}
 #tabs svg{display:none}#tabs span{flex:none}
 #tabs button[aria-current]{background:none;color:var(--fill-primary);border-bottom-color:var(--fill-primary);font-weight:500}#tabs button:hover{background:var(--fill-ghost-hover)}
 #roles{flex:none;margin:0;padding:0;display:flex;gap:12px;align-items:center}#roles label{display:flex;align-items:center;gap:6px;white-space:nowrap}
 #roles select{width:auto;max-width:170px;min-height:36px;margin:0;padding:4px 8px;font-size:14px!important}
 body.chat main{max-width:calc(100vw - 146px - 430px)}
 #chat{height:min(620px,calc(100vh - 156px))}
 .mx.head{top:122px}
}
@media(min-width:900px) and (max-width:1199px){#roles label{font-size:0}#roles select{max-width:175px}.lg svg{height:28px}}
"""
sub1("</style></head>", css + "</style></head>")
sub1("btn('send',w.doms?'Confirm for '+DOM[S.dom].n:'Build and deploy the wagon','main')", "btn('send',w.doms?'Confirm for '+DOM[S.dom].n:'Build and deploy the wagon',w.doms?'main':'main run')")
sub1("<title>Software factory cockpit mockup</title>", "<title>Software Factory cockpit · AIToolbox</title>")
pathlib.Path(sys.argv[2]).write_text(src, encoding='utf-8')
print('ok', len(src))
