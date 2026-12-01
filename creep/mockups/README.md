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
| Applications | Source Candidates to Onboard Talent | Application Management | One list for every application, built for volume; an application is not necessarily linked to a need, and the list can be filtered on that |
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

## A module of the toolbox

The platform is a module of AIToolbox, so the mockups render inside the AIToolbox shell: the toolbox
header (logo, page context, search or ask, assistant, notifications, account) and the navigation rail,
where Recruitment is one more destination. The module's own sections are tabs at the top of the page
area, and the application detail opens under a Subheader. Below 600 px the rail is hidden: the
package has no bottom navigation bar yet, and the section tabs still work.

Recruitment has no feature mark yet; it takes an outlined icon on the rail, like Catalog and Community.

## Stack

- React 19, Vite, Tailwind CSS 4, TanStack Table 9.
- [`@aitoolbox/react`](../../packages/aitoolbox-react/): the shell (AppShell, AppHeader, NavigationRail,
  Subheader), the primitives, StatusChip, Stepper, Timeline, the tokens, type and theme. The mockups
  carry no token or theme of their own: `src/styles/app.css` is one import.
- ReUI Data Grid (https://reui.io, MIT), which the package does not ship yet. It is copied into
  `src/components/reui/data-grid` by `scripts/pull-reui.py` from a clone of `github.com/keenthemes/reui`
  (built registry, `radix-nova`, commit `067aa0d`), and imports its buttons, checkbox, select and menu
  from `@aitoolbox/react` through the re-exports in `src/components/ui`. Licence: [`LICENSES.md`](LICENSES.md).

AIToolbox rules the screens follow: the page context sits in the top app bar; the header search is the
only search field (it filters the current list on Enter); one primary action per screen; a status is a
StatusChip, never colour alone; ids, dates and scores use `ait-data`. The lime Run role and the teal AI
role are not used by the module's screens: none starts a run, and the scoping does not say the
proposed responses are AI-generated.

## Run

```
cd ../../packages/aitoolbox-react && npm install && npm run build:lib   # the design system, once
cd ../../creep/mockups && npm install
npm run dev      # or: npm run build → dist/index.html, one self-contained file (not committed)
```
