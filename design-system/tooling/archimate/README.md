# ArchiMate notation generator (Notation 2.0)

Generates the PlantUML and Mermaid themes, the example diagrams and the reference page of the ArchiMate notation.
Run every script from this folder.

| File | What |
|---|---|
| `axdata.py` | Notation data: version, colour roles (tokens 5.0.1), layers, 62 element types (model prefix, PlantUML procedure and stereotype, Mermaid shape), relationships, change marks, performers. |
| `notation-1x.json` | Notation 1.x data the element list, layers and glyphs come from. |
| `glyph_paths.json` | Type glyphs as SVG paths with explicit closes (PlantUML sprites ignore `rect`, `circle` and `Z`). |
| `pu_stereo.json` | PlantUML `archimate` stereotype per element type. |
| `themes.py` | `puml_theme()` and `mermaid_theme()`. |
| `samples.py` | The YAML view and the PlantUML and Mermaid sources of each diagram kind. |
| `viewgen.py` | The view generator for the layered kind: `layered(model, view)` returns the PlantUML and Mermaid sources of any YAML view (direction, groupings, element IDs in the labels). Used by `software-factory/tooling/build-blueprint.py`. |
| `content.py` | Page content: diagram kinds and their rules, components, what was taken out. |
| `export.py` | Writes `design-system/notation/theme/` and `design-system/notation/examples/`. |
| `render.py` | Renders every example in both renderers and both themes to `out/svg/`. |
| `page.py`, `page.css`, `page.js` | Builds `out/site/index.html`, the reference page (copy it to `design-system/notation/pages/archimate-notation.html`). |

## Run

```sh
python3 export.py                     # theme files and examples into design-system/notation/
python3 render.py                     # out/svg/<kind>-<renderer>-<theme>.svg
python3 page.py                       # out/site/index.html
cp out/site/index.html ../../notation/pages/archimate-notation.html
```

Needs Python 3.11+, Java 17+ with `plantuml.jar` 1.2026.8 in this folder (from the npm package `plantuml-cli`, or
plantuml.com), and Mermaid CLI 11.16 (`npm i -g @mermaid-js/mermaid-cli`, command `mmdc`). `out/` and the jar are not
committed.

## Views that show a change

A view can say what a change does to the model, and `viewgen.layered(model, view, state=...)` draws it in three states:

```yaml
changes: { INT-CAD-21: added, CMP-CAD-07: changed, INT-CAD-03: removed }   # on elements
relations:
  - { from: CMP-CAD-07, to: INT-CAD-21, type: serving, change: added }       # on relations
marks: { added: "built", removed: "designed" }                               # optional words for relation marks
```

`state="changes"` draws everything with its mark ("+ Added", "~ Changed", "- Removed" in the element, as words and never by colour alone), `"baseline"` leaves out what is added, `"target"` leaves out what is removed.

