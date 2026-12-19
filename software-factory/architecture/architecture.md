# Software factory (SoFy): TOGAF architecture document

Dec 16, 2026 · @Someone · updated Dec 19, 2026

The software factory takes a Jira ticket from intake to production, with agents that prepare the work and people who decide. The target is all nine MCA domains end to end by 31 March 2027, starting with Credit Analysis & Decision on 26 February.

This document is a draft for validation. It follows the TOGAF ADM phases, and each phase carries its ArchiMate views. Anything marked “proposal” has not been decided yet.

&#91;image: Layered view: business, cockpit, agents, control, knowledge and technology\]

*View 1. The software factory in one view.*

## What changed on 19 December

This version takes in two later drafts: the deliverable chain (framing to promotion) and "SoFy: four workflows, today and with SoFy" (17 December, with the lean path of change request KCR-01). Every change below is marked "Updated" or "New" where it appears.

| Change | Where |
| --- | --- |
| The domain decides the gates; the Architecture Board decides only cross-domain or structuring changes | Gates |
| A lean path for user stories, a standard path for everything else, and no-go zones | Change classes |
| The deliverables each gate checks, from the framing brief to the baseline update | Deliverables and gates (new) |
| Who decides each step, with the Definition of Ready, the UAT sign-off and the quality gate | Phase B |
| A step or gate is decided on the deliverable itself: views of what changes, mockups, texts, tables and diffs on each decision page (proposal) | Cockpit, evidence at each step and gate (new) |
| Four workflows, today and with SoFy, with counts per item | Phase B (new) |
| A failing test before an incident fix, and who picks the class at reconciliation | Phase G |
| Dynatrace as a second production source from Q2 | SF20 |
| Three more decisions to take | Risks and open decisions |

The 16 views were not redrawn: views 3, 4, 12 and 14 no longer match the text where they show who decides.

## What we need from you

Please comment before Jan 8, 2027, the date by which G1 is needed for the whole factory.

| Reader | Please validate | Sections |
| --- | --- | --- |
| Software factory architect | The whole model, the views, the gates and the migration plan | All |
| Software factory architect | Application platform, sandbox hosts, use of Claude by a service | Phase D |
| Software factory architect | Who builds the three new Sweep agents, and the model of the review agent | Phases C and E |
| Knowledge owner | What each source is trusted for, and the content of every element | Phase C, knowledge base |
| Knowledge owner | The six checks that make a domain ready | Phase F |
| Knowledge owner | Who accepts what, and the time the two transversal experts can give | Phases B and F |
| Both | The open decisions | Risks and open decisions |
| Both | The framing steps, one G1 for a whole program, and the choice of the pilot | Programs and projects |
| Both | The small changes a business user can ask for, and their limits | Business users: try and ask |

## Preliminary phase: principles and governance

One rule carries the whole architecture: an agent drafts, a person decides. No agent merges code, approves a gate or deploys beyond integration.

### Principles

P01 to P07 come from the software factory blueprint.

| Principle | What it means in the factory |
| --- | --- |
| P01 Knowledge-driven | Every agent works from accepted knowledge and cites its source |
| P02 End-to-end digitalization | One flow from the Jira ticket to production, visible in the cockpit |
| P03 AI-native by design | Steps are designed for people and agents together |
| P04 Human-centric and accountable | Each decision has one named role |
| P05 Trust by design | Every agent action is logged; no release without G4 |
| P06 Interoperability and reuse | Jira, Bitbucket, Sweep and the pipeline are reused |
| P07 Maturity-driven autonomy | Autonomy is earned, per type of work and application |

### Gates and their TOGAF meaning

*Updated 19 December: the domain decides; the Architecture Board (ARB) decides a gate instead if the change is cross-domain or structuring. A change is cross-domain or structuring when it touches two or more domains, or when its class is re-architecting (decided 19 December).*

| Gate | ADM phase | TOGAF meaning | Question | Who decides |
| --- | --- | --- | --- | --- |
| G1 | A | Approval of the Statement of Architecture Work | Is the scope agreed? | Lead BA and architect |
| G2 | B, C, D | Approval of the Target Architecture, with its gap analysis | Is the target compliant and the gap known? | Domain architect |
| G3 | E, F | Approval of the Implementation and Migration Plan | Are the work packages ready? | Architect and lead BA |
| G4 | G | Architecture Compliance Review, before release | Does the code match the design? | Domain architect |

Two checks sit between the gates:

- **Definition of Ready (DoR):** the Tech Lead and the architect confirm that coding can start: the detailed design and the API contracts exist.
- **Quality gate:** the pipeline checks of the wagon, before G4.

A decision that touches two or more categories of the impact checklist also needs a vote of the Architects Community.

### Deliverables and gates

*New, 19 December.* Each gate checks named deliverables. The feasibility study and the decision record are written only when the change class needs them.

| Stage | ADM | Deliverable | Content | Then |
| --- | --- | --- | --- | --- |
| Framing | A | Framing brief | Outcomes, measures, out of scope | |
| Framing | A | Framing note | Domain impacts, epics, MVPs | G1 |
| Architecture | B to D | Architecture Definition Document (ADD), baseline and target | Current and future views | |
| Architecture | B to D | Architecture feasibility study (ASD), only if needed | Feasibility | |
| Architecture | B to D | Gap list | What changes, baseline to target | |
| Architecture | B to D | Architecture Decision Record (ADR), only if needed | The decision and its reason | G2 |
| Plateau | E to F | Plateau and roadmap | A stable step, ordered work packages | |
| Plateau | E to F | Work packages | One work package is one feature, delivered as several stories | |
| Plateau | E to F | Design note | Solution outline per work package | |
| Plateau | E to F | Detailed design (DD) | Sequence diagrams, decision tables | G3, then DoR |
| Build | G | Code, tests, API contracts | One pull request per story | Quality gate, then G4 |
| Promotion | After G4 | Release and ADD baseline update | The plateau becomes the new baseline | |

The next change starts from this new baseline.

```mermaid
flowchart TB
  FB["Framing brief"] --> FN["Framing note"] --> G1{{"G1 · scope agreed?"}}
  G1 --> ADD["ADD: baseline and target"] --> GAP["Gap list"] --> G2{{"G2 · compliant, gap known?"}}
  ASD["ASD feasibility study"] -.-> ADD
  ADR["ADR decision record"] -.-> GAP
  G2 --> PL["Plateau and roadmap"] --> WP["Work packages"] --> DN["Design note"] --> DD["Detailed design"]
  DD --> G3{{"G3 · work packages ready?"}} --> DOR{{"DoR · DD and API contracts exist?"}}
  DOR --> CODE["Code, tests, API contracts"] --> G4{{"Quality gate, then G4 · code = design?"}}
  G4 --> REL["Release and ADD baseline update"]
  REL -. "the next change starts from this baseline" .-> FB
```

### Change classes

The class of a change decides its gates.

| Class | Example | Gates |
| --- | --- | --- |
| Simplification | Story or routine task, API contract update | Lean path: G4. Standard path: Definition of Ready, G4 |
| Feature within target | New work package, target unchanged | G3, G4 |
| Incremental | Synchronous call replaced by an event | G2, G3, G4 |
| Re-architecting | New technology stack, service extraction | G1, vote, G2, G3, G4 |

“Feature within target” is a local addition, not a TOGAF class.

### Lean path and standard path

*New, 19 December, from change request KCR-01.* The agent proposes the class, the route and the path of an item; a person approves them.

| Path | For | What it removes |
| --- | --- | --- |
| Lean | A user story that is reversible, inside the existing architecture and outside the no-go zones | Design approval, Definition of Ready, and any architect stop before G4 |
| Standard | Epics and features, always; a user story in a no-go zone | Nothing |

The no-go zones are pricing, limits, access rights, interfaces and regulatory reporting. A story that touches one takes the standard path: design approval and the Definition of Ready come back.

How a class, a route and a path relate is not written yet (open decision).

## Phase A: architecture vision

The factory answers five problems of IT delivery today: slow handovers, rework, scattered knowledge, weak traceability and dispersed evidence.

&#91;image: Motivation view: drivers, problems, goals, outcomes and epics\]

*View 2. Why we build the factory. The links from epics to outcomes are proposals.*

### Statement of Architecture Work

| Item | Content |
| --- | --- |
| In scope, Q1 2027 | Intake, knowledge base, ticket to pull request, wagons and release, cockpit, autonomy and KPIs, safety checks, and a pilot of program framing |
| Domains | Credit Analysis & Decision first, then the eight other MCA domains together |
| Later | The rest of programs and projects, seven complementary features and try before build (SF40) in Q2; then Loan IQ, maturity score per repository (SF18) and business self-service (SF41) |
| Intake, first version | Jira tickets only, 100 to 500 a week |
| Hosting | On-premises, inside the bank |
| Data | Up to Confidential. Nothing Secret, no MNPI |
| Build team | 20 to 40 people full time, with Sweep and Claude |
| Domain effort | Lead BAs and delegates: 3 days a week or more |
| Method | The factory is built with its own process: one feature is one work package, delivered as several stories |

The nine MCA domains are Origination & Structuration, Credit Analysis & Decision, Portfolio, Client Credit Risk Monitoring, Contract & Implementation, Asset Management, Credit Protection, Syndication, and Reporting & Data.

### How success is measured

| KPI | Definition (proposal) | Baseline in January |
| --- | --- | --- |
| Lead time | Median days from approved need to production | Possible, from Jira |
| Items delivered per month | Items in production, by type and domain | Possible, from Jira |
| Share of work done by agents | Steps done by an agent and accepted without rework, over all steps | Zero by definition |
| Cost per delivered item | People, platform and model cost, over items delivered | Hours per item are not tracked today |

Defects found in production per delivered item sit next to these four, so that speed cannot hide lower quality (proposal).

*New, 19 December.* No gain is measured yet: the baseline starts in January. At level A1 the number of approvals goes up, because each agent draft gets a human decision; it falls as agents earn autonomy, type of work by type of work.

## Phase B: business architecture

Eight steps take a ticket to production, and each one has a named decider. *The table below was updated on 19 December.*

### Who decides at each step

&#91;image: Roles assigned to the eight steps\]

*View 3. Who decides at each step.*

| Step | Agent prepares | Who decides |
| --- | --- | --- |
| SP01 Confirm triage | Type, priority, domain, duplicates | Any BA of the domain. A duplicate, no-code or won't-fix story can be closed here |
| SP02 Approve need and priority | Need, criteria, examples, change class, route and path | User story: BA, then lead BA. Feature: lead BA and architect |
| SP03 Approve gaps and design | Gaps, components, interfaces, data, tests, risks | Lean path: skipped. Standard path: architect and lead BA at G3, then Tech Lead and architect confirm the Definition of Ready |
| SP04 Build and test | Code and tests, one pull request per story | Developer takes over after three failed attempts |
| SP05 Review pull request | Independent review remarks, from another model | Developer approves and merges; the Tech Lead also reviews incremental or re-architecting changes |
| SP06 G4 Review compliance | Wagon checks, then comparison of code and design | A business tester signs off the UAT: a business user who works with the function that changes, so it depends on the item (decided 19 December); domain architect decides G4; ARB if cross-domain or structuring |
| SP07 Release wagon | Change request with the G4 report | Domain delegate, with change management |
| SP08 Accept knowledge update | Draft update from the merged code | Lead BA and domain delegate; a transversal expert gives the final validation if shared |

Each story rejected at triage becomes a test case for the agent.

The lead BA decides in three steps and can become the bottleneck, so each domain needs a named deputy (proposal).

### Four workflows, today and with SoFy

*New, 19 December.* Counts per item at level A1, the starting level of autonomy.

| Item | Steps today | Of which done by hand | Agent steps with SoFy | Human decisions with SoFy | Gates |
| --- | --- | --- | --- | --- | --- |
| Epic | 7 | 6 | 6 | 6 | G1, G2, G3 |
| Feature | 10 | 7 | 6 | 8 | G3, DoR, G4 |
| User story, lean path | 8 | 5 | 4 | 6 | G4 |
| Critical bug | 7 | 5 | 5 | 5 | Fast-track G4 |

"Done by hand" counts writing, searching, coding, testing and investigating; reviews, approvals and releases are left out. With SoFy, one such step stays by hand for each item.

**Epic: from intention to approved plan.** A business intention becomes approved epics, one per domain, with target, gaps and plan. Epics always take the standard path.

| Today | With SoFy |
| --- | --- |
| Business shares an intention | Business shares an intention |
| Program manager scopes it in PowerPoint | SoFy drafts the brief with sources; sponsor and program manager confirm it |
| Lead BAs assess impacts by hand | SoFy finds impacts in the knowledge base; the lead BA of each domain confirms them |
| Architect describes the target in documents | SoFy drafts epics and MVPs; program manager and lead BAs agree them together |
| Program manager plans and budgets in Excel | G1: lead BA and architect approve the scope; SoFy creates one epic per domain |
| Architecture Board reviews a manual pack | SoFy describes baseline, target and gaps; G2: the domain architect approves them |
| Lead BAs rewrite the plan as tickets | SoFy drafts plateaus, features and design; G3: architect and lead BA approve the plan |

**Feature: one work package, many stories.** A feature that fits the approved target enters at G3 and is delivered as several stories in one wagon. A feature that changes the target goes through G2 first. Features always take the standard path.

| Today | With SoFy |
| --- | --- |
| Business describes the feature; a BA writes the specification | Business or a BA raises the feature; SoFy refines it and proposes class, route and path |
| Architect searches scattered documents | Lead BA and architect approve need, class and route; SoFy checks it fits the target |
| Lead BA splits it into stories by hand | SoFy drafts work package, design and stories; G3: architect and lead BA approve them |
| Developers code (Sweep helps on MCA) | DoR: Tech Lead and architect confirm coding can start; SoFy codes and tests, one pull request per story |
| QA tester tests, partly by hand; developers fix and test again | Developer approves and merges each pull request; SoFy checks the wagon |
| Business tester runs the UAT | Business tester signs off the UAT |
| Architect reviews, often too late | G4: the domain architect approves compliance |
| Change management deploys to production | Delegate and change management release the wagon; SoFy drafts the knowledge update; lead BA and delegate accept it |

**User story: the lean path.** The most frequent item.

| Today | With SoFy |
| --- | --- |
| BA writes and copies the ticket | BA raises the story; SoFy refines it and proposes the lean path |
| Lead BA sorts the backlog by hand | BA, then lead BA confirm need, priority and path |
| Developer codes (Sweep helps on MCA) | SoFy codes, tests and opens one pull request |
| Peer or Tech Lead reviews the pull request | The review agent reviews with another model; a developer approves and merges |
| QA tester tests, partly by hand; developer fixes and tests again | SoFy checks it inside its wagon |
| Business tester runs the UAT | Business tester signs off the UAT |
| Change management deploys to production | G4: the domain architect approves compliance; delegate and change management release the wagon; lead BA and delegate accept the knowledge update |

**Critical bug: fixed first, reconciled after.** A non-critical bug follows the user story flow.

| Today | With SoFy |
| --- | --- |
| Support receives the incident | Support raises the incident; SoFy adds context and flags duplicates |
| Support looks for the cause; a developer takes over the investigation | A BA confirms it is critical; SoFy writes a test that fails |
| Developer writes the fix | SoFy fixes the bug and opens the pull request |
| Peer or Tech Lead reviews the pull request | Developer approves and merges the pull request |
| QA tester tests the fix | SoFy compares the fix with the design; G4: domain architect, fast track, working hours |
| Change management deploys to production | Delegate and change management release within 24 working hours; SoFy drafts the reconciliation; the domain architect validates it and picks the class |

### One path per type of work

An epic passes every gate. A feature, a story or a technical task is classified first, and its class sets the entry point. An incident fix is built at once, then passes a fast-track G4 before release.

&#91;image: Paths of an epic, a feature, a story, a technical task and an incident through the ADM phases\]

*View 4. Change delivery paths, mapped to the ADM phases.*

## Phase C: data and application architecture

People decide in the cockpit, agents work through one gateway, and the knowledge repository is the single source of truth. The blueprint services (AS01 to AS19) are the Architecture Building Blocks. The components below are the Solution Building Blocks.

### Data

All data is classified up to Confidential.

| Data object | Owner |
| --- | --- |
| KD01 Intake item | Lead BA |
| KD02 Knowledge element | Lead BA and domain delegate |
| KD03 Wagon report | Domain delegate |
| KD04 Gate decision | Domain architect |
| KD05 Audit record | Software factory architect |
| KD06 KPI measure | Software factory architect |

### Knowledge base

The knowledge is written in YAML and stored in Git. The Archi file and the diagrams are generated from it and never edited by hand. Every change is a pull request that a person accepts. Each code merge opens a draft update, and the drafts are accepted with each wagon.

&#91;image: Knowledge base components, sources and owners\]

*View 5. Knowledge base, from sources to agents.*

| Source | Trusted for (proposal) | Limit |
| --- | --- | --- |
| Code | What the system does today | Does not say why |
| Word and PDF procedures | What the system should do | May be outdated |
| Group data dictionary | Definitions of data | Covers data only |
| Confluence | Context and explanations | May be outdated |
| Jira history | Reasons for past decisions | Never a rule on its own |

When the code and a procedure disagree, the agent reports a conflict and never picks one.

Every element carries an ID, a type, a name, a layer (business, capability or code), a scope (local or shared), its source, its status, its owners, its date of acceptance and its classification.

### Intake

Each new Jira ticket creates exactly one item. The agent proposes a type, a priority, a domain and likely duplicates. Jira changes only after a BA confirms. If the model is unavailable, the ticket goes to a manual queue.

&#91;image: Intake components between Jira, the agent and the BA\]

*View 6. Intake, from a Jira ticket to a confirmed triage.*

### Ticket to pull request

Sweep is extended from coding to refinement, gap analysis and design. Coding starts only when the design and the API contract are approved. The review agent sits outside Sweep and uses a different model, so the author never reviews its own code.

&#91;image: Sweep agents, review agent and the steps they serve\]

*View 7. From ticket to pull request.*

### Cockpit

&#91;image: Cockpit screens, their users and the services behind them\]

*View 8. Cockpit screens, users and services.*

| Screen | Main user | Question it answers |
| --- | --- | --- |
| CI01 My actions | Lead BA and operational roles | What waits for me? |
| CI02 Programs and projects | Project manager | Will the project deliver on time? |
| CI03 Item page | BA, developer | What was asked, what was done, what is next? |
| CI04 Assistant | Everyone | Refine, find, start the next step |
| CI05 Wagons | Domain delegate | What leaves, when, and is it compliant? |
| CI06 KPIs | Head of IT, Head of Domains | Are we better than the baseline? |
| CI07 Changes and plateaus (proposal) | Domain architect | Which class, gate and plateau? |
| CI09 Try it (Q2) | Business user | Does this change do what I need? |
| CI10 Ask for a change (later) | Business user | Can I have this small change, and when? |

Jira stays open and remains the system of record for tickets. Gate decisions are taken only in the cockpit, so the evidence is complete (proposal).

#### Evidence at each step and gate (proposal, 19 December)

A step or gate is decided on the deliverable itself, not on a summary of it. Each decision page shows, before the decision: what changes (one line per angle), the evidence, and the deliverables the decision checks with their state (present, not needed, missing, not checked). Each piece of evidence names its deliverable and its source.

| Step or gate | Evidence shown |
| --- | --- |
| SP01 Triage | The ticket as written; the likely duplicate side by side |
| SP02 Need · G1 | Refined need and criteria, or framing brief and note; mockup of the screen today and proposed; view of what the change touches |
| SP03 Design · G2, G3 | Architecture view in three states (what changes, today, target); sequence today and target; gap list; ADR; impact checklist; tests |
| SP04 Build | The attempts, the failing test, the rule it breaks |
| SP05 Pull request | Diff, remarks of the independent review, code against the design, tests, the screen rendered from the branch |
| SP06, SP07 Wagon · G4 | Wagon checks, compliance by item, each deviation as a view (designed, built, difference) with the code behind it, UAT sign-off |
| SP08 Knowledge | Each element as a diff, with the view it changes; for a conflict, both sources quoted with what each is trusted for |
| Autonomy raise | Agreement by week, every case where a person changed the agent's output |

Architecture views are generated from the knowledge base in the architecture notation; an element is marked added, changed or removed in words. It extends SF13 (My actions and item page) and SF14 (wagon and project views); the views come from the gap assessment (SF06).

## Phase D: technology architecture

The factory runs on-premises, inside the bank. Its agents use self-hosted models until security approves calls to Claude from a service.

&#91;image: Technology nodes inside the bank, with Claude outside\]

*View 9. Where the factory runs.*

| Part | Proposal | Status |
| --- | --- | --- |
| Application platform | Hosts every factory service | To define |
| Database | Oracle, the existing stack | Proposal |
| Git and pipeline servers | Bitbucket and the existing pipeline | Exist |
| Sandbox hosts | Isolated, no access to production | To define |
| Models | Self-hosted Qwen, Mistral and gpt-oss | Exist; capacity to measure |
| Claude | Used by people; by a service only if security approves | To approve |

Five technical requirements apply to every component:

- **TR01:** no code or data leaves the bank unless security approved that use.
- **TR02:** model capacity is measured before each wave.
- **TR03:** development, integration, UAT and production are separate.
- **TR04:** if the factory is down, teams can still fix and release by hand.
- **TR05:** knowledge and audit data can be restored after a failure.

## Phase E: gaps and solutions

Most of the factory is new. Jira, Bitbucket, the pipeline, Sweep for coding and the self-hosted models exist and are reused.

| Area | Exists today | To amend | New |
| --- | --- | --- | --- |
| Knowledge base | Credit Analysis & Decision, finished and used | Its storage and format, to check | Eight domains; extraction agent, checks, search, drift check |
| Intake | Jira and its connector | None | Intake service and agent |
| Ticket to pull request | Sweep for code and pull requests, Bitbucket | Sweep: refinement, gaps, design | Independent review agent; sandbox to confirm |
| Wagons | Pipeline, SonarQube, some Playwright tests | Non-regression coverage | Wagon agent, performance tests, vulnerability scan |
| Cockpit | A mockup | None | Every screen, the assistant, Jira synchronisation |
| Control | Nothing | None | Gateway, autonomy settings, audit log, agent register, test bank, KPI calculator |
| Programs and projects | Plans and budgets in Excel and PowerPoint; Clarity, little used | Project view of the cockpit (SF14) | Framing workspace, framing agent, forecast calculator |

The 46 features that close these gaps form nine epics. Twenty-seven are planned for Q1 2027, seventeen for Q2 and two come later.

&#91;image: Forty-six features grouped in nine epics\]

*View 10. Feature map. Dashed features come after Q1.*

### Complementary features: safety, savings and scale

Eight features secure the plan. Only the safety checks belong to Q1, because the wagons require them and agents start to upgrade libraries in February.

| Feature | What it gives | Epic | Services | Requirements | Delivered |
| --- | --- | --- | --- | --- | --- |
| SF33 Build the safety checks | Vulnerability scan and performance tests | Wagons and release | AS05 | WR13, WR14 | Scan by 26 February, tests by 31 March |
| SF34 Keep a savings ledger | Hours and cost per item, savings signed by finance | Evidence and KPIs | AS17 | AR13, AR14 | Q2, first |
| SF35 Run upgrade campaigns | One change applied to many repositories, followed as one job | Ticket to pull request | AS04, AS11 | DR14, DR15 | Q2, first |
| SF36 Generate regression tests | Missing tests written from the accepted business rules | Wagons and release | AS05 | WR15, WR16 | Q2, first |
| SF20 Production signals to Intake | A ServiceNow incident or a Dynatrace alert becomes an intake item with its context (Dynatrace added 19 December) | Onboarding and operations | AS07, AS11 | IR13, IR14 | Q2 |
| SF37 Balance the review queue | Pull requests shared between developers, with a limit | Cockpit | AS18 | QR13, QR14 | Q2 |
| SF38 Manage model capacity | Load and waiting time by model, incidents first | Autonomy and agent control | AS12 | AR15, AR16 | Q2 |
| SF39 Produce the audit file | Decisions, tests and G4 report of a release in one file | Evidence and KPIs | AS19 | AR17 | Q2 |

The savings ledger needs a baseline. Hours per item should be recorded from January, before the feature exists (proposal).

## Phase F: migration plan

Three plateaus lead to the target. A plateau is a Transition Architecture in TOGAF. The first one is the one to protect. The scope and the end of March are decided; the other dates are proposals.

| Plateau | What works at the end | Date |
| --- | --- | --- |
| PL-SF1 | Credit Analysis & Decision, end to end | Feb 26, 2027 |
| PL-SF2 | All nine MCA domains, end to end | Mar 31, 2027 |
| PL-SF3 | Programs and projects in full, seven complementary features and SF40 (Q2), then Loan IQ, SF18 and SF41 | After Q1 2027 |

### Build plan

Six teams build 26 of the 27 features for Credit Analysis & Decision first (proposal). The safety checks (SF33) go to an additional capacity, still to be named, so no other feature moves. March adds the last five, including the two features of the program framing pilot, and rolls the factory out to the eight other domains. No code starts before the G2 of its epic.

&#91;image: Six teams, an additional capacity and their features from January to March 2027\]

*View 11. Roadmap, January to March 2027.*

### Bringing a domain in

Each domain starts with one application, so its knowledge base stays small enough to finish (proposal). The eight domains build their knowledge from 11 January to 12 February, which gives about 15 days per lead BA and per delegate.

A domain is ready when six checks pass (proposal):

1. Every repository is listed and linked to a component.
2. Every interface between applications is described.
3. The main business rules are written, each with its source.
4. The lead BA checks 50 elements at random and at least 90% are right.
5. No accepted element is without a source.
6. The lead BA, the delegate and a deputy for each are named.

On Feb 12, 2027, a domain that does not pass stays on the Intake only, and joins ticket to pull request when it passes (proposal).

## Phase G: compliance and release

No non-compliant change goes to production. G4 always comes before the release.

### Wagons

Each domain decides its own release rhythm. The wagon agent runs the checks in integration, which is the last step an agent can run alone. Business UAT, G4 and the release follow, each with a person.

&#91;image: Steps of a wagon, its checks and the incident path\]

*View 12. Wagon, from content to production.*

| Check | Today | Plan (proposal) |
| --- | --- | --- |
| Non-regression tests | Some, with Playwright | Complete the coverage per domain, with SF36 from Q2 |
| Code quality | SonarQube, in the pipeline | Keep |
| Vulnerability scan | Missing | SF33, by 26 February, because agents upgrade libraries |
| Performance tests | Missing | SF33, by the end of March |

Until a check exists, the wagon report says “not checked”.

### Critical incidents

- A critical bug is fixed in production within 24 working hours, which means one working day around the clock.
- The domain architect decides the fast-track G4, in working hours only. There is no on-call system, so outside these hours the fix is prepared and waits.
- A release despite a deviation needs a dispensation with a reason, an owner and an end date.
- Each fast-track release opens a reconciliation item, so the model catches up.

*Updated 19 December:*

- A BA confirms that the incident is critical before the fast track starts.
- The agent writes a test that fails before it writes the fix.
- The agent drafts the reconciliation; the domain architect validates it and picks the change class.
- Until Q2, support raises the incident in Jira. From Q2, ServiceNow and Dynatrace raise it directly.

## Phase H: change and autonomy

Every agent starts at level A1, with an approval at each step. It earns more freedom with results, per type of work and per application.

| Level | Meaning |
| --- | --- |
| A0 | People only |
| A1 | Approval at each step; the level at the start |
| A2 | Only the pull request is reviewed before the wagon |
| A3 | The agent runs up to integration. A person still merges and decides UAT, G4 and the release |

- **Raise:** four weeks at 90% agreement. The domain delegate proposes, the domain architect approves.
- **Lower:** one level down after a rollback or a week below 90% (proposal).
- **Stop:** the delegate stops the agents of a domain, the software factory architect stops everything, and any user stops the agent on their own ticket.

&#91;image: Autonomy settings, agent gateway, audit log and the roles that control them\]

*View 13. Control of autonomy, stop and evidence.*

Only Credit Analysis & Decision can earn a raise before the end of March. Its four weeks end on 26 March if it is end to end on 26 February.

After each release, the knowledge base and the baseline of the ADD are updated: the plateau becomes the new baseline. Any difference between the code and the model becomes a change request and gets one of the four classes.

## Programs and projects

A program team turns a business intention into agreed epics inside the platform, before any handoff to the domain teams. The framing is piloted on one real program in March 2027. The rest comes in Q2.

### From a business intention to agreed epics

This work is ADM phase A. The intention can be a slide deck, workshop notes, a Word note, an email or a regulatory text. An agent drafts each step and cites its sources.

&#91;image: Framing steps from the intention to the handoff, with their deciders and the framing agent\]

*View 14. From a business intention to agreed epics.*

| Step | Agent prepares | Who decides |
| --- | --- | --- |
| SP35 Capture intention | Goals, constraints and deadlines, each with its source | Program manager |
| SP36 Confirm the brief | One page: outcomes, measures, out of scope, open questions | Business sponsor and program manager (proposal) |
| SP37 Assess impacts on domains | Applications touched; what exists, to amend or new | Lead BA of each domain |
| SP38 Draft epics and MVPs | Epics by domain, size range, dependencies, MVPs | Program manager |
| SP39 Agree the epics | Remaining questions and changes | Program manager and lead BA of each domain, together |
| SP23 G1 | Statement of Architecture Work | The lead BA and the architect of each domain, together; Architecture Board only if the program is re-architecting (decided 19 December) |
| SP40 Hand off the epics | One Jira epic per agreed epic, each owned by one domain | Automatic after G1 |

One G1 covers the whole program (proposal). A program touches several domains, but its G1 stays with the lead BAs and architects of these domains: this is the one exception to the cross-domain rule. At the handoff, each epic carries its outcome, one owning domain, its scope, its sources, a size range, a target MVP, its dependencies and its change class (proposal).

### Screens, agents and data

People set the target dates. The forecast is calculated from the remaining tickets, the wagon dates and the pace of each domain, and follows a change within one minute. It is shown as a range and needs about eight weeks of history per domain. Before that, only the wagon dates are shown (proposal).

&#91;image: Framing workspace, programs and KPI screens with the components behind them\]

*View 15. Programs and projects: screens, agents and data.*

### KPIs

| KPI | Definition (proposal) | Source | From |
| --- | --- | --- | --- |
| Framing time | Days from the captured intention to the epics agreed by all domains | Cockpit | Pilot, March |
| Scope stability | Epics unchanged since the handoff, over epics handed off | Cockpit, Jira | Pilot, March |
| Date confidence | MVPs whose forecast meets the target, over all MVPs | Jira, wagons | Q2 |
| Budget against progress | Share of budget spent, next to the share of epics delivered | Excel, checked each month | Q2 |

### Features

| Feature | What it gives | Services | Requirements | Delivered |
| --- | --- | --- | --- | --- |
| SF22 Frame a business intention | A sourced brief and the impacts by domain | AS01, AS10 | MR01 to MR04 | March, pilot |
| SF23 Agree and hand off the epics | Epics accepted by the program manager and the lead BAs | AS11, AS18 | MR05 to MR08 | March, pilot |
| SF24 Live timeline and forecast | Target and forecast for each MVP and domain | AS17, AS18 | MR09, MR10 | Q2 |
| SF25 What-if simulation | The effect of a delay or a scope change | AS17, AS18 | MR11 | Q2 |
| SF26 Risk and dependency alerts | Alerts found in the real work | AS01, AS18 | MR12 | Q2 |
| SF27 Program KPIs and budget | The four KPIs above | AS17 | MR13 | Q2 |
| SF28 Steering committee pack | A pack drafted from live data, approved by the program manager | AS12, AS17 | MR14 | Q2 |
| SF29 Business value follow-up | Promised against real benefits | AS17 | MR15 | Q2 |
| SF30 Capacity by domain | Lead BAs and experts needed by several programs at once | AS17, AS18 | MR16 | Q2 |
| SF31 Regulatory trace | Each article linked to its epic, tests and evidence | AS10, AS19 | MR17 | Q2 |
| SF32 Scope change control | Cost and delay of a change, shown before anyone accepts it | AS01, AS18 | MR18 | Q2, first |

The impact step needs a finished knowledge base, and only Credit Analysis & Decision has one. The pilot program should therefore sit mostly in that domain; other domains assess their impacts by hand.

## Business users: try and ask

Business users take part at two moments: they try a change before it is built, and they ask for small changes themselves. The agent prepares, a person decides, and G4 applies to both.

&#91;image: Steps of a trial and of a small change, with their roles and screens\]

*View 16. Business users: try a change, ask for a small one.*

### Try before build (SF40)

The prototype agent turns the proposed design into a clickable version with sample data. A business user tries it and leaves remarks. The lead BA accepts or sets aside each remark, then approves the design. The trial is optional and serves changes that people can see on a screen (proposal).

In TOGAF terms, the trial is part of Requirements Management. It comes before the design is approved, and before G2 for an incremental or re-architecting change. The code of the clickable version never goes into the product.

### Business self-service (SF41)

A business user picks a type of change from an allowed list. A request within the limits goes straight to a BA with its need, design and test prepared. After one approval it follows the normal path: build, pull request review, wagon and G4. Any other request becomes a normal ticket, and the user sees why.

| Type of small change (proposal) | Limit |
| --- | --- |
| Label or help text | Text only, with a maximum length |
| Column or filter in a report | Only data already shown to the same people |
| Setting | Within the limits agreed for that setting |
| Never allowed | A calculation, an access right, an interface, or data that people do not see today |

The lead BA and the domain architect own this list for their domain. Either can turn a type off; only the architect allows it again (proposal).

### Plan and building blocks

| Feature | Epic | Services | Requirements | Delivered (proposal) |
| --- | --- | --- | --- | --- |
| SF40 Try before build | Ticket to pull request | AS01, AS03 | DR16 to DR18 | Q2, tested on one epic |
| SF41 Business self-service | Intake | AS01, AS18 | IR15 to IR18 | Later, once controls and autonomy are proven |

Four parts are new: the prototype agent (CD10), the list of allowed changes (CN05) and two cockpit screens, Try it (CI09) and Ask for a change (CI10). No Q1 feature moves.

## Risks and open decisions

The plan is tight: 27 features and nine domains in about 11 working weeks.

### Main risks

| Risk | Response (proposal) |
| --- | --- |
| Almost half of the features (13 of 27) land in February | With 20 people, protect SF16, SF13, SF02 and SF05 to SF11, and let the rest slip |
| Six of the nine epics deliver in January and need their G2 first | Hold these G2 reviews together, just after G1 on 8 January |
| Eight knowledge bases have not started | One application per domain; checkpoint on 12 February |
| Two transversal experts support four domains each | Agree their time now and name a backup |
| Sweep gains three new steps before 26 February | Until then, people run Claude with the same templates; the gates do not change |
| More pull requests than developers can review | Limit the open pull requests per developer, by hand until SF37 in Q2 |
| The domain architect approves both the design and G4 | The ARB reviews a sample of wagons each month |
| The safety checks and the framing pilot add three features to Q1 | Keep the roadmap and add capacity (decided); name this capacity before G1 |

### Decisions to take

| Decision | Who should decide (proposal) | Blocks |
| --- | --- | --- |
| Application platform and environments | Software factory architect | Every feature |
| Claude called by a service, or self-hosted models only | Security, with the factory architect | Agents |
| Number of model calls the GPU servers can serve at once | Software factory architect | Each wave |
| Who builds the three new Sweep agents, and by when | Software factory architect | SF05, SF06, SF07 |
| Model of the independent review agent | Software factory architect | SF09 |
| Tools for the vulnerability scan and the performance tests | Software factory architect | SF33 |
| Rights of Sweep on the repositories of the nine domains | Domain architects | SF08 |
| Storage and format of the existing Credit Analysis & Decision knowledge base, checked against the six checks | Knowledge owner | SF01 |
| Access of the extraction agent to Confluence and the procedures | Knowledge owner | SF01 |
| Backup of a transversal expert | Knowledge owner | Shared knowledge |
| Merge of this model with the blueprint model | Both | SF02 |
| How hours per item are measured | Head of IT | Cost per item, SF34 |
| Obligations of the EU AI Act for the agent register | Compliance | SF16 |
| Pilot program and its program manager | Head of IT | SF22, SF23 |
| One G1 for a whole program | Lead BAs and architects of the domains | SF23 |
| Who settles a disagreement on an epic between the program manager and a lead BA | Head of IT | SF23 |
| Additional capacity for the safety checks: who, and from when | Head of IT | SF33 |
| Epic on which to test try before build | Lead BA | SF40 |
| Small changes a business user can ask for, and their limits | Lead BA and domain architect of each domain | SF41 |

Three decisions were added on 19 December:

| Decision | Who should decide (proposal) | Blocks |
| --- | --- | --- |
| How class, route and path relate, and what a "route" is | Software factory architect | SF05, WP-IN2 |
| Whether the Definition of Ready applies on the lean path: the deliverable chain shows it on every path, the workflows remove it | Software factory architect | SF07, SF08 |
| Whether change request KCR-01 (lean path) is approved, and the list of no-go zones per domain | Lead BA and domain architect of each domain | SF05, SF08 |

A structuring choice in this list becomes an Architecture Decision Record, and needs a vote if it touches two or more impact categories.

## Annex: features and building blocks

Each feature is one work package and delivers one or more blueprint services. The 11 features of programs and projects are listed in their own section, SF33 to SF39 in Phase E, and SF40 and SF41 under Business users.

WP-IN0 and SF19 are planned for Q1 and have no requirement yet. Both need them before the G2 of their epic.

| Feature | Epic | Services | Requirements | Delivered |
| --- | --- | --- | --- | --- |
| SF01 Retro-document a domain | Knowledge base | AS08 | KR01 to KR03 | January |
| SF02 Review and publish knowledge | Knowledge base | AS09 | KR04 to KR07 | January |
| SF03 Find context with sources | Knowledge base | AS10 | KR08, KR09 | February |
| SF04 Detect drift from the code | Knowledge base | AS09 | KR10 to KR12 | March |
| WP-IN0 Baseline and test set | Intake | AS17 | None yet | January |
| WP-IN1 Capture and trace | Intake | AS11, AS19 | IR01, IR07, IR12 | January |
| WP-IN2 Triage and review | Intake | AS01, AS18 | IR02, IR03, IR06, IR08 to IR11 | February |
| WP-IN3 Duplicates | Intake | AS01 | IR04 | March |
| WP-IN4 Context | Intake | AS10 | IR05 | March |
| SF05 Refine a ticket | Ticket to pull request | AS01 | DR01, DR02 | January |
| SF06 Assess the gaps | Ticket to pull request | AS02 | DR03 | January |
| SF07 Draft the detailed design | Ticket to pull request | AS03 | DR04, DR05 | February |
| SF08 Write code and unit tests | Ticket to pull request | AS04, AS05 | DR06 to DR09 | February |
| SF09 Review the pull request | Ticket to pull request | AS05 | DR10 to DR13 | February |
| SF10 Build and check a wagon | Wagons and release | AS05, AS06 | WR01 to WR04 | January |
| SF11 Approve compliance and release | Wagons and release | AS06, AS19 | WR05 to WR08 | February |
| SF12 Fast-track an incident fix | Wagons and release | AS06, AS19 | WR09 to WR12 | February |
| SF13 My actions and item page | Cockpit | AS18 | QR01 to QR05 | January |
| SF14 Wagon, project and domain views | Cockpit | AS18 | QR06 to QR08 | February |
| SF21 Assistant in the cockpit | Cockpit | AS10, AS12 | QR10 to QR12 | February |
| SF15 Set autonomy by type of work | Autonomy and agent control | AS12, AS16 | AR01 to AR04 | February |
| SF16 Agent identity, audit, stop | Autonomy and agent control | AS16, AS19 | AR05 to AR10 | January |
| SF17 KPIs against the baseline | Evidence and KPIs | AS17 | QR09, AR11, AR12 | February |
| SF18 Maturity score per repository | Evidence and KPIs | AS13 | None yet | Later |
| SF19 Onboard a domain | Onboarding and operations | AS14, AS15 | None yet | February |
| SF20 Production signals to Intake | Onboarding and operations | AS07, AS11 | IR13, IR14 | Q2 |

The second tab lists every requirement with the component that meets it. The model file contains all elements, relations and the 16 views of this document, in the ArchiMate Open Exchange format. Its import in Archi still has to be tested.
