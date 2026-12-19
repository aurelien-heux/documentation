# Software Factory cockpit · from the architecture document

A cockpit proposal designed from the TOGAF architecture document ([`../../architecture/architecture.md`](../../architecture/architecture.md)) as it stood on 16 December 2026, before its update of 19 December (deciders of the gates, lean path), built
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

## Not in this proposal

- The assistant (CI04) and search.
- The what-if simulation, alerts, steering pack and the other Q2 program features.
- Which sections each role should not see: every role sees every section, read-only outside its own decisions.

## Run

```sh
cd design-system/react && npm install --legacy-peer-deps && npm run build:lib
cd software-factory/mockups/cockpit-architecture && npm install && npm run build    # dist/index.html, one file
```
