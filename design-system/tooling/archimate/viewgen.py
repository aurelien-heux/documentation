"""View generator, layered kind: one YAML view and the model elements it names -> PlantUML and Mermaid sources in the
AIToolbox notation. Same output shape as samples.gen_layered(), for any model.

    from viewgen import layered
    puml, mmd = layered(model, view)      # model: {id: {id, type, name, short?, agent?}}, view: dict of a views/*.yaml

View keys: id, title, elements, relations [{type, from, to, label?}], and optionally
  direction: TB (default, layers stacked) | LR (left to right, for chains inside one layer)
  groups: [{name, elements}]   groupings drawn inside the layer of their elements
  changes: {element id: added | changed | removed}   and `change:` on a relation: the change view of a gap.
      layered(model, view, state="changes")  every element, with its change mark written in the label
      layered(model, view, state="baseline") what exists today: nothing added, no mark
      layered(model, view, state="target")   what will exist: nothing removed, no mark
  marks: {added: "built, not designed", removed: ...}   other words for the marks on relations, when the two
      states are not "today" and "target" (a design and its code, for instance)
  Layer colours stay: a change is said in words (+ Added, ~ Changed, - Removed), never by a colour alone.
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


MARK = {"added": "+ Added", "changed": "~ Changed", "removed": "- Removed"}


def _label(x, br, width, change=None):
    name = br.join(textwrap.wrap(x.get("short") or x["name"], width)).replace('"', "'")
    head = f'<b>{x["id"]}</b>{br}'
    if not change:
        return head + name
    if change == "removed":
        name = br.join(f"<s>{l}</s>" for l in name.split(br))
    return f'<b>{MARK[change]}</b>' + br + head + name


def _state(view, state):
    """The elements and relations of a view in one state, and the change of each element (changes state only)."""
    ch = view.get("changes") or {}
    drop = {"baseline": "added", "target": "removed"}.get(state)
    ids = [i for i in view["elements"] if not drop or ch.get(i) != drop]
    rels = [r for r in view.get("relations") or [] if (not drop or r.get("change") != drop) and r["from"] in ids and r["to"] in ids]
    return ids, rels, (ch if state == "changes" else {}), state == "changes"


def layered(model, view, width=26, state="changes"):
    ids, rels, ch, marked = _state(view, state)
    els = [model[i] for i in ids]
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
                c = ch.get(x["id"])
                pu.append(f'  {e["pu"]}({a}, "{_label(x, chr(92) + "n", width, c)}")')
                mm.append(f'    {a}@{{ shape: {e["mm"]}, label: "{_label(x, "<br>", width, c)}" }}')
        if open_group:
            pu.append("  AX_End()"); mm.append("    end")
        pu.append("AX_End()")
        mm.append("  end")
    pu.append("")
    lay_of = lambda i: LAYER_ORDER.index(element_type(model[i])["layer"])
    for r in rels:
        rr = REL[r["type"]]
        lab = r.get("label", "")
        if marked and r.get("change"):
            word = (view.get("marks") or {}).get(r["change"], r["change"])     # a view can name its own states
            lab = word + (": " + lab if lab else "")     # no leading + or -: PlantUML reads them as list bullets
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
    for c in ("added", "changed", "removed"):
        hit = [alias(i) for i in ids if ch.get(i) == c]
        if hit:
            mm.append(f'  class {",".join(hit)} {c}')
    return "\n".join(pu), "\n".join(mm)
