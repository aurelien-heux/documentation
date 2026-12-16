#!/usr/bin/env python3
"""Builds the diagrams and the page of the Software Factory blueprint.

    python3 software-factory/tooling/build-blueprint.py [path/to/plantuml.jar]

Reads  software-factory/architecture/model/*.yaml and views/*.yaml
Writes software-factory/architecture/diagrams/<view>.puml, .mmd, .svg (light) and -dark.svg
       software-factory/architecture/pages/blueprint.html   blueprint.md as one page, diagrams inlined, light and dark
       out/blueprint-mermaid.md                              blueprint.md with each diagram as a Mermaid block (not committed)

The sources come from design-system/tooling/archimate/viewgen.py (AIToolbox notation 2.0). Needs Python 3.11+ with
PyYAML, Java 17+, plantuml.jar 1.2026.8 (npm package plantuml-cli) and pandoc."""
import base64, glob, html, json, os, re, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ARCH = os.path.join(ROOT, "software-factory", "architecture")
GEN = os.path.join(ROOT, "design-system", "tooling", "archimate")
THEME = "../../../design-system/notation/theme/aitoolbox.puml"
JAR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(GEN, "plantuml.jar")
os.chdir(GEN); sys.path.insert(0, GEN)
import yaml
from viewgen import layered

model = {}
for f in sorted(glob.glob(ARCH + "/model/*.yaml")):
    for x in yaml.safe_load(open(f)):
        model[x["id"]] = x
views = [yaml.safe_load(open(f)) for f in sorted(glob.glob(ARCH + "/views/*.yaml"))]
MT = json.load(open(os.path.join(ROOT, "design-system", "notation", "theme", "aitoolbox-mermaid.json")))
D = ARCH + "/diagrams"
os.makedirs(D, exist_ok=True); os.makedirs(ARCH + "/pages", exist_ok=True); os.makedirs(ROOT + "/out", exist_ok=True)
mmd, dark = {}, []
for v in views:
    pu, mm = layered(model, v)
    pu = pu.replace("!include aitoolbox.puml", "!include " + THEME)
    open(f"{D}/{v['id']}.puml", "w").write(pu + "\n")
    open(f"{D}/{v['id']}.mmd", "w").write(mm + "\n")
    used = set(re.findall(r"^  class \S+ (\S+)$", mm, re.M))
    mmd[v["id"]] = mm + "\n" + "\n".join("  " + c for c in MT["light"]["classDefs"] if c.split()[1] in used)
    p = f"{D}/{v['id']}-dark.puml"; dark.append(p)
    open(p, "w").write(pu.replace("!include", '!$AX_THEME = "dark"\n!include', 1) + "\n")
r = subprocess.run(["java", "-jar", JAR, "-tsvg", D + "/*.puml"], capture_output=True, text=True)
err = "\n".join(l for l in r.stderr.splitlines() if "Picked up" not in l)
if err.strip():
    sys.exit("PLANTUML: " + err[-2000:])
for p in dark:
    os.remove(p)
print(len(views), "views rendered, light and dark")

# ---- the page ---------------------------------------------------------------------------------------------------
V = {v["id"]: v for v in views}
md = open(ARCH + "/blueprint.md").read()
md = re.sub(r"\A---\n.*?\n---\n", "", md, flags=re.S)
IMG = re.compile(r"^!\[(.*?)\]\(diagrams/(.*?)\.svg\)$", re.M)
open(ROOT + "/out/blueprint-mermaid.md", "w").write(IMG.sub(lambda m: "```mermaid\n" + mmd[m.group(2)] + "\n```", open(ARCH + "/blueprint.md").read()))
body = subprocess.run(["pandoc", "-f", "gfm", "-t", "html", "--no-highlight"], input=md, capture_output=True, text=True, check=True).stdout


def uri(path):
    return "data:image/svg+xml;base64," + base64.b64encode(open(path, "rb").read()).decode()


def alt(v):
    name = lambda i: f"{i} {model[i].get('short') or model[i]['name']}"
    rel = "".join(f"<li>{html.escape(name(r['from']))} <i>{r['type']}{' (' + r['label'] + ')' if r.get('label') else ''}</i> {html.escape(name(r['to']))}</li>" for r in v.get("relations") or [])
    els = ", ".join(html.escape(name(i)) for i in v["elements"])
    return f"<details><summary>Text alternative · {len(v['elements'])} elements, {len(v.get('relations') or [])} relations</summary><p>{els}</p><ul>{rel}</ul></details>"


def figure(m):
    v = V[m.group(1)]
    return (f'<figure class="dg" id="{v["id"]}"><figcaption><span>ArchiMate view · {html.escape(str(v["archimate"]))}</span></figcaption>'
            f'<div class="dg-scroll"><picture><source media="(prefers-color-scheme: dark)" srcset="{uri(f"{D}/{v["id"]}-dark.svg")}">'
            f'<img alt="{html.escape(v["title"])}" src="{uri(f"{D}/{v["id"]}.svg")}"></picture></div>{alt(v)}</figure>')


body = re.sub(r'<p><img\s+src="diagrams/(.*?)\.svg"[^>]*/?></p>', figure, body)
body = re.sub(r"<table>", '<div class="tw"><table>', body).replace("</table>", "</table></div>")
toc = "".join(f'<a href="#{i}">{t}</a>' for i, t in re.findall(r'<h2 id="(.*?)">(.*?)</h2>', body))
CSS = """
:root{color-scheme:light dark;--bg:#fffbff;--s1:#faf4ff;--s2:#f2ebfa;--tx:#1c1b1e;--mu:#48454e;--ol:#cac4cf;--pr:#39235f;--pc:#e3dfff;--opc:#14085e;--ai:#278383}
@media (prefers-color-scheme:dark){:root{--bg:#14121e;--s1:#1d1a27;--s2:#2b2836;--tx:#ece5f8;--mu:#cac3dc;--ol:#494458;--pr:#c4c0ff;--pc:#413c8a;--opc:#e3dfff;--ai:#80d5d4}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.55 "Open Sans",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-text-size-adjust:100%}
.top{position:sticky;top:0;z-index:5}
header.sub{background:var(--s1);border-bottom:1px solid var(--ol);padding:10px 20px;display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}
header.sub b{font:600 15px/1.3 "Toolbox Type","Open Sans",system-ui,sans-serif;color:var(--pr)}
header.sub span{font-size:13px;color:var(--mu)}
.chip{font-size:12px;border:1px solid var(--ol);border-radius:8px;padding:1px 8px;color:var(--mu)}
nav{display:flex;gap:6px;overflow-x:auto;padding:8px 20px;border-bottom:1px solid var(--ol);background:var(--bg);scrollbar-width:thin}
nav a{white-space:nowrap;font-size:13px;color:var(--tx);text-decoration:none;padding:4px 10px;border-radius:8px;background:var(--s2)}
nav a:hover,nav a:focus-visible{background:var(--pc);color:var(--opc)}
main{max-width:1100px;margin:0 auto;padding:8px 20px 80px}
h1{display:none}
h2{font:600 24px/1.25 "Toolbox Type","Open Sans",system-ui,sans-serif;color:var(--pr);margin:48px 0 8px;scroll-margin-top:120px}
h3{font:600 18px/1.3 "Toolbox Type","Open Sans",system-ui,sans-serif;margin:32px 0 8px;scroll-margin-top:120px}
p,li{max-width:80ch}a{color:var(--pr)}
code{font:13px/1.4 ui-monospace,Menlo,Consolas,monospace;background:var(--s2);border-radius:4px;padding:1px 4px}
pre{background:var(--s2);border-radius:8px;padding:12px;overflow-x:auto}pre code{background:none;padding:0}
blockquote{margin:16px 0;padding:10px 16px;border-left:3px solid var(--ai);background:var(--s1);border-radius:0 8px 8px 0}
blockquote p{margin:0}
.tw{overflow-x:auto;margin:12px 0 20px;border:1px solid var(--ol);border-radius:8px}
table{border-collapse:collapse;width:100%;font-size:14px}
th,td{text-align:left;vertical-align:top;padding:7px 10px;border-bottom:1px solid var(--ol)}
th{background:var(--s2);font-weight:600;white-space:nowrap}tr:last-child td{border-bottom:0}
figure.dg{margin:16px 0 24px;border:1px solid var(--ol);border-radius:8px;background:var(--bg);overflow:hidden;scroll-margin-top:120px}
figure.dg figcaption{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;padding:8px 12px;background:var(--s1);border-bottom:1px solid var(--ol);font-size:14px}
figure.dg figcaption span{font-size:12px;color:var(--mu)}
.dg-scroll{overflow-x:auto;padding:12px;text-align:center}
.dg-scroll img{max-width:100%;height:auto}
@media (max-width:700px){.dg-scroll img{max-width:none;max-height:none}main{padding:8px 12px 60px}header.sub,nav{padding-left:12px;padding-right:12px}header.sub .chip{display:none}}
details{border-top:1px solid var(--ol);padding:6px 12px;font-size:13px;color:var(--mu)}
summary{cursor:pointer}details ul{margin:6px 0;padding-left:18px}details li{max-width:none}
figure.dg + p > em:only-child{font-size:13px;color:var(--mu)}
"""
page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Software Factory blueprint</title>
<meta name="claude:search" content="Software Factory product strategy and architecture blueprint (TOGAF): motivation, strategy, product vision, value proposition, baseline and target architecture, service map, gap analysis, roadmap, value framework, operating model, AI SDLC maturity audit, with 67 ArchiMate views in the AIToolbox notation.">
<style>{CSS}</style></head><body>
<div class="top"><header class="sub"><b>Software Factory · Product Strategy &amp; Architecture Blueprint</b><span>Working draft V0.1</span><span class="chip">Source classification: Internal</span><span class="chip">{len(views)} views · AIToolbox notation 2.0</span></header>
<nav aria-label="Sections">{toc}</nav></div>
<main>{body}</main></body></html>"""
open(ARCH + "/pages/blueprint.html", "w").write(page)
print("page", round(len(page) / 1e6, 2), "MB")
