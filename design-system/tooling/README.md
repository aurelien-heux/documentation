# Design-system tooling

| Folder | What |
|---|---|
| `archimate/` | ArchiMate notation 2.0: data, PlantUML and Mermaid themes (`export.py` writes `design-system/notation/`), example renders (`render.py`, needs `plantuml.jar` and `mmdc`), reference page (`page.py`). See its README. |
| `colour-review/` | The colour review of 2026-11-14: `gen.mjs` (option palettes with `@material/material-color-utilities`), `contrast.py`, `build.py` (the `ColourLab` board), `pal.mjs`, `apply_tokens.py` (tokens 5.0), `recolour.py` (board recolour 4.7 → 5.0.1). Paths at the top of each script point at the working folders used then; set them to your checkout before running. |
| `brand/` | `recolour_rasters.py`: recolours PNG and GIF brand exports from one purple to another in place (anti-aliased blends included, GIF frames and timing untouched). Used for #35307E → #39235F on the light logos and feature marks. Needs Pillow. `build_factory_mark.py`: the same for the Factory feature mark (conveyor), with `--chrome` to use an installed Chrome; `factory_mark_proposals.py` draws the eight proposals it was chosen from. `build_catalog_mark.py`: builds the Catalog feature mark (static, once and loop SVGs, lockup, and with `--raster` the PNGs and GIFs; needs fontTools, Playwright for Python, Pillow and a Manrope 800 font file for the lockup). |

Python 3.11+, Node 20+. The canvas generators, including the design-system boards (`agent_run_build.py`,
`ds_showcase.py`), are in [`toolbox/tooling/canvas/`](../../toolbox/tooling/canvas/): they share one shell library.
