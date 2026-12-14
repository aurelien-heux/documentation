# Toolbox tooling

| Folder | What |
|---|---|
| `canvas/` | Generators of the canvas boards: labs (`*_lab_build.py`), Community prototype (`community_build.py`, `community-prototype-src/`), production vision (`vision_build2.py` and its parts, `vision-prototype-src/`), Architecture board (`architecture-board/`: data, logic, `build_arch.py`, `gen_graphs.py`), ArchiMate notation (`archimate_ds.py`), Agent run component boards (`agent_run_build.py`, writes `design-system/canvases/design-system/`), the Catalog feature mark lab (`catalog_mark_lab/`: `marks.py` holds the fifteen drawings, `board.py <marks dir> <feature-marks dir> <out.dc.html>` writes the board), checks (`markup_check.py`), standalone conversion (`convert.py` + `dc-standalone.js`). |

Python 3.11+, Node 20+. The scripts read the board sources in `toolbox/canvases/` and `design-system/canvases/`, and
the tokens in `design-system/core/`. The notation, colour-review and brand scripts are in
[`design-system/tooling/`](../../design-system/tooling/).
