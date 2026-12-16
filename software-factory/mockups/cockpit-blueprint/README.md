# Software Factory cockpit · from the blueprint

A new proposal for the cockpit, designed from the Product Strategy & Architecture Blueprint
([`../../architecture/blueprint.md`](../../architecture/blueprint.md)) and built on `@aitoolbox/react` inside the
AIToolbox shell. It does not reuse the shared cockpit mockup; that one stays in [`../cockpit/`](../cockpit/) and its
React port in [`../cockpit-react/`](../cockpit-react/). Made-up data.

Live: https://claude.ai/artifact/UXePc7gvrpVp6KNQ49Z1GD

**Standalone file:** [`cockpit-blueprint.html`](cockpit-blueprint.html) is the built mockup in one HTML file (fonts, styles and
script inside, no network needed). Open it in a browser. Rebuild it with `npm run build` and copy `dist/index.html` over it.

## What it shows

| Section | From the blueprint |
|---|---|
| My work | The review gates that wait for the signed-in role (P04 human-centric & accountable, AS18 cockpit, R14 PR gates). One decision per page, as the filled button. |
| Changes | The priority journey Frame → Design → Build → Verify → Release, per change: who did each stage (agent or person), the governed context given to the agent (P01), the evidence it left (KO02 to KO05) and the history. |
| Knowledge | AS08 to AS10: sources, baseline coverage per domain (O03), validations waiting for an expert. |
| Applications | AS14 onboarding gate and pipeline (R09, R20), autonomy ceiling, AS15 team scope migration in waves (R10, R21). |
| Maturity | AS13: the 4-number management view, the scope × autonomy quadrant, D / G / C / S per application with the blocking axis (O07, P07). |
| Value | AS17: outcomes O01 to O06 against their baseline, operational measures, the north star. |
| Agents | AS12 and AS16: agents with identity and task-bank score (R17, R19), degraded mode (R16), stops by scope. |
| Evidence | AS19: mandatory evidence per change (O05) and the agent register. |

"View as" stands for signing in: the eleven stakeholders ST01 to ST11 of the blueprint. "Domain" scopes every list.

## Design system

Everything comes from `@aitoolbox/react`. Three components were added for this mockup: `StatTile`, `LevelMeter` and
`QuadrantChart` (`design-system/core/components/`).

## Open points

- Every role sees every section, read-only outside its own gates. Which sections each role should not see is not decided.
- The assistant and search are not part of this proposal.
- Maturity levels, KPIs, agents and applications are invented to make the screens readable.

## Run

```sh
cd design-system/react && npm install --legacy-peer-deps && npm run build:lib
cd software-factory/mockups/cockpit-blueprint && npm install && npm run build    # dist/index.html, one file
```
