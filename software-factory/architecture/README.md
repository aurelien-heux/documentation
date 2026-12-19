# Software Factory architecture

TOGAF documents, architecture decisions and notes of the Software Factory product.

| Path | What |
|---|---|
| [`blueprint.md`](blueprint.md) | **Product Strategy & Architecture Blueprint**, working draft V0.1: motivation, transformation strategy, product vision, value proposition, baseline and target architecture, product service map, gap analysis, roadmap, value framework, operating model, AI SDLC maturity audit. 67 ArchiMate views. |
| [`architecture.md`](architecture.md) | **TOGAF architecture document** of the software factory (SoFy), draft of 16 December 2026 updated on 19 December: principles and gates, deliverables, lean and standard path, the eight steps and four workflows, data and application architecture, technology, gaps, migration plan, wagons, autonomy, programs and projects, risks and open decisions. Its 16 views are not in the repository. |
| [`model/`](model/) | The elements of the model, one YAML file per family (277 elements, IDs of the source model). |
| [`views/`](views/) | One YAML view per diagram: its elements and relations. |
| [`diagrams/`](diagrams/) | Generated from the views in the AIToolbox architecture notation: PlantUML source, Mermaid source, SVG in light and dark. Do not edit by hand. |
| [`pages/blueprint.html`](pages/blueprint.html) | The blueprint as one page with the diagrams inlined. Live: https://claude.ai/artifact/XmrqxYUTm1FnZuPQcBWi2y |

To change a diagram, edit its view (or the element in `model/`) and run
`python3 software-factory/tooling/build-blueprint.py path/to/plantuml.jar`. The view generator is
[`design-system/tooling/archimate/viewgen.py`](../../design-system/tooling/archimate/viewgen.py).

The blueprint is the strategy (why, and which services); the architecture document is the solution and its delivery plan (how, who and when). Their models are not merged yet: plateaus, work packages, autonomy and KPIs differ.

The blueprint was transcribed on 2026-12-16 from screen recordings of its source; what to check is listed in its
"Transcription notes".
