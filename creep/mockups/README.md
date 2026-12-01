# Recruitment Platform – Framing Mockups

React mockups for the Continuous Recruitment Engine & Engagement Platform. They illustrate the
TOGAF scoping (Motivation and Business Architecture) and serve the framing of the project before
work starts on the Architecture Building Blocks (ABB), Solution Building Blocks (SBB) and the
Detailed Design (DD). They are not a product: the data is generated and nothing is sent or saved.

- Live mockups: https://claude.ai/artifact/3zMu1B6c52CSg5kgKHUAAq
- Scoping document: [`../architecture/scoping-motivation-business.md`](../architecture/scoping-motivation-business.md)

## Screens and what they frame

| Screen | Value stream stage | Capability | What it frames |
| --- | --- | --- | --- |
| Pipeline | All of Acquire IT Talent | Performance Analytics | The three expected KPI families: volumes, time in each stage, conversion rates |
| Needs | Define Need | Demand Management | Needs raised by requesting managers, with the load each one carries |
| Applications | Source Candidates to Onboard Talent | Application Management | One list for every application, built for volume |
| Application (detail) | Qualify Competencies | Competency Qualification | Screening feedback, test score against the pass threshold, proposed response, direct move to interview |
| Screening | Qualify Competencies | Competency Qualification | Workbench of the CV Screener role (engineers and portfolio members): candidate information entered at screening, duplicates checked and related records linked, feedback against the standardized criteria |
| Review | Qualify Competencies, Select Candidate | Application Management | Responses proposed by the platform; the Recruitment Cell reviews and sends each one |
| Talent pool | Engage Talent Pool | Talent Pool Management, Consent Management | Talent followed over time, with consent and its expiry |
| Tests | Qualify Competencies | Competency Framework | Which profiles take a test and the pass threshold, owned by Engineering |

Not mocked yet: interview scheduling, offer, onboarding handover, talent engagement campaigns.

There is no candidate-facing screen: candidates have no access to the platform. Applications are
recorded by the scan of the recruitment mailbox, and the technical test invitation is sent by HackerRank.

## Designed for volume

The sample holds 48,216 applications and 31,870 talents so that every list is judged at scale.

- Lists are server-driven: paging, sorting, search and filters go to the server; the grid holds one page (`ServerGrid` in `src/app/ui.tsx`; `src/lib/data.ts` stands in for the API).
- Search is debounced into one query, and a late response never overwrites a newer one.
- The grid has a fixed height with a sticky header, and scrolls inside its own frame; the page never scrolls sideways.
- Every list shows its total; the review queue supports selection for bulk sending.

## Stack

- React 19, Vite, Tailwind CSS 4, TanStack Table 9.
- ReUI (https://reui.io, MIT): Data Grid, Badge, Stepper, Timeline, on ReUI's `radix-nova` style and base primitives (button, card, select, tabs, input, checkbox, switch, dropdown menu).
- AIToolbox 5.0.1 design system for colour, type and shape.

### ReUI components

`scripts/pull-reui.py` copies the components from a local clone of `github.com/keenthemes/reui`
(built registry, `radix-nova`, commit `067aa0d`). In a project with network access to the registry,
the equivalent is `npx shadcn@latest add @reui/data-grid @reui/badge @reui/stepper @reui/timeline`.
Licences: [`LICENSES.md`](LICENSES.md).

### AIToolbox mapping

`src/styles/app.css` copies the AIToolbox tokens as `--ait-*` and maps the shadcn/ReUI roles onto them:

| ReUI / shadcn role | AIToolbox role |
| --- | --- |
| `background`, `card`, `popover` | `surface`, `surface-container-lowest`, `surface-container-high` |
| `primary` | `primary` (Sweep purple in light, lavender in dark) |
| `secondary` | `secondary-container` |
| `muted`, `muted-foreground` | `surface-container`, `on-surface-variant` |
| `accent` (hover) | the primary state layer over the surface |
| `border`, `input`, `ring` | `outline-variant`, `outline`, `primary` |
| `success`, `warning`, `destructive` | `success`, `warning`, `error` |

AIToolbox rules applied: top app bar and navigation rail share the `nav-container` band; the page
context sits in the top app bar; the header search is the only search field; one primary action per
screen; status is a container fill with a glyph and a word; ids, dates and scores are set in
Open Sans 600; Toolbox Type for titles and labels; 16 px buttons, 12 px cards, 8 px chips, 4 px fields;
light and dark themes. The lime Run role and the teal AI role are not used: no screen starts a run,
and the scoping does not say the proposed responses are AI-generated.

### Known gap: not yet on `@aitoolbox/react`

These mockups were built before being filed here. They carry their own copy of the AIToolbox tokens
(`src/styles/app.css`) and their own copies of the ReUI components, instead of using
[`packages/aitoolbox-react`](../../packages/aitoolbox-react/), which is the repository's React design
system on ReUI and generates its token CSS from `design-system/tokens.json`. Moving the mockups onto
that package is the next step; until then a token change in `tokens.json` does not reach them. The
Toolbox Type font is already read from `brand/fonts`.

## Run

```
npm install
python3 scripts/pull-reui.py <path to a clone of keenthemes/reui>   # only to refresh the ReUI components
npm run dev      # or: npm run build → dist/index.html, one self-contained file (not committed)
```
