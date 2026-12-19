# AIToolbox · documentation and design workspace

Everything behind AIToolbox (formerly Devtoolbox) and the products built in its shell: the shared design system
(tokens, brand, Angular and React libraries, architecture notation) and, per product, the architecture, documents,
design canvases and mockups. The live versions are Claude artifacts (links in
[`artifact-index.md`](artifact-index.md)); this repository is their source of record.

## Layout

One folder for what every product shares, then one folder per product.

| Folder | What it holds | Start with |
|---|---|---|
| [`design-system/`](design-system/) | The visual core, shared by every product: `core/` (tokens 5.0.1, rules, one folder per component, assets), `brand/` (production brand files), `angular/` (theme files and `@aitoolbox/ui`), `react/` (`@aitoolbox/react`), `notation/` (ArchiMate notation 2.0), `canvases/`, `docs/`, `tooling/`. | [`design-system/README.md`](design-system/README.md) |
| [`toolbox/`](toolbox/) | AIToolbox, the product: `architecture/`, `docs/` (domain, product, process), `canvases/` (catalog, ideas and questions, labs, prototypes), `mockups/`, `tooling/` (canvas generators). | [`toolbox/README.md`](toolbox/README.md) |
| [`creep/`](creep/) | CREEP, the Continuous Recruitment Engine & Engagement Platform, a module of the toolbox: `architecture/` (TOGAF scoping), `docs/`, `canvases/`, `mockups/` (React, on `@aitoolbox/react`). | [`creep/README.md`](creep/README.md) |
| [`software-factory/`](software-factory/) | Software Factory, the knowledge-driven, AI-native solution lifecycle for IT teams: `architecture/` (the Product Strategy & Architecture Blueprint), `docs/`, `canvases/`, `mockups/` (the cockpit). | [`software-factory/README.md`](software-factory/README.md) |
| [`archive/`](archive/) | History only: the pre-restart knowledge-base example (LikeC4, notation 1.x) and the pre-restart architecture pages. | [`archive/README.md`](archive/README.md) |

### Product folders

Every product folder has the same shape, so a new product starts as a copy of the skeleton:

| Folder | Holds |
|---|---|
| `architecture/` | TOGAF documents, architecture decisions and notes of the product. |
| `docs/` | Everything else written about the product: domain, product specifications, process. |
| `canvases/` | Design canvases as source files, one folder per canvas (`canvas.json` + one `.dc.html` per board). |
| `mockups/` | Coded mockups and prototypes (React on `@aitoolbox/react`, or Angular on `@aitoolbox/ui`). |
| `tooling/` | Scripts that generate the product's canvases or documents. Only where there are some. |

A product never copies design-system files: it depends on `design-system/react` or `design-system/angular/ui`, and
reads tokens and brand files from `design-system/core` and `design-system/brand`.

## Conventions

- One source per thing: the design tokens live in `design-system/core/tokens.json`; `design-system/core/tokens.css`,
  `design-system/brand/css/tokens.css`, the Angular themes, `design-system/angular/ui` and `design-system/react` follow
  it (the React package generates its token CSS from `tokens.json` at build time).
- What two products share goes to `design-system/`; what one product owns stays in its folder.
- No archives and no build output in the repository (`.gitignore`): build the libraries, the mockups and the
  standalone canvas pages locally.
- Content in English (`toolbox/docs/product/mcp-introduction-strategy.fr.md` is the French original).

## History

- 2026-12-19: Software Factory TOGAF architecture document (`software-factory/architecture/architecture.md`) and the
  cockpit designed from it (`software-factory/mockups/cockpit-architecture/`).
- 2026-12-16: Software Factory cockpit redesigned from the blueprint (`software-factory/mockups/cockpit-blueprint/`);
  `StatTile`, `LevelMeter` and `QuadrantChart` added to the design system.
- 2026-12-16: Software Factory Product Strategy & Architecture Blueprint (`software-factory/architecture/`): YAML model
  and 67 views, diagrams generated in the architecture notation by the new view generator
  (`design-system/tooling/archimate/viewgen.py`).
- 2026-12-16: Software Factory cockpit in React, slice 1 (`software-factory/mockups/cockpit-react/`); `StepTrack`,
  `DataList` and `List` added to `@aitoolbox/react`.
- 2026-12-16: Factory feature mark (`design-system/brand/feature-marks/factory/`, the conveyor), in the React and
  Angular packages and on the rail of the Software Factory cockpit.
- 2026-12-16: added the cockpit mockup of the Software Factory (`software-factory/mockups/cockpit/`), then restyled it
  with the AIToolbox design system and shell (`software-factory/tooling/restyle-cockpit.py`).
- 2026-12-16: added the product folder `software-factory/` (software factory and artifact versioning) as an empty
  skeleton.
- 2026-12-14: reorganised by design system and by product. Moves: `packages/aitoolbox-ui` → `design-system/angular/ui`,
  `packages/aitoolbox-react` → `design-system/react`, `brand/` → `design-system/brand/`, the former `design-system/`
  files → `design-system/core/`, `design-system/archimate` and `architecture/pages` → `design-system/notation/`,
  `canvases/` → `toolbox/canvases/` (the design-system canvas → `design-system/canvases/`), `docs/` →
  `toolbox/architecture/` and `toolbox/docs/` (design-system notes → `design-system/docs/`), `tooling/` →
  `toolbox/tooling/` and `design-system/tooling/`, `backup/` → `archive/`, `docs/artifact-index.md` → `artifact-index.md`.
- Until 2026-11-14 this repository held uploaded zips, exports and loose pages. That state is kept on the branch
  `archive/2026-11-14-uploads` (zips of the brand 3.3 / 4.1 / 4.5 packages, the 2026-10-28…30 exports, the
  architecture, vision-review and intake-tracks updates, the `@aitoolbox/ui` 1.0.0 tarball, the 4.5 mockups and
  storybook).
