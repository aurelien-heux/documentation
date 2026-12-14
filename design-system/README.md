# Design system

The visual core shared by AIToolbox and every product built in its shell (CREEP and the ones to come): tokens, rules,
brand files, and the two component libraries, Angular and React.

| Folder | What it holds | Start with |
|---|---|---|
| [`core/`](core/) | The framework-neutral source, tokens 5.0.1 (the Sweep palette): `tokens.json` (source), `tokens.css`, colour roles and principles, `component-rules.md`, `angular-material.md`, one folder per component (rules + preview), the asset groups (logos, state marks, chatbot, feature marks). This folder is the source of the AIToolbox Design System artifact (`manifest.json`, `design-system.json`): keep its internal layout. | [`core/README.md`](core/README.md) |
| [`brand/`](brand/) | Production brand files: logos and wordmark, favicon and app icon, loaders and progress indicators, state marks, feature marks, `css/` (tokens with `--md-sys-color-*`, loaders, tooltips), the Toolbox Type font. | [`brand/README.md`](brand/README.md) |
| [`angular/`](angular/) | `theme/`: the Angular Material theme files (M2 and M3, breakpoints, `mat-sys-bridge.css`). `ui/`: the Angular workspace of `@aitoolbox/ui`, the component library (ng-packagr) and its showcase app. | [`angular/ui/README.md`](angular/ui/README.md) |
| [`react/`](react/) | `@aitoolbox/react`: the design system for React on ReUI (shadcn/ui primitives on Radix, Tailwind CSS v4), the AIToolbox components, and a gallery of every component in light and dark. | [`react/README.md`](react/README.md) |
| [`notation/`](notation/) | The ArchiMate notation 2.0: PlantUML and Mermaid themes, one example per diagram kind, and the rendered reference page (`pages/archimate-notation.html`). | [`notation/README.md`](notation/README.md) |
| [`canvases/`](canvases/) | `design-system/`: the design-system Design canvas (foundations, components, app shell, brand, agent run). | [`../toolbox/canvases/README.md`](../toolbox/canvases/README.md) |
| [`docs/`](docs/) | Design-system notes: the colour review (tokens 5.0 decision), feature marks, the notation components. | — |
| [`tooling/`](tooling/) | Generators of the notation (`archimate/`), the colour review lab (`colour-review/`), the raster recolour script (`brand/`). | [`tooling/README.md`](tooling/README.md) |

## Who reads what

- `react/` generates its token CSS from `core/tokens.json` and its brand data from `core/assets/Logos` and
  `brand/feature-marks` (`npm run build:lib`).
- `angular/ui/` keeps its own copy of the tokens and logos under `projects/ui/` and regenerates from it (`npm run tokens`).
- Products depend on one of the two libraries, for example `"@aitoolbox/react": "file:../../design-system/react"` in
  `creep/mockups/package.json`.
