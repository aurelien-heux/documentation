# Software Factory cockpit · from the architecture document

A cockpit proposal designed from the TOGAF architecture document ([`../../architecture/architecture.md`](../../architecture/architecture.md)) as it stood on 16 December 2026, built
on `@aitoolbox/react` inside the AIToolbox shell. Made-up data. It sits beside the cockpit designed from the blueprint
([`../cockpit-blueprint/`](../cockpit-blueprint/)) and the shared mockup ([`../cockpit/`](../cockpit/)).

Live: https://claude.ai/artifact/Mdi3bdGG4iZvAVwDZfUVPZ ·
Standalone: [`cockpit-architecture.html`](cockpit-architecture.html) (one file, no network needed).

## Screens

| Section | Screen of the document | What it shows |
|---|---|---|
| My actions | CI01 | The decisions waiting for the signed-in role; the agent has prepared each one and cites its sources. |
| Items | CI03 | An item through the eight steps SP01 to SP08: what the agent prepares, who decides, type, change class and its gates, autonomy, wagon, plateau. Any user can stop the agent on a ticket. |
| Programs | CI02 | The pilot program: framing steps SP35 to SP40 with G1, brief, impacts by domain, draft epics and MVPs, the four program KPIs, target dates with wagon dates until a forecast exists. |
| Wagons | CI05 | Wagons from content to production, the four checks ("not checked" until a check exists), G4 and release decisions, critical incidents. |
| Knowledge | — | Readiness of the nine domains on the six checks, accepted elements, drafts, conflicts between code and procedure, what each source is trusted for. |
| Changes and plateaus | CI07 (proposal) | Class, gates and next gate of each change, the three plateaus, the gates and their TOGAF meaning. |
| KPIs | CI06 | The four KPIs and production defects against the January baseline. |
| Autonomy | — | Levels A0 to A3 by application and type of work, agreement over four weeks, raise requests, stops, agent register, audit log. |
| Try and ask | CI09, CI10 | Try a clickable version and leave remarks (Q2); ask for a small change from the allowed list (later). |

"View as" stands for signing in: thirteen roles of the document. "Domain" lists the nine MCA domains; only Credit
Analysis & Decision has items and wagons, the others are on the Intake only.

## Evidence at each step and gate

A decision page no longer shows a summary and two buttons. Before the decision it shows, in this order: **what changes** (one line per angle: architecture, data, screens, class and gates, risk), the **evidence** itself, and the **deliverables this decision checks** with their state. Each piece of evidence names its deliverable and its source.

| Kind | What it is | Where |
|---|---|---|
| Architecture view | An ArchiMate view of the change, generated from a YAML view, in three states: what changes, today, target (or difference, designed, built at G4) | Need, design, G2, G4, knowledge update, program framing |
| Sequence diagram | Behaviour today and in the target | Design, G2 |
| Mockup | The product screen today and as proposed, with the change marked | Need, design, pull request, UAT, G4 |
| Text | Ticket as written, refined need, framing brief, design note, ADR, rule, procedure extract | Triage, need, design, G1, G2, knowledge conflicts |
| Table | Gap list, impact checklist, tests, review remarks, compliance points, wagon checks, epics, agreement by week | Every gate |
| Code | Diff of the pull request, failing test, knowledge element | Build, review, G4, incident, knowledge |

Twenty decisions carry a pack: ten items (triage to knowledge update, a failed build, a critical incident) and ten tasks (program framing and G1, G2, wagon G4 and release, knowledge conflict and shared elements, autonomy raise). The evidence model, views and sequences are in [`evidence/`](evidence/); `python3 software-factory/tooling/build-cockpit-evidence.py <plantuml.jar>` regenerates `src/evidence/svg.ts`. All content is made up.

Two deciders follow the document's update of 19 December: G2 and G4 are decided by the domain architect, and the program G1 by the lead BA and the architect of each domain. The lean path is not in the screens yet.

## Not in this proposal

- The assistant (CI04) and search.
- The what-if simulation, alerts, steering pack and the other Q2 program features.
- Which sections each role should not see: every role sees every section, read-only outside its own decisions.

## Run

```sh
cd design-system/react && npm install --legacy-peer-deps && npm run build:lib
cd software-factory/mockups/cockpit-architecture && npm install && npm run build    # dist/index.html, one file
```
