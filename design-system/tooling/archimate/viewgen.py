"""View generator, layered kind: one YAML view and the model elements it names -> PlantUML and Mermaid sources in the
AIToolbox notation. Same output shape as samples.gen_layered(), for any model.

    from viewgen import layered
    puml, mmd = layered(model, view)      # model: {id: {id, type, name, short?, agent?}}, view: dict of a views/*.yaml

View keys: id, title, elements, relations [{type, from, to, label?}], and optionally
  direction: TB (default, layers stacked) | LR (left to right, for chains inside one layer)
  groups: [{name, elements}]   groupings drawn inside the layer of their elements
Element types are the YAML names of the model (goal, role, process...) or, for the types the model vocabulary does not
name yet, the notation ids (course-of-action, value, application-function, product, plateau, gap, work-package)."""
import re
import textwrap
from axdata import EL, RELATIONSHIPS

REL = {r["id"]: r for r in RELATIONSHIPS}
YAML_TYPE = {e["yaml"]: e["id"] for e in EL.values() if e["yaml"]}
LAYER_ORDER = ["motivation", "strategy", "business", "application", "technology", "physical", "implementation", "other"]
LAYER_TITLE = {"motivation": "Motivation", "strategy": "Strategy", "business": "Business", "application": "Application",
               "technology": "Technology", "physical": "Physical", "implementation": "Implementation & migration", "other": "Other"}


def element_type(x):
    """Notation element of a model element."""
    return EL[YAML_TYPE.get(x["type"], x["type"])]


def alias(i):
    return re.sub(r"[^A-Za-z0-9]", "_", i)


def _label(x, br, width):
    name = x.get("short") or x["name"]
    return f'<b>{x["id"]}</b>{br}' + br.join(textwrap.wrap(name, width)).replace('"', "'")


def layered(model, view, width=26):
    els = [model[i] for i in view["elements"]]
    lr = view.get("direction", "TB") == "LR"
    by_layer = {}
    for x in els:
        e = element_type(x)
        by_layer.setdefault(e["layer"], []).append((x, e))
    group_of = {i: g["name"] for g in view.get("groups", []) for i in g["elements"]}
    pu = ["@startuml", "!include aitoolbox.puml", "hide stereotype"] + (["left to right direction"] if lr else []) + [f'title {view["title"]}', ""]
    mm = ["flowchart " + ("LR" if lr else "TB")]
    gn = 0
    for lay in LAYER_ORDER:
        if lay not in by_layer:
            continue
        pu.append(f'AX_Layer(L_{lay}, "{LAYER_TITLE[lay]}")')
        mm.append(f'  subgraph L_{lay}["{LAYER_TITLE[lay]}"]')
        mm.append("    direction " + ("TB" if lr else "LR"))
        open_group = None
        for x, e in sorted(by_layer[lay], key=lambda p: list(dict.fromkeys(group_of.values())).index(group_of[p[0]["id"]]) if p[0]["id"] in group_of else -1):
            g = group_of.get(x["id"])
            if g != open_group:
                if open_group:
                    pu.append("  AX_End()"); mm.append("    end")
                if g:
                    gn += 1
                    pu.append(f'  AX_Group(GRP_{gn}, "{g}")'); mm.append(f'    subgraph GRP_{gn}["{g}"]')
                open_group = g
            a = alias(x["id"])
            if x.get("agent"):
                pu.append(f'  AX_Agent({a}, "{_label(x, chr(92) + "n", width)}")')
                mm.append(f'    {a}@{{ shape: {e["mm"]}, label: "{_label(x, "<br>", width)}<br><small>✦ agent</small>" }}')
            else:
                pu.append(f'  {e["pu"]}({a}, "{_label(x, chr(92) + "n", width)}")')
                mm.append(f'    {a}@{{ shape: {e["mm"]}, label: "{_label(x, "<br>", width)}" }}')
        if open_group:
            pu.append("  AX_End()"); mm.append("    end")
        pu.append("AX_End()")
        mm.append("  end")
    pu.append("")
    lay_of = lambda i: LAYER_ORDER.index(element_type(model[i])["layer"])
    for r in view.get("relations") or []:
        rr = REL[r["type"]]
        lab = r.get("label", "")
        up = not lr and lay_of(r["to"]) < lay_of(r["from"])
        args = [alias(r["from"]), alias(r["to"])] + ([f'"{lab}"'] if lab or up else []) + (['"up"'] if up else [])
        pu.append(f'{rr["proc"]}(' + ", ".join(args) + ")")
        mm.append(f'  {alias(r["from"])} {rr["mm"]}|{r["type"] + (": " + lab if lab else "")}| {alias(r["to"])}')
    pu.append("@enduml")
    for lay in by_layer:
        mm.append(f'  class {",".join(alias(x["id"]) for x, _ in by_layer[lay])} {lay}')
        mm.append(f'  class L_{lay} layer')
    for k in range(gn):
        mm.append(f'  class GRP_{k + 1} grouping')
    return "\n".join(pu), "\n".join(mm)
