---
title: Software Factory — Product Strategy & Architecture Blueprint
status: working draft V0.1
source-classification: Internal
transcribed: 2026-12-16
---

# Software Factory — Product Strategy & Architecture Blueprint

Version 0.1 · working draft. The TOGAF exercise on the Software Factory: 11 deliverables, the ArchiMate views of the
model and its catalogues. The source is marked **Classification: Internal**.

**Where this comes from.** The text and the views were transcribed on 2026-12-16 from two screen recordings: the
interactive explorer of the blueprint, and its Markdown source (2,772 lines, every view as a Mermaid flowchart). The
source model is `Software_Factory_Blueprint.archimate` (290 elements, 730 relations, 21 views).

**How the diagrams are made.** Each view of the source is a YAML view in [`views/`](views/) over the elements in
[`model/`](model/). The diagrams are generated from them in the AIToolbox architecture notation (Notation 2.0): layer
colour, shape by aspect, type glyph and ArchiMate relationship markers, in PlantUML (drawn here) and Mermaid (source
beside it in [`diagrams/`](diagrams/)). Nobody draws or styles a diagram by hand:
`python3 software-factory/tooling/build-blueprint.py` rebuilds them all. Element IDs are the ones of the source model.

**What to check.** Everything was read from video frames. The tables, the view elements and their relations were
legible; the cells of the larger matrices are the least certain. The places where a line was not readable are listed
in [Transcription notes](#transcription-notes).

## 0. Overview

**Purpose.** Define the strategic direction, product vision and architecture transformation required to deliver a
knowledge-driven, AI-native IT lifecycle within Credit IT.

**Strategic framework**

| IT Motivation | IT Strategy | IT Architecture | Product | Roadmap |
|---|---|---|---|---|
| Why change? | Which strategic choices? | What changes? | What services enable it? | How to deliver value? |

**Deliverables at a glance**

| # | Deliverable | Primary viewpoint |
|---|---|---|
| 01 | IT Motivation | Drivers, assessments, goals, outcomes |
| 02 | IT Transformation Strategy | Courses of action, capabilities, value streams |
| 03 | Software Factory Product Vision | Product goals and principles |
| 04 | Product Value Proposition | Stakeholders, values, requirements |
| 05 | Baseline Architecture | Current processes, services, applications |
| 06 | Target Architecture | Future processes, services, applications |
| 07 | Product Service Map | Product and application services |
| 08 | Gap Analysis | Differences between architecture states |
| 09 | Product Roadmap | Plateaus, gaps, work packages |
| 10 | Product Value Framework | Outcomes, metrics and evidence |
| 11 | AI SDLC Maturity Audit | Axis scoring (Delivery / Governance / Context / Specification) vs. the CIB reference index |

**Document status.** Initial product and architecture blueprint for stakeholder validation. It is a working proposal
produced to support the Software Factory product management: architecture arbitration (ARB, gates, ADR) and process
accountability remain with their current owners. The modelling framework is based on TOGAF, ArchiMate and
detailed-design extensions.

**Reading the diagrams.** The frame around a set of elements names its layer: Motivation, Strategy, Business,
Application, Implementation & migration. Relationships: composition (filled diamond), aggregation (hollow diamond),
assignment (dot to arrow), realization (dashed, hollow triangle), serving (arrow), access (dotted), influence (dashed
arrow), triggering (solid arrow, filled head), flow (dashed, filled head), association (plain line).

## 1. IT Motivation

*Deliverable 01 / working draft.* Purpose: establish the drivers, goals and expected outcomes of the Credit IT
organization.

**G00 · Overarching IT goal:** maximize sustainable business value delivered by IT.

### Drivers and assessments

| Driver | Candidate assessment (to validate) | Related IT goal |
|---|---|---|
| D01 Business agility | A01 Manual handovers and lengthy feedback cycles | G01 Accelerate IT delivery |
| D02 Cost & capacity pressure | A02 Repetitive activities and avoidable rework | G02 Increase IT efficiency |
| D02 Cost & capacity pressure | A08 Without an explicit build-vs-reuse discipline, delivery risks diluting investment into a second coding agent or a broad platform before value is proven | G02 Increase IT efficiency |
| D03 IT landscape complexity | A03 Fragmented architecture knowledge; expert dependency | G03 Master IT complexity |
| D03 IT landscape complexity | A09 Tool and process ownership (Jira admin, ServiceNow rules, Jenkins library, change management, finance) sits outside the factory, creating external lead-time dependencies on the critical path | G03 Master IT complexity |
| D03 IT landscape complexity | A10 Domains start from sharply uneven maturity (e.g. one domain with no knowledge base and limited non-production environments) versus more advanced domains — a uniform autonomy target cannot be imposed | G03 Master IT complexity |
| D04 Quality expectations | A04 Inconsistent requirements-to-code traceability | G04 Improve solution quality |
| D05 Risk & regulatory expectations | A05 Controls and evidence dispersed across tools | G05 Strengthen risk management |
| D05 Risk & regulatory expectations | A11 No fallback mechanism exists for when the model service, gateway or orchestrator becomes unavailable; agent-dependent delivery flows could stall with no defined reroute to humans | G05 Strengthen risk management |
| D06 Skills & work experience | A06 Low-value manual work and knowledge search | G06 Empower IT teams |
| D06 Skills & work experience | A12 Moving a team's full scope into the factory changes or removes existing roles; without a structured transition path, affected teams risk disengagement | G06 Empower IT teams |
| D07 Mandate to measure and raise AI SDLC maturity — from top management (CIB IT Technical Architecture, 24/11/2026) and pursued independently by the CIO through the consolidated backlog's own maturity agenda (13/12/2026) | A07 No per-repo / application AI SDLC maturity measurement exists yet | G07 Measure and raise AI SDLC maturity to the highest sustainable level per axis, risk permitting |
| D07 Mandate to measure and raise AI SDLC maturity — from top management (CIB IT Technical Architecture, 24/11/2026) and pursued independently by the CIO through the consolidated backlog's own maturity agenda (13/12/2026) | A13 Two distinct maturity measurement frameworks are in motion for the same mandate — a group-wide Delivery/Governance/Context/Specification index and the delivery backlog's own value-based grid (knowledge depth × execution mode) — neither references the other, and none of the backlog's features compute a Delivery/Governance/Context/Specification score. Reporting both to the same steering risks contradictory maturity claims | G07 Measure and raise AI SDLC maturity to the highest sustainable level per axis, risk permitting |

### Expected outcomes

| Goal | Outcome (desired result) |
|---|---|
| G01 | O01 Reduced end-to-end delivery lead time |
| G02 | O02 Reduced effort and cost of change |
| G03 | O03 Improved architecture coverage and maintainability |
| G04 | O04 Reduced defects and rework |
| G05 | O05 Stronger traceability and control evidence |
| G06 | O06 Better employee experience and capacity for high-value work |
| G07 | O07 Higher share of the estate scored at autonomy ≥ 3 and scope ≥ 2 on the AI SDLC maturity index |

Stakeholders: business sponsors, IT management, delivery teams, architects, operations, risk and compliance.

### View 01 — IT Motivation (drivers, assessments, goals, outcomes)

One view per goal: the stakeholders concerned by the driver, its assessments, the goal they influence, the outcome that realizes it, and G00 that aggregates it.

![IT Motivation — G01 Accelerate IT delivery](diagrams/view-01-g01.svg)

![IT Motivation — G02 Increase IT efficiency](diagrams/view-01-g02.svg)

![IT Motivation — G03 Master IT complexity](diagrams/view-01-g03.svg)

![IT Motivation — G04 Improve solution quality](diagrams/view-01-g04.svg)

![IT Motivation — G05 Strengthen risk management](diagrams/view-01-g05.svg)

![IT Motivation — G06 Empower IT teams](diagrams/view-01-g06.svg)

![IT Motivation — G07 Measure and raise AI SDLC maturity](diagrams/view-01-g07.svg)

### Driver × goal

Number of assessments each driver carries toward its goal; every driver maps to exactly one goal.

| Driver | G01 | G02 | G03 | G04 | G05 | G06 | G07 |
|---|---|---|---|---|---|---|---|
| D01 Business agility | 1 | · | · | · | · | · | · |
| D02 Cost & capacity pressure | · | 2 | · | · | · | · | · |
| D03 IT landscape complexity | · | · | 3 | · | · | · | · |
| D04 Quality expectations | · | · | · | 1 | · | · | · |
| D05 Risk & regulatory expectations | · | · | · | · | 2 | · | · |
| D06 Skills & work experience | · | · | · | · | · | 2 | · |
| D07 AI SDLC maturity mandate | · | · | · | · | · | · | 2 |

## 2. IT Transformation Strategy

*Deliverable 02 / working draft.* Purpose: define the strategic courses of action and the IT capabilities and value
streams in scope for transformation.

| Course of action | Strategic choice | Goal alignment |
|---|---|---|
| S01 Digitalize IT workflows | Replace fragmented manual handovers with connected, observable workflows. | G01, G02, G05, G07 |
| S02 Establish knowledge-driven IT | Build and maintain reliable architecture and design knowledge across the lifecycle. | G03, G04, G05, G07 |
| S03 Transition to AI-native IT | Redesign work around humans, agents and systems; adopt autonomy according to risk. | G01, G02, G06, G07 |
| S04 Industrialize engineering | Reuse standards, patterns, validation and delivery practices. | G01, G02, G04, G07 |
| S05 Embed governance by design | Integrate control execution, approvals, security and evidence in workflows. | G04, G05, G07 |

### View 02 — IT Transformation Strategy

![IT Transformation Strategy](diagrams/view-02-strategy.svg)

### IT business capability map — L1 (proposed)

| Strategic | Core delivery & service | Supporting |
|---|---|---|
| C01 IT Strategy & Governance · C02 Portfolio Management · C03 Enterprise Architecture · C04 Product Management | C05 Requirements Management · C06 Solution Architecture · C07 Detailed Design · C08 Software Engineering · C09 Quality Assurance · C10 Release & Deployment · C11 IT Service Management · C12 IT Operations | C13 Knowledge Management · C14 IT Risk & Compliance · C15 Cybersecurity Management · C16 IT Financial Management · C17 Asset & Configuration Management · C18 Infrastructure & Platform Management · C19 Vendor Management · C20 Workforce & Skills Management |

### View 03 — IT Business Capability Map

![IT Business Capability Map — L1 (proposed)](diagrams/view-03-capability-map.svg)

### IT value streams — local adaptation

| Value stream | Value stages (illustrative) |
|---|---|
| VS01 Strategy to Investment | Assess needs → evaluate opportunities → approve investment |
| VS02 Need to Solution | Frame need → assess impacts → define & validate solution |
| VS03 Solution to Production | Detail design → build → verify → deploy & release |
| VS04 Request to Fulfillment | Capture → qualify → fulfill → confirm |
| VS05 Detect to Restore | Detect → diagnose → resolve → restore |
| VS06 Insight to Improvement | Collect insight → prioritize → implement → assess benefit |

### View 04 — IT Value Streams

One view per value stream: the stream is composed of its stages, and each stage triggers the next.

![IT Value Streams — VS01 Strategy to Investment](diagrams/view-04-vs01.svg)

![IT Value Streams — VS02 Need to Solution](diagrams/view-04-vs02.svg)

![IT Value Streams — VS03 Solution to Production](diagrams/view-04-vs03.svg)

![IT Value Streams — VS04 Request to Fulfillment](diagrams/view-04-vs04.svg)

![IT Value Streams — VS05 Detect to Restore](diagrams/view-04-vs05.svg)

![IT Value Streams — VS06 Insight to Improvement](diagrams/view-04-vs06.svg)

### View 05 — Capability to Value Stream

![Capability to Value Stream](diagrams/view-05-capability-to-value-stream.svg)

![Capability to Value Stream — VS03 Solution to Production](diagrams/view-05-capability-to-vs03.svg)

### Capability × value stream

✓ = the capability contributes to the value stream. The matrix of the source has two rows that are on no view: C14 and C17.

| Capability | VS01 | VS02 | VS03 | VS04 | VS05 | VS06 |
|---|---|---|---|---|---|---|
| C01 IT Strategy & Governance | ✓ | · | · | · | · | · |
| C02 Portfolio Management | ✓ | · | · | · | · | · |
| C03 Enterprise Architecture | ✓ | · | · | · | · | · |
| C04 Product Management | ✓ | ✓ | · | · | · | ✓ |
| C05 Requirements Management | · | ✓ | · | · | · | · |
| C06 Solution Architecture | · | ✓ | · | · | · | · |
| C07 Detailed Design | · | · | ✓ | · | · | · |
| C08 Software Engineering | · | · | ✓ | · | · | ✓ |
| C09 Quality Assurance | · | · | ✓ | · | · | · |
| C10 Release & Deployment | · | · | ✓ | · | · | · |
| C11 IT Service Management | · | · | · | ✓ | ✓ | · |
| C12 IT Operations | · | · | · | ✓ | ✓ | ✓ |
| C13 Knowledge Management | · | ✓ | ✓ | · | ✓ | ✓ |
| C14 IT Risk & Compliance | · | · | ✓ | · | · | · |
| C17 Asset & Configuration Management | · | · | · | ✓ | · | · |

### View 19 — Strategy to Capability

![Strategy to Capability — S01, S03, S04, S05](diagrams/view-19-strategy-to-capability.svg)

*C11 IT Service Management is on the source view without a relation.*

![Strategy to Capability — S02 Establish knowledge-driven IT](diagrams/view-19-strategy-to-capability-s02.svg)

*C02 Portfolio Management and C04 Product Management are on the source view without a relation.*

![Strategy to Capability — capabilities without a strategic choice](diagrams/view-19-strategy-to-capability-unlinked.svg)

### Strategic choice × capability

✓ = the capability realizes the strategic choice.

| Strategic choice | C01 | C03 | C05 | C06 | C07 | C08 | C09 | C10 | C12 | C13 | C14 | C15 | C18 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 Digitalize IT workflows | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | · | · | · | · | · |
| S02 Establish knowledge-driven IT | · | ✓ | · | · | · | · | · | · | · | ✓ | · | · | · |
| S03 Transition to AI-native IT | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | · | ✓ | ✓ | · | · | · |
| S04 Industrialize engineering | · | · | · | · | · | ✓ | ✓ | ✓ | · | · | · | · | ✓ |
| S05 Embed governance by design | ✓ | · | · | · | · | · | ✓ | · | · | · | ✓ | ✓ | · |

### View 20 — Delivery Value Stages

VS03 Solution to Production as one continuous flow: each step consumes knowledge and produces knowledge that the next step consumes.

![Delivery Value Stages — VS03 Solution to Production](diagrams/view-20-delivery-value-stages.svg)

*The source draws each access arrow in the direction of the knowledge flow (into a step = read, into an object = written); here access always goes from the step to the object, and the label says read or write.*

**Knowledge read and written per step** (R = consumed, W = produced)

| Process step | Served by | KO03 Architecture baseline | KO04 Validated detailed design | KO02 Source code repositories | KO05 Review and test evidence |
|---|---|---|---|---|---|
| TP03 Detail solution | AS03 | R | W | · | · |
| TP04 Build solution | AS04 | · | R | W | · |
| TP05 Verify solution | AS05 | · | · | R | W |
| TP06 Deploy & release | AS06 | · | · | · | R |

The Software Factory contributes to the execution of S01–S05. The capability map and value streams provide a proposed reference model for Credit IT, informed by IT4IT.

### Value produced per stage

*Working draft, to validate.* Each value-stream stage produces a unit of value for a beneficiary; the value contributes to measurable outcomes (SV01–SV22).

![Value produced per stage — VS01 Strategy to Investment](diagrams/view-stage-value-vs01.svg)

![Value produced per stage — VS02 Need to Solution](diagrams/view-stage-value-vs02.svg)

![Value produced per stage — VS03 Solution to Production](diagrams/view-stage-value-vs03.svg)

![Value produced per stage — VS04 Request to Fulfillment](diagrams/view-stage-value-vs04.svg)

![Value produced per stage — VS05 Detect to Restore](diagrams/view-stage-value-vs05.svg)

![Value produced per stage — VS06 Insight to Improvement](diagrams/view-stage-value-vs06.svg)

| Stage | Value produced | Beneficiary | Contributes to |
|---|---|---|---|
| VS01-1 Assess needs | SV01 Qualified demand with clear intent, ready to decide on | IT management | O02, O05 |
| VS01-2 evaluate opportunities | SV02 Prioritized, comparable opportunities for sound investment | IT management | O02, O03 |
| VS01-3 approve investment | SV03 Funded, mandated initiative aligned to strategy | Business sponsors | O02, O05 |
| VS02-1 Frame need | SV04 Clear, traceable need with understood scope | Product Owner / BA | O01, O05 |
| VS02-2 assess impacts | SV05 Understood impacts, de-risking the solution | Architect | O03, O04 |
| VS02-3 define & validate solution | SV06 Validated, reviewable solution ready to build | Architect | O03, O04 |
| VS03-1 Detail design | SV07 Build-ready validated design, less downstream rework | Architect | O02, O04 |
| VS03-2 build | SV08 Working, reviewable change aligned to design | Developer | O01, O04 |
| VS03-3 verify | SV09 Evidence the change behaves and is controlled | Tester / QA | O04, O05 |
| VS03-4 deploy & release | SV10 Change safely in production, available to users | Operations | O01, O05 |
| VS04-1 Capture | SV11 Clear, routable service request | Operations | O01, O06 |
| VS04-2 qualify | SV12 Eligible, approved request ready to fulfil | Risk & Compliance | O01, O05 |
| VS04-3 fulfill | SV13 Requested service delivered | Operations | O01, O06 |
| VS04-4 confirm | SV14 Confirmed, closed request; requester satisfied | Operations | O05, O06 |
| VS05-1 Detect | SV15 Early, accurate detection of a disruption | Operations | O01, O05 |
| VS05-2 diagnose | SV16 Understood root cause and impact | Operations | O01, O04 |
| VS05-3 resolve | SV17 Controlled fix applied | Operations | O01, O04 |
| VS05-4 restore | SV18 Service restored and confirmed stable | Operations | O01, O06 |
| VS06-1 Collect insight | SV19 Actionable insight from runtime and feedback | IT Management | O03, O06 |
| VS06-2 prioritize | SV20 Prioritized improvement backlog aligned to value | IT Management | O02, O03 |
| VS06-3 implement | SV21 Delivered improvement | Developer | O01, O04 |
| VS06-4 assess benefit | SV22 Evidenced benefit informing the next cycle | IT Management | O05, O06 |

## 3. Product Vision

*Deliverable 03 / working draft.* Purpose: establish the long-term direction and governing principles of the
Software Factory, aligned with the IT transformation strategy.

> **Product vision · PG00.** Enable IT teams to deliver trusted business change through an end-to-end digital,
> knowledge-driven and AI-native solution lifecycle.

The Software Factory connects people, processes, enterprise knowledge and intelligent agents to turn business intent
into validated IT solutions, while preserving human accountability and regulatory control.

### Product principles

| Principle | Design implication |
|---|---|
| P01 Knowledge-driven | Use governed enterprise knowledge as context; preserve source and version traceability. |
| P02 End-to-end digitalization | Connect workflows and artifacts across IT value stages; minimize manual handoffs. |
| P03 AI-native by design | Redesign workflows for human/agent collaboration rather than replicate existing tasks with AI. |
| P04 Human-centric & accountable | Assign clear decision rights; make risk-based human approvals explicit. |
| P05 Trust by design | Embed security, compliance, quality and evidence across the lifecycle. |
| P06 Interoperability & reuse | Expose reusable services; integrate existing platforms rather than duplicate them. |
| P07 Maturity-driven, risk-based autonomy | Score D/G/C/S per repo against the CIB maturity index; expand autonomy and scope only as the weaker axis in each pair is unlocked. Tool access is never gated by the score. |

### Product goals — contribution to IT outcomes

| Product goal | IT outcome |
|---|---|
| PG01 Deliver connected IT workflows | O01, O02 |
| PG02 Provide trustworthy, actionable knowledge | O03, O05 |
| PG03 Enable contextualized agentic execution | O01, O02, O04 |
| PG04 Provide verifiable, controlled delivery | O04, O05 |
| PG05 Improve IT practitioner experience | O06 |
| PG06 Measure and raise AI SDLC maturity to the highest sustainable level | O07 |

> **Scope boundary.** The product provides services to IT practitioners and process owners. Process accountability
> remains with the designated owners. Platform ownership, migration and agent autonomy require governance approval.

### View 06 — Software Factory Product Vision

P07 and PG06 are in the model but on none of the five source views.

![Product Vision — product goals PG01 to PG04 and IT outcomes](diagrams/view-06-product-goals.svg)

![Product Vision — PG05 Improve IT practitioner experience](diagrams/view-06-product-goal-pg05.svg)

![Product Vision — P01 Knowledge-driven, P02 End-to-end digitalization](diagrams/view-06-principles-p01-p02.svg)

![Product Vision — P03 AI-native by design, P04 Human-centric & accountable](diagrams/view-06-principles-p03-p04.svg)

![Product Vision — P05 Trust by design, P06 Interoperability & reuse](diagrams/view-06-principles-p05-p06.svg)

## 4. Value Proposition

*Deliverable 04 / working draft.* Purpose: identify internal customers, the value delivered to each population and
the associated product requirements.

| Stakeholder / job | Value proposition | Candidate requirement |
|---|---|---|
| Product Owner / BA — frame and specify change | V01 Faster discovery; less manual documentation; better impact visibility | R01 Contextual impact analysis and traceable requirements |
| Architect — assess and design solutions | V02 Reliable as-is context; consistent architecture; reviewable design | R02 Query baseline, evaluate options and validate models |
| Developer — implement change | V03 Less context switching; reviewable code aligned with validated design | R03 Generate code and PRs with source/design traceability |
| Tester / QA — verify expected behavior | V04 Earlier coverage; reusable tests; evidence linked to requirements | R04 Generate, execute and trace test evidence |
| Operations — run and restore services | V05 Faster diagnosis and change impact understanding | R05 Link runtime signals and incidents to architecture |
| Risk & Compliance — assess and evidence controls | V06 Earlier checks; audit-ready decision trail | R06 Enforce applicable controls and record approvals |
| IT Management — steer transformation | V07 Visibility into value, adoption and risks | R07 Measure flow, quality, cost and control outcomes |
| IT Management — steer AI SDLC maturity | V08 Know where the estate stands against the CIB maturity index and which axis to fund next | R08 Score, report and progress D/G/C/S maturity per repo and application, from automatically collected signals only |

### Priority journey: business change to production

| Frame | Design | Build | Verify | Release |
|---|---|---|---|---|
| Clarified need | Validated model | Reviewable change | Control evidence | Approved change |

### View 07 — Product Value Proposition

One view per value: the stakeholder, the value, the candidate requirement and the IT goal it advances.

![Product Value Proposition — V01 Product Owner / BA](diagrams/view-07-v01.svg)

![Product Value Proposition — V02 Architect](diagrams/view-07-v02.svg)

![Product Value Proposition — V03 Developer](diagrams/view-07-v03.svg)

![Product Value Proposition — V04 Tester / QA](diagrams/view-07-v04.svg)

![Product Value Proposition — V05 Operations](diagrams/view-07-v05.svg)

![Product Value Proposition — V06 Risk & Compliance](diagrams/view-07-v06.svg)

![Product Value Proposition — V07 IT Management](diagrams/view-07-v07.svg)

![Product Value Proposition — V08 IT Management](diagrams/view-07-v08.svg)

Product discovery will assess user needs, activity frequency, pain points, risk and feasibility, and validate the proposed requirements.

### Stakeholder, requirement, goal

How each stakeholder's further candidate requirements (R09 to R22) map to the IT goals.

| Stakeholder | Candidate requirement | IT goal |
|---|---|---|
| ST02 Architect | **R09 Onboarding gate.** Classify data sensitivity, score technical readiness and approve a per-application autonomy ceiling before onboarding any application to agent execution | G05 Strengthen risk management |
| ST09 Domain lead (scope migrates) | **R10 Role transition.** Give every person whose scope moves to the factory a tracked transition path to a factory role, and a rehearsed rollback to team-mode handling | G06 Empower IT teams |
| ST05 Operations | **R11 Unified intake.** Ingest every operational signal (Jira, ServiceNow, Jenkins, alerts, SBOM/CVE, mailbox) through one idempotent, loop-safe, deduplicated intake that always produces exactly one routed item | G04 Improve solution quality |
| ST01 Product Owner / BA | **R12 Spec reduction.** Reduce every routed ticket to the minimal executable context an agent needs (gap assessment, delta-only criteria, bounded KB extract), and return it to the PO with a precise question when it is not executable | G02 Increase IT efficiency |
| ST03 Developer | **R13 Sandboxed build.** Run every agent code change in an isolated, budget-bounded sandbox, reviewed by an independent model before a PR opens | G05 Strengthen risk management |
| ST04 Tester / QA | **R14 PR gates.** Gate every agent PR on CI, security (SAST/SCA) and independent AI review, plus human approval proportional to its autonomy level, with a self-contained evidence pack | G05 Strengthen risk management |
| ST10 Release manager | **R15 Progressive release.** Release agent changes progressively (canary, blue-green or shadow run) under a pre-approved standard change, with automatic rollback on a crossed threshold | G05 Strengthen risk management |
| ST05 Operations | **R16 Degraded-mode continuity.** Feed production signals back into the intake, and automatically reroute agent-dependent work to humans when the model service, gateway or orchestrator degrades | G05 Strengthen risk management |
| ST06 Risk & Compliance | **R17 Identity/audit/kill-switch.** Give every agent and the Intake its own identity and token, log every decision and its rationale, block prompt injection by construction, and provide a kill switch at every scope (agent, domain, flow, global) | G05 Strengthen risk management |
| ST07 IT Management | **R18 Evidence-based autonomy.** Require four weeks of shadow-mode agreement above a pre-agreed threshold against a finance-signed baseline before any flow opens to autonomous handling, and compute core KPIs automatically from Jira and Langfuse | G05 Strengthen risk management |
| ST11 Factory team / agent eng. | **R19 No silent regression.** Score every skill, prompt and model change against an internal task bank built from real closed tickets, and block release on any drop below the current version's score | G04 Improve solution quality |
| ST08 Application owner | **R20 Onboarding pipeline.** Run application onboarding as one automated, measured workflow — knowledge bootstrap, repository/environment automation, tool hookup and shadow entry — once the R09 gates are passed | G02 Increase IT efficiency |
| ST09 Domain lead (scope migrates) | **R21 Migration continuity.** Migrate a team's backlog, documentation and support routing into the factory in traceable, ordered waves, with a savings report finance can validate | G02 Increase IT efficiency |
| ST01 Product Owner / BA | **R22 Unified cockpit.** Give every human role one cockpit, scoped to their domain, showing sources, KB context, workflow history, escalations and live pipeline status | G06 Empower IT teams |

### View 21 — Stakeholder, requirement, goal

![Stakeholder, requirement, goal — Product Owner / BA](diagrams/view-21-st01.svg)

![Stakeholder, requirement, goal — Architect](diagrams/view-21-st02.svg)

![Stakeholder, requirement, goal — Developer](diagrams/view-21-st03.svg)

![Stakeholder, requirement, goal — Tester / QA](diagrams/view-21-st04.svg)

![Stakeholder, requirement, goal — Operations](diagrams/view-21-st05.svg)

![Stakeholder, requirement, goal — Risk & Compliance](diagrams/view-21-st06.svg)

![Stakeholder, requirement, goal — IT Management](diagrams/view-21-st07.svg)

![Stakeholder, requirement, goal — Application owner](diagrams/view-21-st08.svg)

![Stakeholder, requirement, goal — Domain lead (scope migrates)](diagrams/view-21-st09.svg)

![Stakeholder, requirement, goal — Release manager](diagrams/view-21-st10.svg)

![Stakeholder, requirement, goal — Factory team / agent eng.](diagrams/view-21-st11.svg)

### Goal × requirement

✓ = the candidate requirement advances the goal.

| Goal | R01 | R02 | R03 | R04 | R05 | R06 | R07 | R08 | R09 | R10 | R11 | R12 | R13 | R14 | R15 | R16 | R17 | R18 | R19 | R20 | R21 | R22 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G01 | ✓ | · | · | · | ✓ | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| G02 | · | · | · | · | · | · | ✓ | · | · | · | · | ✓ | · | · | · | · | · | · | · | ✓ | ✓ | · |
| G03 | · | ✓ | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| G04 | · | · | · | ✓ | · | · | · | · | · | · | ✓ | · | · | · | · | · | · | · | ✓ | · | · | · |
| G05 | · | · | ✓ | · | · | ✓ | · | · | ✓ | · | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | · | · | · | · |
| G06 | · | · | · | · | · | · | · | · | · | ✓ | · | · | · | · | · | · | · | · | · | · | · | ✓ |
| G07 | · | · | · | · | · | · | · | ✓ | · | · | · | · | · | · | · | · | · | · | · | · | · | · |

## 5. Baseline Architecture

*Deliverable 05 / working draft.* Purpose: establish a validated inventory of current IT processes, roles,
application services, tools and information assets.

### Current engineering workflow — JIRA and SWEEP

| JIRA ticket | SWEEP | Pull request | Human review |
|---|---|---|---|
| Description as input | Generates code | Proposed change | Review before integration |

| Business behavior | Application / service | Evidence status |
|---|---|---|
| Capture and describe change | JIRA — issue description | Identified; validate |
| Generate implementation | SWEEP — ticket-driven code generation | Identified; validate |
| Prepare proposed code change | SWEEP — pull request creation; repository platform to confirm | Identified; validate |
| Review proposed change | Human reviewer; review tool and policy to confirm | Identified; validate |
| Merge, test, deploy | Tools and controls to identify | To be documented |

### Baseline architecture discovery scope

| Area | Evidence to collect |
|---|---|
| Framing & design | Process maps, roles, design templates, approvals, handovers, architecture repository. |
| Engineering & quality | Repositories, build/test pipelines, code review rules, tooling, trace links. |
| Release & operations | CI/CD, release controls, ITSM, monitoring, incident records. |
| Knowledge & governance | Business docs, standards, code, architecture models, source ownership, access policies. |

> **Baseline acceptance.** A scoped inventory of processes, roles, application services, components, information
> objects and relationships, with source, date, version, coverage and validation status.

### View 08 — Baseline Engineering Workflow

![Baseline Engineering Workflow — JIRA and SWEEP](diagrams/view-08-baseline-engineering-workflow.svg)

Baseline validation reconciles documented design with repository versions, deployment evidence and expert confirmation to establish the actual implementation state.

## 6. Target Architecture

*Deliverable 06 / working draft.* Purpose: describe the target IT operating model and logical application
architecture, independently of implementation choices.

### Target business process / application service mapping

| IT business process | Software Factory application service | Knowledge produced / consumed |
|---|---|---|
| Frame business need | AS01 Contextual framing & impact analysis | Need, goals, impacted capabilities / processes |
| Define solution | AS02 Solution design assistance | Architecture options, decisions, requirements |
| Detail solution | AS03 Detailed design generation & validation | Specifications, interfaces, data models |
| Build solution | AS04 Code generation & change preparation | Design, code references, PR evidence |
| Verify solution | AS05 Test & control automation | Tests, acceptance criteria, results |
| Deploy & release | AS06 Release & deployment coordination | Release scope, approvals, deployed version |
| Operate & improve | AS07 Operational insight & impact analysis | Incidents, feedback, actual state |

### View 09 — Target IT Process & Service Map

![Target IT Process & Service Map — TP01 to TP06](diagrams/view-09-target-process-service-map.svg)

![Target IT Process & Service Map — TP06 Deploy & release](diagrams/view-09-target-tp06.svg)

![Target IT Process & Service Map — TP07 Operate & improve](diagrams/view-09-target-tp07.svg)

### Target process × application service

✓ = the service serves the process. *Least certain matrix: the four right-hand columns were read as AS10 to AS13.*

| Process | AS01 | AS02 | AS03 | AS04 | AS05 | AS06 | AS07 | AS08 | AS09 | AS10 | AS11 | AS12 | AS13 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TP01 Frame business need | ✓ | · | · | · | · | · | · | · | · | ✓ | ✓ | ✓ | ✓ |
| TP02 Define solution | · | ✓ | · | · | · | · | · | · | · | ✓ | ✓ | ✓ | ✓ |
| TP03 Detail solution | · | · | ✓ | · | · | · | · | · | · | ✓ | ✓ | ✓ | ✓ |
| TP04 Build solution | · | · | · | ✓ | · | · | · | · | · | ✓ | ✓ | ✓ | ✓ |
| TP05 Verify solution | · | · | · | · | ✓ | · | · | · | · | ✓ | ✓ | ✓ | ✓ |
| TP06 Deploy & release | · | · | · | · | · | ✓ | · | · | · | ✓ | ✓ | ✓ | ✓ |
| TP07 Operate & improve | · | · | · | · | · | · | ✓ | · | · | ✓ | ✓ | ✓ | ✓ |
| TP08 Discover and ingest knowledge | · | · | · | · | · | · | · | ✓ | · | · | · | · | · |
| TP09 Reconcile and validate knowledge | · | · | · | · | · | · | · | · | ✓ | · | · | · | · |
| TP10 Retrieve governed context | · | · | · | · | · | · | · | · | · | ✓ | · | · | · |

### Transversal logical services

- **Knowledge Platform · AS08–AS10.** Discovery and reverse engineering; model management and reconciliation;
  knowledge access and contextual retrieval.
- **Workflow & Integration · AS11.** Process execution, task routing, approval gates, connectors and audit events.
- **AI Platform · AS12.** Agent execution, evaluation, monitoring and controlled model access; reuse bank services
  where available.

### View 12 — Knowledge Discovery & Lifecycle

![Knowledge Discovery & Lifecycle](diagrams/view-12-knowledge-discovery-lifecycle.svg)

### View 11 — Logical Application Architecture

One view per logical component.

![Logical Application Architecture — AC01 Software Factory](diagrams/view-11-ac01-software-factory.svg)

![Logical Application Architecture — AC02 Knowledge Platform](diagrams/view-11-ac02-knowledge-platform.svg)

![Logical Application Architecture — AC03 Workflow & Integration Platform](diagrams/view-11-ac03-workflow-integration.svg)

![Logical Application Architecture — AC04 AI Platform](diagrams/view-11-ac04-ai-platform.svg)

### Target operating principles

Each domain owns the functional behavior of its workflows. Agents propose or execute within approved scope. Humans
retain decision rights for designated controls. Knowledge is produced by design and continuously reconciled against
implemented assets.

Target services may be realized by existing enterprise platforms, new components or a combination of both. SWEEP
capabilities will be integrated into the target service architecture, subject to migration and control readiness.

### Federated metamodel (M3 / M2 / M1) — target knowledge model

*Target extension / working draft.* Purpose: represent the knowledge base as a federated metamodel — one format for
many notations — together with the motivation reconstructed for this choice.

> **Federated metamodel · FMM.** One format for all notations: a graph of typed elements and relations, versioned as
> code and ready for AI use. Each notation keeps its own vocabulary; mappings connect them.

| Layer | What it is | Example |
|---|---|---|
| M3 — Meta-metamodel | The format's grammar (concept type, relation type, attribute) | "a Concept Type is an element type" |
| M2 — Notations | ArchiMate, TOGAF, UML (DDD / JPA / hexagonal), SQL DDL, BPMN | "a Business Process may produce a Business Object" |
| M1 — Models | A description of a real situation, written with a notation | "Client Request is a Value Stream stage of Origination" |
| M0 — Data | Reality; not stored here | the clients who actually ask for financing |

Interoperability is carried by notation mappings. The federated metamodel structures the Knowledge Base and supports
knowledge model & lifecycle management.

### Associated motivation (reconstructed)

> **Retro-documented.** The decision to adopt a federated metamodel predates this blueprint. The drivers below are
> reconstructed and **to confirm** with the team that made the choice; they are not a certified original rationale.

Goal **MG01 — Unified, AI-ready, governed knowledge model**, driven by:

| Decision driver | Why it points to a federated metamodel |
|---|---|
| DF1 Heterogeneous knowledge sources | Several modelling paradigms must coexist without loss. |
| DF2 AI-readiness | Agents need one uniform graph (retrieval, reasoning, checking). |
| DF3 Interoperability without lock-in | Keep each standard's vocabulary; agree only on the format. |
| DF4 Governance as code | YAML in one repository, reviewed and checked like source. |
| DF5 Longevity & evolvability | Add a notation (M2) under a stable grammar (M3) without rebuilding models. |
| DF6 Scale & consistency | ~19,000 converted elements need a checkable, uniform structure. |

MG01 contributes to G03 Master IT complexity and G04 Improve solution quality, is shaped by the principles Knowledge-driven, AI-native by design and Interoperability & reuse, and aligns with strategic choices S02 and S03.

## 7. Product Service Map

*Deliverable 07 / working draft.* Purpose: define the application services offered by the Software Factory and their
contribution to IT business capabilities.

| Service | Consumer / served activity | IT capability |
|---|---|---|
| AS01 Contextual framing & impact analysis | PO / BA — frame and assess need | Requirements Management |
| AS02 Solution design assistance | Architect — define options / design | Solution Architecture |
| AS03 Detailed design generation & validation | BA / designers — specify solution | Detailed Design |
| AS04 Code generation & change preparation | Developers — build and review | Software Engineering |
| AS05 Test & control automation | QA / control owners — verify | Quality Assurance; IT Risk & Compliance |
| AS06 Release & deployment coordination | Release teams — coordinate rollout | Release & Deployment |
| AS07 Operational insight & impact analysis | Operations — diagnose and improve | IT Operations |
| AS08 Knowledge discovery & ingestion | Knowledge curators — extract existing knowledge | Knowledge Management |
| AS09 Knowledge model & lifecycle management | Experts — reconcile, validate, version | Knowledge Management; Enterprise Architecture |
| AS10 Contextual knowledge access | Users and agents — retrieve governed context | Knowledge Management; cross-domain |
| AS11 Workflow execution & integration | All lifecycle actors — orchestrate and connect | Cross-domain enablement |
| AS12 Agent execution & evaluation | Domain teams — invoke and assess agents | Cross-domain enablement |
| AS13 AI SDLC maturity scoring & reporting | Management — score and report maturity (O07) | Measurement & Control |
| AS14 Application onboarding & readiness governance | Factory operations — onboard and ready an application | Factory Operating Model |
| AS15 Team scope migration & transition | Factory operations — migrate a team's scope | Factory Operating Model |
| AS16 Agent governance & security controls | Security / platform — govern agent identity and controls | Agent Governance |
| AS17 Value, cost & baseline measurement | Management — measure value, cost and baseline (O01–O06) | Measurement & Control |
| AS18 Cockpit & human-in-the-loop interaction | All human roles — supervise via scoped cockpit | Human Interaction |
| AS19 Compliance & audit evidence reporting | Compliance / audit — produce EU AI Act register and evidence | Measurement & Control |

### Proposed product structure

| Vertical services | Knowledge services | Shared platforms | Agent governance | Factory operating model | Measurement |
|---|---|---|---|---|---|
| AS01–AS07 | AS08–AS10 | AS11, AS12, AS18 | AS16 | AS14, AS15 | AS13, AS17, AS19 |

### View 10 — Software Factory Product Service Map

![Software Factory Product Service Map](diagrams/view-10-product-service-map.svg)

*AS13 is linked by an association in the source model, the 18 other services by an aggregation. The groupings are the proposed product structure of the same section.*

### Application service × capability

✓ = the service supports the capability.

| Service | C03 | C05 | C06 | C07 | C08 | C09 | C10 | C12 | C13 | C14 |
|---|---|---|---|---|---|---|---|---|---|---|
| AS01 Contextual framing & impact analysis | · | ✓ | · | · | · | · | · | · | · | · |
| AS02 Solution design assistance | · | · | ✓ | · | · | · | · | · | · | · |
| AS03 Detailed design generation & validation | · | · | · | ✓ | · | · | · | · | · | · |
| AS04 Code generation & change preparation | · | · | · | · | ✓ | · | · | · | · | · |
| AS05 Test & control automation | · | · | · | · | · | ✓ | · | · | · | ✓ |
| AS06 Release & deployment coordination | · | · | · | · | · | · | ✓ | · | · | · |
| AS07 Operational insight & impact analysis | · | · | · | · | · | · | · | ✓ | · | · |
| AS08 Knowledge discovery & ingestion | · | · | · | · | · | · | · | · | ✓ | · |
| AS09 Knowledge model & lifecycle management | ✓ | · | · | · | · | · | · | · | ✓ | · |
| AS10 Contextual knowledge access | · | · | · | · | · | · | · | · | ✓ | · |

Modelling convention: the Product aggregates its offered services and applicable contracts; Application Services serve Business Processes; Application Functions realize Application Services. Enterprise platform dependencies are represented separately where appropriate.

## 8. Gap Analysis

*Deliverable 08 / working draft.* Purpose: identify transformation opportunities by comparing baseline and target
architectures. Initial gaps are subject to baseline validation.

| Gap | Candidate difference / target change | Services | Outcomes | Priority |
|---|---|---|---|---|
| GAP01 Knowledge baseline | Reconstruct and reconcile architecture from docs/code; validate scope and provenance. | AS08, AS09, AS10 | O03, O05 | P0 |
| GAP02 Context discontinuity | Provide engineering workflows with linked, validated design knowledge in addition to change request context. | AS03, AS04, AS10 | O02, O04 | P0 |
| GAP03 Delivery traceability | Connect need, design, code, tests and PR approvals; validate coverage. | AS01, AS02, AS03, AS04, AS05, AS11 | O04, O05 | P0 |
| GAP04 Governance evidence | Integrate policy checks, human approvals and audit trail into workflow. | AS05, AS11, AS12 | O05 | P0 |
| GAP05 Design workflow | Standardize and digitalize selected framing/design activity. | AS01, AS02, AS03 | O01, O02 | P1 |
| GAP06 Engineering evolution | Integrate reusable engineering automation services within the target engineering journey. | AS04, AS12 | O01, O02 | P1 |
| GAP07 Quality automation | Link validation evidence to requirements and design. | AS05 | O04, O05 | P1 |
| GAP08 Lifecycle coverage | Expand to release, run and continuous improvement. | AS06, AS07 | O01, O03 | P2 |
| GAP09 Delivery maturity unlockers (D2–D4) | No CI / branch-protection / coverage-gate / auto-merge / IaC / rollback mechanics named; instrument the D-axis signal sources against AS04–06. | AS04, AS05, AS06 | O01, O02, O04 | P1 |
| GAP10 Governance evidence & policy-as-code (G3–G4) | No auto-generated release notes / diagrams / runbooks, no machine-readable control repository, no committee-automation path. | AS05, AS11, AS12 | O05 | P1 |
| GAP11 Machine-retrievable context & agent tooling (C3–C4) | No named connector / MCP registry, skills registry, corpus scoping per app, freshness gate or durable memory. | AS09, AS10, AS12 | O02, O03, O04 | P1 |
| GAP12 Machine-readable & generative specification (S3–S4) | No structured-requirement / requirement↔test traceability / agentic-intake mechanism named against AS01–02; QA Boost-equivalent not referenced. | AS01, AS02 | O01, O02, O04 | P2 |
| GAP13 No maturity measurement & scoring service | No application service instruments the AI SDLC maturity index itself (per-repo / app D/G/C/S scoring, rollup, management view). | AS13 | O03, O05, O07 | P0 |

Priority framework: P0 = pilot prerequisites; P1 = pilot enrichment and scaling; P2 = lifecycle expansion. Each gap is subject to validation, sizing and prioritization with domain owners.

### View 14 — Gap Analysis

![Gap Analysis — gaps, services and outcomes](diagrams/view-14-gap-analysis.svg)

*O06 is on the source view without a relation.*

### Prioritization decision framework

Rank by expected business / user value and risk reduction, then consider feasibility, dependencies, cost, adoption
and evidence confidence. Treat mandatory controls as gating conditions, not optional trade-offs.

> **Strategy-to-execution trace.** D01 → G01 → O01 → S01 / S03 → Software Engineering → AS04 → GAP06 → WP03 →
> delivery lead time / review quality. Conceptual trace across the blueprint viewpoints.

### View 18 — Strategy to Execution Trace

![Strategy to Execution Trace](diagrams/view-18-strategy-to-execution-trace.svg)

## 9. Product Roadmap

*Deliverable 09 / working draft.* Purpose: define value increments, transition architectures and work packages.
Scheduling and capacity allocation will follow scope validation.

| PL0 Baseline | PL1 Connected pilot | PL2 Scale | PL3 AI-native |
|---|---|---|---|
| Current landscape | Knowledge + digital flow | Integrated AI-assisted flow | Risk-based agentic execution |

| Work package | Horizon | Value increment, exit evidence, dependencies | Gaps addressed |
|---|---|---|---|
| WP01 Pilot baseline | PL0 → PL1 | AS08–10: ingest scoped business docs and code, reconcile knowledge and publish validated baseline. Exit evidence: expert acceptance; source links; coverage threshold agreed. Access and source ownership required. | GAP01 |
| WP02 Controlled workflow | PL0 → PL1 | AS03, 11, 12: digitalize selected design-to-code flow with risk controls. Exit evidence: end-to-end trace; approval gates; evaluation suite and rollback tested. WP01 and platform access. | GAP02, GAP03, GAP04, GAP05 |
| WP03 Engineering integration | PL1 → PL2 | AS04, 05: integrate code/PR and test services; reuse and migrate existing engineering automation as appropriate. Exit evidence: reviewable PR, linked test evidence, quality non-regression, pilot user adoption. WP02. | GAP06, GAP07 |
| WP04 Extend upstream & reuse | PL1 → PL2 | AS01, 02: add contextual framing/solution design; expand knowledge coverage across teams. Exit evidence: measured lead-time/effort benefit and reusable standards. WP01–02. | GAP01, GAP05 |
| WP05 Scale lifecycle | PL2 → PL3 | AS06, 07, 11, 12: extend to release/run; increase agent autonomy where authorized. Exit evidence: operational readiness, risk approval, ongoing evaluation, value proven. WP03–04. | GAP08 |
| WP06 Maturity baseline & reporting | PL0 → PL1 | AS13: score D/G/C/S per repo from A-signals first; publish the 4-number management view. Exit evidence: mapping coverage and first autonomy/scope distribution published. Runs in parallel with WP01. | GAP09, GAP10, GAP11, GAP12, GAP13 |

### View 15 — Product Roadmap

WP01, then WP02, then WP03 and WP04, then WP05; WP06 runs in parallel.

![Product Roadmap — plateaus, gaps and work packages](diagrams/view-15-product-roadmap.svg)

*The first relation (PL0 to PL1) was not readable in the recording and is assumed from the two that follow it (PL1 to PL2, PL2 to PL3).*

> **Pilot: design → code → reviewed pull request.** Select a representative change with a scoped architecture
> baseline. Generate or consume validated design, create a contextualized PR and capture review and test evidence.

### View 13 — Design to Code Pilot

![Design to Code Pilot](diagrams/view-13-design-to-code-pilot.svg)

*KO03 Architecture baseline is on the source view without a relation.*

Work packages represent logical delivery increments. Transition plateaus may overlap across domains. Migration of existing services requires equivalent functional coverage, controls, integration readiness and operational acceptance.

## 10. Value Framework

*Deliverable 10 / working draft.* Purpose: measure IT outcomes and product performance. Establish KPI baselines and
targets before pilot rollout.

| Outcome | KPI / definition | Evidence & guardrail |
|---|---|---|
| O01 Lead time | Median and p90 elapsed time: accepted change need → production. | Workflow / release timestamps. |
| O02 Cost of change | Median human effort hours per accepted comparable change. | Activity samples + usage costs. |
| O03 Architecture coverage | Validated in-scope required objects / links ÷ expected inventory. | Graph quality report; provenance checks. |
| O04 Quality | Rework rate; escaped defects per released change. | PR, QA and incident records. |
| O05 Traceability & controls | % in-scope changes with complete mandatory evidence and required approvals. | Workflow / control logs. |
| O06 Experience | User satisfaction survey and repeat usage among eligible pilot users. | Survey + telemetry. |
| O07 AI SDLC maturity | % of estate at autonomy ≥ 3 and % at scope ≥ 2 (min(D,G) / min(C,S)). | AS13 scoring; automatically collected signals only, no self-declaration. |

No KPI baseline is established yet: all seven are to establish.

### Product operational measures

Adoption: active eligible users and completed journeys. Knowledge: ingestion yield, validation rejection and
freshness. AI: task success against evaluation sets, unsafe action attempts, cost per accepted output. Workflow:
failed runs, recovery time and manual intervention rate.

### Measurement protocol

1. Agree definitions and control gates.
2. Capture a comparable pre-pilot baseline.
3. Measure the same cohort and change classes during pilot.
4. Review value, quality and risks together.
5. Scale only when evidence supports the decision.

> **North star (proposed).** Reduce time and effort to deliver a trusted, business-valued IT change, without degrading
> quality or control. Do not optimize throughput in isolation.

### View 16 — Product Value Framework

![Product Value Framework — outcomes and goals](diagrams/view-16-product-value-framework.svg)

## 11. Operating Model

*Appendix / governance & traceability.* Purpose: define the product governance framework, functional
responsibilities and decision interfaces. Role assignments are subject to organizational approval.

| Role | Primary accountability |
|---|---|
| GR01 Executive Sponsor | Strategic sponsorship, funding and escalated decisions. |
| GR02 Software Factory Lead | Overall transformation, governance and alignment with IT leadership. |
| GR03 Product Manager | Product vision, strategy, value, service coherence and cross-domain prioritization. |
| GR04 Project Manager | Planning, dependencies, delivery tracking and reporting. |
| GR05 Domain POs | Framing; Solution Design; Detailed Design; Engineering; Quality; Release/Run. |
| GR06 Platform POs (as needed) | Knowledge (Discovery and Management); AI; Workflow/Integration. |
| GR07 Architecture / process / risk owners | Architecture integrity, business process accountability, risk and control decisions. |

### View 17 — Product Operating Model

![Product Operating Model — governance roles](diagrams/view-17-product-operating-model.svg)

*The source view holds the seven roles without relations; the decisions are in the RACI matrix.*

### RACI matrix (decision × role)

*Proposed, to validate.* A = accountable, R = responsible, C = consulted, I = informed.

| Decision | GR01 | GR02 | GR03 | GR04 | GR05 | GR06 | GR07 |
|---|---|---|---|---|---|---|---|
| DEC01 Product vision & strategy | C | A | R | I | I | I | C |
| DEC02 Cross-domain prioritization & roadmap | I | A | R | I | C | C | C |
| DEC03 Funding & investment | A | R | C | I | · | · | · |
| DEC04 Architecture decisions (ADR) & gates | · | I | R | · | I | C | A |
| DEC05 Domain backlog & delivery | · | · | C | I | A/R | · | I |
| DEC06 Platform services (knowledge / AI / workflow) | · | · | C | · | I | A/R | C |
| DEC07 Risk & control acceptance | I | I | C | · | · | · | A/R |
| DEC08 Release & go-live | · | · | I | I | R | C | A |

### Knowledge base modelling conventions

Use stable IDs across views. Model IT capabilities once; distinguish Product and offered Application Services.
Represent architecture states with Plateaus, differences with Gaps and implementation increments with Work Packages.
Use properties or approved extensions for KPIs, source provenance and detailed-design objects. Validate relation
types against the adopted metamodel before import.

### Governance and validation milestones

Confirm scope, sponsorship and IT objectives; validate baseline assessments and pilot scope; establish data access,
product and architecture decision rights, platform integration and migration criteria; agree KPI baselines and risk
gates.

**Decision interface.** The product function produces and instructs the material (baseline, target proposals,
traceability) and proposes strategic content; it does not arbitrate. Architecture decisions (ARB, gates, ADR),
business strategy and architecture, and product backlogs remain with their respective owners. This "produce versus
arbitrate" boundary keeps the function complementary to existing and emerging roles — including enterprise
architecture — rather than duplicating them.

### Method references

- The Open Group: [How the ArchiMate Language and the TOGAF Standard Complement Each Other](https://help.opengroup.org/hc/en-us/articles/32115987894930-How-the-ArchiMate-Language-and-the-TOGAF-Standard-Complement-Each-Other)
- [ArchiMate 101](https://archimate-community.pages.opengroup.org/workgroups/archimate-101/)
- The Open Group: [Understanding the TOGAF Standard](https://help.opengroup.org/hc/en-us/articles/32726995273362-Understanding-the-TOGAF-Standard)

Architecture assurance: validate the proposed elements and relationships against the adopted metamodel before
publication in the Knowledge Base. This blueprint defines the content and viewpoints for subsequent formal modelling.

## 12. Catalogues

The elements of the model are in [`model/`](model/), one YAML file per family, with their type and, where the
catalogue gives one, their description.

| File | Elements | IDs |
|---|---|---|
| `model/motivation.yaml` | 41 | ITST01 … O07 |
| `model/strategy.yaml` | 53 | S01 … VS06-4 |
| `model/stage-value.yaml` | 22 | SV01 … SV22 |
| `model/product.yaml` | 14 | P01 … PG06 |
| `model/value-proposition.yaml` | 41 | ST01 … R22 |
| `model/baseline.yaml` | 16 | BA01 … BO02 |
| `model/target.yaml` | 53 | TP01 … PRD |
| `model/knowledge-model.yaml` | 7 | MG01 … DF6 |
| `model/roadmap.yaml` | 23 | GAP01 … WP06 |
| `model/operating-model.yaml` | 7 | GR01 … GR07 |

277 elements are transcribed, of the 290 of the source model. The source catalogues are: C.1 Capabilities (20),
C.2 Goals & Outcomes (16), C.3 Drivers & Assessments (20), C.4 Value Streams & Stages (28), C.5 Principles & strategic
choices, C.6 Application Services, Functions & Components (39), C.7 Stakeholders, Values & Requirements (47), C.8 Gaps
(13), C.9 Work Packages & Plateaus (10), C.10 Business Processes, Roles & Objects (23), C.11 Federated metamodel,
C.12 Operating-model decisions (8), C.13 Stage value (22).

## 13. AI SDLC Maturity Audit

*Working draft.*

> **Purpose.** Compare the Software Factory blueprint against the CIB IT Technical Architecture AI SDLC maturity
> index, and instruct what the vision / strategy needs to aim for the highest sustainable maturity level per axis.

Reference sources (not part of the Software Factory blueprint, provided by CIB IT Technical Architecture):
"Agentic AI Based SDLC Maturity Index Overview" (24/11/2026) and its companion "AI Maturity Index — practical
unlockers". Full audit note: `IT-Strategy/04-architecture/gap-analysis/ai-sdlc-maturity-audit.md`. Proposed adoption:
`IT-Strategy/04-architecture/decisions-ADR/ADR-001-adopt-ai-sdlc-maturity-index.md`.

### The model

**Scope = min(Context, Specification) · Autonomy = min(Delivery, Governance)**, each axis scored 0 (none) to 4
(maximum) per repo, rolled up worst-of to application. The weaker axis in each pair always governs — reaching maximum
maturity means **all four axes at level 4**, not a high score on the easiest two.

*Figure 13.1 — AI SDLC maturity quadrant. Illustrative sketch of the reference model, not ArchiMate notation. Current
position not yet measured; see WP06.*

```mermaid
quadrantChart
    title AI SDLC maturity quadrant (illustrative sketch)
    x-axis "Low autonomy" --> "High autonomy"
    y-axis "Low scope" --> "High scope"
    quadrant-1 "Autonomous feature delivery (target per PL3 / G07, to validate)"
    quadrant-2 "Developer-driven refactoring"
    quadrant-3 "Assisted editing"
    quadrant-4 "Always-on remediation"
    "Current position (to establish via WP06)": [0.06, 0.12]
```

### Blueprint coverage per axis

| Axis | Blueprint coverage (to validate) | Target | Missing unlockers (examples) | Gap |
|---|---|---|---|---|
| Delivery | D1–D2 implied (AS04, AS05) | D4 | changed-line coverage, auto-merge, IaC, rollback | GAP09 |
| Governance | G1 implied (GAP04) | G4 | policy-as-code, auto-generated release notes, committee automation | GAP10 |
| Context | C1–C2 implied (AS08–AS10) | C4 | MCP / connector registry, corpus scoping, durable memory | GAP11 |
| Specification | S1 implied (AS01, AS02) | S4 | structured requirements, requirement↔test traceability, QA Boost | GAP12 |
| Measurement | absent — no service scores anything | — (enabling) | per-repo scoring, rollup, 4-number management view | GAP13 |

None of the coverage cells are measured — they are read from the blueprint's prose, which predates the reference
model. The first trustworthy numbers come only once WP06 publishes mapping coverage and the A-signal distribution
(see AS13).

### AI SDLC maturity — objects across the blueprint

| Object | Home deliverable |
|---|---|
| D07 / A07 / G07 / O07 | IT Motivation — mandate to measure and raise AI SDLC maturity |
| P07 | Strategy principles — maturity-driven, risk-based autonomy (weaker axis governs) |
| PG06 | Product Vision — measure and raise AI SDLC maturity to the highest sustainable level |
| AS13 | Target Architecture — new Measurement & Control service |
| GAP09–GAP13 | Gap Analysis — one gap per axis plus the missing measurement service |
| WP06 | Product Roadmap — maturity baseline & reporting, starting from A-status signals |
| R08 / V08 | Value Proposition — IT Management requirement to steer by maturity axis |
| O07 + management view | Value Framework — % at autonomy ≥ 3 / scope ≥ 2, blocking-axis distribution, mapping coverage, D2 burn-down |

> **Open scope question (for sponsors / ARB, not a gap).** The reference deck places the Software Factory as one
> part of a wider mesh that also includes a companion **Agent Factory** and a **graph of infrastructure and policy
> assets** mapped to business knowledge. Neither is referenced in the current blueprint. Whether they sit inside or
> outside the Software Factory perimeter is a scoping decision for sponsors / ARB, not instructed here.

## Transcription notes

- **Views not redrawn one for one.** The source splits some views by an automatic rule; the titles here say what each
  one holds. View 20 writes every access from the step to the object, with "reads" or "writes" on the line. View 10
  adds the groupings of the proposed product structure. On view 14 the gap-to-service associations are written service
  first so that services, gaps and outcomes read left to right; an association has no direction.
- **Lines not readable in the recording.** View 15: the first relation (PL0 to PL1) is assumed. View 19: five relations
  of the first view were rebuilt from the strategic choice × capability matrix.
- **Matrices.** Target process × application service and stage × outcome were read cell by cell on zoomed frames and
  are the least certain. The strategic choice × goal, outcome × KPI baseline and stage × beneficiary matrices repeat
  the tables above and are not reproduced.
- **Model coverage.** 277 of the 290 elements: the federated-metamodel objects of catalogue C.11 other than MG01 and
  DF1–DF6, and the decisions DEC01–DEC08 (in the RACI table), are not in `model/`.
- **Element types.** Stages of a value stream are value streams; SV and V elements are values; S elements are courses
  of action. The types the AIToolbox model vocabulary does not name yet use the notation ids (`course-of-action`,
  `value`, `application-function`, `product`, `plateau`, `gap`, `work-package`).

