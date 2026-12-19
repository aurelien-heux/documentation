# @aitoolbox/react

The AIToolbox design system for React: the same tokens (5.0.1, the Sweep palette), colour roles, type pairing, shape
scale and component rules as the Angular library [`@aitoolbox/ui`](../angular/ui/), built on
[ReUI](https://reui.io) — shadcn/ui primitives on Radix, Tailwind CSS v4.

| Path | What |
|---|---|
| `src/styles/` | `index.css` (the one import), `tokens.css` and `typescale.css` (generated from `design-system/core/tokens.json`), `theme.css` (shadcn and ReUI variables → AIToolbox roles, Tailwind colours, 16 px shape ceiling, `ait-focus` / `ait-state` / `ait-data` utilities), `components.css` (progress and loader motion), `shadcn.css` (the shadcn data-* variants). |
| `src/components/ui/` | shadcn/ui primitives as ReUI ships them (Radix base, Nova style), re-skinned to the AIToolbox component rules. |
| `src/components/reui/` | ReUI primitives: Alert, Badge, Stepper, Timeline, Frame. |
| `src/aitoolbox/` | AIToolbox components: Logo, FeatureMark, ChatbotMark, StateMark, StatusChip, LogLevel, FilterChip, InputChip, AiChip, ChipSet, RunButton, RunTextButton, IconButton, DisabledReason, PenOrbit, GuideLine, WorkingDots, ConstructorProgress, BrandLoader, EmptyState, Banner, Toaster + `snackbar()`, ConfirmDialog, TextField, Subheader, NavigationRail, SearchAsk, AppHeader, AppShell, Discussion, RunStatusChip, RunStrip, ReviewGate, StageCard. |
| `src/lib/` | `cn()` (tailwind-merge that knows the `type-*` utilities), `ThemeProvider` / `useTheme`, `tokens.ts` (generated). |
| `gallery/` | Every component in light and dark, built as one HTML file. |
| `tools/` | `build-tokens.mjs`, `build-brand.mjs` (logos and feature marks from the repo's brand files), `vendor-reui.py` + `aitoolbox-skin.py` (update the primitives from ReUI), `fix-dts.mjs`. |

## Use it in an app

React 19 and Tailwind CSS v4 (the `@tailwindcss/vite` plugin, or PostCSS).

```css
/* src/app.css */
@import "@aitoolbox/react/styles.css";
@source "./";
```

```tsx
import { ThemeProvider, TooltipProvider, AppShell, AppHeader, NavigationRail, RunButton, StatusChip, Toaster } from "@aitoolbox/react"

<ThemeProvider defaultTheme="system">   {/* puts .dark / .light and data-theme on <html> */}
  <TooltipProvider>
    <AppShell header={<AppHeader feature="Sweep · Runs" user={{ name: "Aurélien Heux", initials: "AH" }} />}
              rail={<NavigationRail active="sweep" onSelect={go} />}>
      <RunButton>New run</RunButton> <StatusChip state="error">Failed</StatusChip>
    </AppShell>
    <Toaster />
  </TooltipProvider>
</ThemeProvider>
```

Open Sans comes from Google Fonts (`family=Open+Sans:wght@400;600`); Toolbox Type ships in `src/fonts/` and is declared by
the theme. Every AIToolbox role is a Tailwind colour under its own name (`bg-tertiary-container`,
`text-on-ai-container`, `border-outline-variant`…); `type-label-large` and the other `type-*` utilities set the whole
Material type style (family, size, line height, weight, tracking). The `secondary` colour is shadcn's tonal fill (the
pale purple `secondary-container`); the AIToolbox secondary role is `secondary-role`.

## How the design system maps onto ReUI / shadcn

| shadcn / ReUI variable | AIToolbox role |
|---|---|
| `background` / `foreground` | `surface` / `on-surface` |
| `card` | `surface-container-lowest` (elevated cards, panels) |
| `popover` | `surface-container` (menus, select panels); dialogs use `surface-container-high` |
| `primary` | `primary` — the Sweep purple #39235F in light, the lavender #C4C0FF in dark |
| `secondary` | `secondary-container` — the tonal fill |
| `muted` / `muted-foreground` | `surface-container-high` / `on-surface-variant` |
| `accent` | the hover layer on neutral surfaces: `primary` at 6 % (never grey) |
| `destructive` | `error` |
| `border` / `input` / `ring` | `outline-variant` / `outline` / `primary` |
| ReUI `success`, `warning`, `info`, `invert` | `success`, `warning`, `primary` (info is the one status in primary), `inverse-surface`; their `-foreground` is the `on-*-container` text |
| `radius-*` | xs 4 · sm 8 · md 12 · lg 16, and everything above lg is 16 (the ceiling); `rounded-full` only for circles |

The component rules applied to the primitives (`tools/aitoolbox-skin.py` and the hand edits listed in
`src/components/README.md`): buttons 40 px, radius 16, label-large, filled / tonal / elevated / outlined / text /
destructive-as-text / Run (lime `tertiary-container`, Sweep purple label) / run-text; fields outlined 56 px, radius 4,
focused 2 px primary without a ring; checkbox 18 px, radio 20 px, switch 52 × 32; primary tabs 48 px with the 3 px
indicator; menus and selects on `surface-container`, radius 4, 48 px rows, selected option `secondary-container`;
dialogs `surface-container-high`, radius 16, 24 px padding, scrim 32 %; plain tooltips on the inverse surface without
a caret; snackbars on the inverse surface, one at a time. State layers are the content colour at 6 % (hover) and 10 %
(pressed); keyboard focus is a 2 px primary ring with a 2 px gap, and nothing after a mouse click.

## Commands

```bash
npm install
npm run dev             # gallery on a dev server
npm run typecheck
npm run build:lib       # tokens + brand generation, dist/index.js and dist/types
npm run build:gallery   # dist-gallery/index.html, one self-contained page
npm pack                # aitoolbox-react-<version>.tgz
```

## Updating

- **Tokens or brand files changed** in `design-system/` or `design-system/brand/`: `npm run build:lib` regenerates `tokens.css`,
  `typescale.css`, `tokens.ts` and the logo / feature-mark data.
- **New ReUI or shadcn release**: clone https://github.com/keenthemes/reui, run
  `python3 tools/vendor-reui.py <clone> ui|reui|all` then `python3 tools/aitoolbox-skin.py`, re-apply the hand edits
  listed in `src/components/README.md` (button, input, textarea), and review the diff.
- **Adding a primitive**: add its name to `UI` or `REUI` in `tools/vendor-reui.py`, vendor it, give it the AIToolbox
  rules in `tools/aitoolbox-skin.py`, export it from `src/index.ts` and show it in the gallery.

## Not yet

Navigation drawer and bottom navigation bar, search view, date and time pickers, data table with sort and pagination
(ReUI Data Grid), guided tour, release item, catalog item, the assistant panel, the run output viewer. The Angular
library is still on tokens 4.x; this package is on 5.0.1.

## Added 2026-12-16

`StepTrack` (with `StepTile`, `StepTrackLegend`): the steps of a piece of work shared by agents and people. `DataList`: label and value rows. `List` / `ListItem`: rows with a title, a supporting line, metadata, lead and trailing slots. Rules in `design-system/core/components/StepTrack`, `DataList` and `List`. They are not in the gallery yet; the Software Factory cockpit (`software-factory/mockups/cockpit-react/`) shows them in use.

`StatTile`: one measure with its comparison line. `LevelMeter`: a level on a short scale, as segments with the value written. `QuadrantChart`: points on two short scales with named quadrants. Rules in `design-system/core/components/StatTile`, `LevelMeter` and `QuadrantChart`; in use in `software-factory/mockups/cockpit-blueprint/`.

Evidence for a decision: `EvidenceFrame` holds one piece (kind, deliverable, source), `Compare` switches its states (what changes, today, target), `ChangeMark` and `ChangeLegend` name what is added, changed or removed, `DiagramImage` shows a generated diagram in light and dark, `CodeDiff` shows marked lines. Rules in `design-system/core/components/`; in use in `software-factory/mockups/cockpit-architecture/`.
