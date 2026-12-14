# CREEP · Continuous Recruitment Engine & Engagement Platform

A web platform that tracks the continuous recruitment of IT talent for the entity. It is delivered as
a module of AIToolbox: it lives in the toolbox shell (header and navigation rail) and uses its design system.

The work follows the TOGAF ADM. What is here covers Phase A (Architecture Vision) and Phase B
(Business Architecture), and serves the framing of the project before the Architecture Building
Blocks (ABB), the Solution Building Blocks (SBB) and the Detailed Design (DD).

| Folder | What it holds | Live version |
|---|---|---|
| [`architecture/`](architecture/) | `scoping-motivation-business.md`: stakeholders, drivers, goals, principles, organization and roles, the two value streams (Acquire IT Talent, Engage Talent Pool), the capability map, business services and processes, information concepts, risks and open questions. | https://claude.ai/artifact/UkdcBDuSCtkoZvNuzBrPzJ |
| [`docs/`](docs/) | Product documents of CREEP other than architecture (specifications, notes, decisions). Empty for now. | — |
| [`canvases/`](canvases/) | Design canvases of CREEP, one folder per canvas. Empty for now. | — |
| [`mockups/`](mockups/) | React mockups of the Recruitment module inside the AIToolbox shell, on `@aitoolbox/react` and the ReUI Data Grid: eight screens that illustrate the scoping, built for large data volumes, on generated sample data. | https://claude.ai/artifact/3zMu1B6c52CSg5kgKHUAAq |

The live versions are Claude artifacts, private to their owner until shared; this folder is their
source of record. The value stream and capability diagrams exist in the live scoping document only;
the Markdown file carries them as tables.

## Open questions

Tracked in the scoping document: the KPI list and baselines, the model for the portfolios'
contribution (rotating role or allocation across the week), whether the pass threshold varies
with seniority, and how the recruitment mailbox feeds the platform.

## Candidate entry point

Candidates have no access to the platform. Every application and every exchange goes through the
Recruitment Cell, via a recruitment mailbox that the platform scans; the mockups are therefore internal screens only.
