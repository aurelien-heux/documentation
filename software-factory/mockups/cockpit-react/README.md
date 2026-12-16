# Software Factory cockpit · React

The cockpit of the Software Factory rebuilt on `@aitoolbox/react`, inside the AIToolbox shell, slice by slice. The
data, the rules and the actions are those of the shared mockup (`../cockpit/original.html`); only the pages are
rewritten, with design-system components.

## Slices

| Slice | Screens | Status |
|---|---|---|
| 1 | App, shell (header, rail with the Factory mark, section tabs, Domain and View as), My actions (operational roles, steering for Head of IT and Head of Domains, project manager), item page (decision, Ticket, Work, Activity, Settings), autonomy request | done |
| 2 | Wagons, Domain items | |
| 3 | Programs and projects | |
| 4 | KPIs, Knowledge base, Configuration | |
| 5 | Assistant panel, search, parity review, retire the HTML page | |

A section that is not rebuilt yet shows an empty state and stays available in `../cockpit/index.html`.

## How it is made

- `src/engine/engine.js` is **generated** by `../../tooling/build-cockpit-engine.py` from the script of the original
  mockup: state, seed data, selectors and actions, with the DOM unplugged. `src/engine/index.ts` exposes it as `E`,
  with `useEngine()` to re-render on each change and `run(action, form)` to call an action with the values of a form.
  The engine is loosely typed (`any`): it is the mockup's own code, not an API to keep.
- `src/app/shell.tsx`: `AppShell`, `AppHeader`, `NavigationRail` with Factory as one more destination, line `Tabs`
  for the sections, the role and domain switch of the mockup, the result banner with Undo.
- `src/screens/my-actions.tsx`, `src/screens/item.tsx`: the pages of slice 1.

## Design-system rules followed

- No page title and no back button on its own row: the header names the page, an item opens under a `Subheader`.
- One filled primary action per decision; the lime Run action only starts work ("Let the agent run").
- Agents are the AI teal and a square, people the primary purple and a circle (`StepTrack`), never a health colour.
- The header's search-or-ask field is the only Ask entry; the assistant arrives in slice 5.

## Components

Everything on screen is a component of `@aitoolbox/react`. Three were missing and were added to the design system
with this slice: `StepTrack` (with `StepTile` and `StepTrackLegend`), `DataList`, and `List` / `ListItem`.

## Run it

The design system is linked from `design-system/react`, so build it first.

```sh
(cd ../../../design-system/react && npm install --legacy-peer-deps && npm run build:lib)
npm install
npm run dev         # or: npm run build  → dist/index.html, one self-contained file
npm run engine      # regenerate src/engine/engine.js after a change of ../cockpit/original.html
```
