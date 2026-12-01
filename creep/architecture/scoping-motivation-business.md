# TOGAF Architecture Scoping – Motivation & Business – IT Recruitment Platform

As of 2026-12-01 · Living document (with diagrams): https://claude.ai/artifact/UkdcBDuSCtkoZvNuzBrPzJ

## 1. Context and scope

This document covers ADM Phase A (Architecture Vision) and Phase B (Business Architecture) for a web platform that tracks continuous recruitment of IT talent. It sets the "why" (motivation) and the business "what" before any application or technology choice.

The ambition is held at entity level and sponsored by the Entity Head; it is not an enterprise programme. The Recruitment Cell leads the work and supervises candidate qualifications, supported by the Platform/Engineering Cell, which also builds the platform. The platform is delivered as a module of AIToolbox: it lives in the toolbox shell (header, navigation) and uses its design system; it is not a standalone application.

| Element | Content |
| --- | --- |
| Subject | Recruitment tracking and talent engagement platform for IT profiles (developers, DevOps, data, security, architects, project leads) |
| In scope | Need definition, sourcing, talent pool, competency qualification, interviews, offer, onboarding handover, monitoring |
| Out of scope | Payroll, HR administration, career management after onboarding, Information Systems and Technology Architectures (Phases C and D) |
| TOGAF deliverables targeted | Stakeholder Map, Driver/Goal/Objective catalog, Principles catalog, Value Stream catalog and stages, Business Capability Map, Value Stream/Capability matrix, Organization/Actor catalog, Business Service catalog, Process flows |

**Assumptions to validate**

- The entity recruits IT profiles continuously for its own teams; enterprise functions (HR, DPO, IT department) are not actors of the platform. Candidates have no access to it either: every application and every exchange goes through the Recruitment Cell, via a recruitment mailbox that the platform scans.
- Engineering and members of the team's portfolios work together on CV screening, interviews and competency qualification. Engineering additionally standardizes the criteria and creates the technical test taken between screening and interview. Portfolio members contribute as a rotating role or an allocation across the week; no time figures are set to date. Automated screening is planned for a later stage.
- Profiles cover employees and freelancers from the first release.
- The target market is France and the European Union, so GDPR applies.
- KPIs and their targets are not defined yet; the expected families are volumes, time spent in each pipeline stage and conversion rates.

## 2. Stakeholder map

Seven stakeholders hold distinct concerns; the Entity Head and the two cells are the key players.

| Stakeholder | Key concerns | Power | Interest | Approach |
| --- | --- | --- | --- | --- |
| Entity Head (sponsor) | Ability of the entity to staff its teams, lead times, attractiveness of the entity to talent | High | High | Key player: engage closely |
| Recruitment Cell (lead) | Lead times, quality of qualifications, usable talent pool, control over every response sent to candidates | High | High | Key player: co-design |
| Platform/Engineering Cell (support) | Standardized criteria, relevant technical tests, controlled assessment workload, technical level of hires, a platform it can build and maintain | Medium | High | Key player: co-design |
| Portfolio members (screening, interviews and competencies, jointly with Engineering) | Contribution compatible with portfolio activity, standardized criteria, predictable rota | Medium | Medium | Co-design the rota and the screening grids |
| Requesting managers and teams of the entity | Fitting profiles quickly, visibility on progress | Medium | High | Keep informed |
| Candidates and IT talent | Responsiveness, transparency, respect for personal data | Low | High | Inform and listen |
| Partners (job boards, agencies, schools, HackerRank test platform) | Smooth flow of openings and applications | Low | Medium | Inform |

## 3. Motivation – Drivers and assessments

The shortage of IT skills is the dominant driver: it forces a move from reactive, position-by-position hiring to a continuous relationship with a talent pool.

| # | Driver | Type | Assessment |
| --- | --- | --- | --- |
| D1 | Shortage and volatility of IT talent | External | Good profiles receive several offers; a slow process loses them |
| D2 | Need for responsiveness in the entity's teams | Internal | Each position left open delays a project or an assignment |
| D3 | Candidate experience and attractiveness of the entity | External | Missing feedback and late follow-ups damage reputation |
| D4 | Productivity of recruiters | Internal | Tracking is scattered across spreadsheets, e-mail and job boards; screening and interviews rely on the limited time of portfolio and engineering members, and criteria are not yet standardized |
| D5 | Regulatory compliance | External | GDPR (consent, retention period), non-discrimination in hiring |
| D6 | Data-driven monitoring | Internal | Few reliable indicators on lead times, sources and conversion rates |
| D7 | Fast-changing competencies | External | IT competency frameworks become outdated within months |

**SWOT summary**

| Strengths | Weaknesses |
| --- | --- |
| Knowledge of the IT market, in-house technical evaluators, existing candidate network | Scattered candidate data, non-standard process, talent pool rarely reactivated, screening and interview capacity dependent on portfolio members' availability |
| **Opportunities** | **Threats** |
| Talent pool as a lasting asset, automated follow-up, referrals | Competition from existing platforms, tighter regulation, fatigue of over-solicited candidates |

## 4. Motivation – Goals, objectives and measures

Four goals answer the drivers; each breaks down into measurable objectives. KPIs and targets are not defined yet; the measures below are the expected families.

| Goal | Drivers | Objective | Expected measure | Target |
| --- | --- | --- | --- | --- |
| G1. Hire faster | D1, D2 | Shorten the time from need opening to offer acceptance | Time spent in each pipeline stage, end-to-end time-to-hire | To be defined |
| G1. Hire faster | D1, D2 | Fill part of the needs from the talent pool, without new sourcing | Volume and share of hires from the talent pool | To be defined |
| G2. Hire better | D2, D7 | Make the profile-to-need match more reliable | Conversion rate per stage (screening, technical test, interview, offer) | To be defined |
| G2. Hire better | D7 | Keep the criteria and the technical test current | Review frequency | To be defined |
| G3. Engage talent over time | D1, D3 | Answer every candidate within a guaranteed time | Time to first response, time between stages | To be defined |
| G3. Engage talent over time | D3 | Measure satisfaction of candidates, hired or not | Candidate satisfaction score | To be defined |
| G4. Industrialize and monitor | D4, D6 | Remove tracking outside the platform | Volumes per pipeline stage tracked in the platform | To be defined |
| G4. Industrialize and monitor | D5 | Guarantee compliance of candidate data | Share of profiles with valid consent | To be defined |

**Expected outcomes**: fewer open positions, a reusable qualified talent pool, a stronger image of the entity among IT talent, and hiring decisions backed by shared indicators.

## 5. Motivation – Principles, requirements and constraints

Six business principles frame the architecture choices to come.

| # | Principle | Rationale | Implication |
| --- | --- | --- | --- |
| P1 | Talent first | The relationship outlasts a single position | The talent profile is the central object, not the application |
| P2 | Continuous recruitment | The talent pool is an asset | Every qualified candidate not hired stays tracked and can be reactivated; a candidate can be in the pipeline without being linked to a need |
| P3 | Single source of truth | No more duplicates and spreadsheets | Every interaction is recorded in the platform |
| P4 | Transparency towards the candidate | Attractiveness of the entity | Each stage produces dated feedback |
| P5 | Compliance by design | GDPR, non-discrimination | Consent, retention period and right to erasure are built in |
| P6 | Human decision, informed by data | Fairness and accountability | Outcome responses are never sent automatically: the platform proposes them (screening outcome, test result), and the Recruitment Cell reviews and acts on them. Only the scanning of the recruitment mailbox, the triggering of tests after screening and the retrieval of scores are automated; assessment criteria are explicit |

**High-level business requirements**

- Scan the recruitment mailbox and record every application it receives, and track every need and every application end to end, with status and owner; at screening, detect duplicates and link related records.
- Build a talent pool, segment it by competency, and reactivate it.
- Qualify competencies through CV screening, a technical test where the profile is subject to one, and an interview, against standardized criteria. Once the screening is validated, the platform triggers the matching test on HackerRank, which sends the invitation, and retrieves the score automatically; the Recruitment Cell can decide a direct move from screening to interview.
- Schedule interviews and collect evaluator opinions.
- Inform the candidate at each stage through responses proposed by the platform, then reviewed and sent by the Recruitment Cell from the recruitment mailbox; maintain the relationship between two opportunities.
- Provide dashboards: volumes, time in each pipeline stage, conversion rates, source effectiveness.

**Constraints**

- Regulatory: GDPR, labour law and non-discrimination rules, GDPR rules on automated decisions and the EU AI Act regime for recruitment systems, to be assessed: the platform proposes screening outcomes and the technical test is already scored automatically, although every response is reviewed and sent by the Recruitment Cell.
- Organizational: portfolio and engineering members (screening, technical test, interviews) contribute alongside their main activity; the rotating or weekly allocation model is not yet quantified.
- Budget and schedule: at entity scale, to be set by the Entity Head; the handover to HR after offer acceptance happens outside the platform.

## 6. Business – Organization units, actors and roles

The entity is organized around two cells under its head: the Recruitment Cell leads, the Platform/Engineering Cell supports qualifications. Engineering and members of the team's portfolios work together on screening, interviews and competencies; Engineering also standardizes the criteria and creates the technical test taken between screening and interview.

| Organization unit | Actor | Role | Main responsibility |
| --- | --- | --- | --- |
| Entity | Entity Head | Sponsor | Holds the ambition, arbitrates priorities and means |
| Recruitment Cell | Cell lead | Recruitment Lead | Prioritizes needs, supervises qualifications, decides direct moves from screening to interview, follows indicators, oversees consent rules |
| Recruitment Cell | Cell member | Recruiter | Follows the applications the platform records from the recruitment mailbox, sources, runs the process, reviews and sends the responses proposed by the platform, coordinates the offer |
| Recruitment Cell | Cell member | Talent Pool Animator | Identifies, approaches and reactivates talent |
| Platform/Engineering Cell and team portfolios (jointly) | Engineer, portfolio member | CV Screener | Screens CVs against the standardized criteria, enters the candidate's information, checks for duplicates and links related records, and records the feedback used to pre-generate the response |
| Platform/Engineering Cell and team portfolios (jointly) | Engineer, portfolio member | Interviewer | Holds interviews, assesses competencies, gives a reasoned opinion |
| Platform/Engineering Cell | Engineer | Criteria and Test Owner | Standardizes the qualification criteria, defines which profiles are subject to a test, creates and maintains the tests, and sets their pass thresholds in discussion with the portfolios and the Recruitment Cell |
| Platform/Engineering Cell | Engineer | Platform Builder | Designs, builds and runs the platform |
| Teams of the entity | Manager / lead | Requester | States the need, takes part in the final decision |
| External | IT talent (employee or freelancer) | Candidate / Talent Pool Member | Applies and exchanges through the recruitment mailbox, takes the technical test; has no access to the platform |
| External | Employee, partner | Referrer | Recommends profiles |
| External | HackerRank | Technical Test Platform | Hosts the technical test, sends the invitation and scores it automatically |

## 7. Business – Value streams

Two value streams carry the business: Acquire IT Talent delivers an onboarded talent to a requesting manager, and Engage Talent Pool delivers a lasting relationship to the IT talent.

| Value stream | Triggering stakeholder | Value delivered |
| --- | --- | --- |
| Acquire IT Talent | Requesting manager | A qualified IT talent onboarded in the team |
| Engage Talent Pool | IT talent | A lasting relationship and relevant opportunities |

Each stage delivers one value item, involves named stakeholders and is enabled by capabilities. Qualify Competencies runs in up to three steps: CV screening, a technical test when the profile is subject to one, then interview. Match Opportunity feeds Source Candidates, so a need is served from the pool first.

| Value stream | Stage | Value item | Participating stakeholders | Enabling capabilities |
| --- | --- | --- | --- | --- |
| Acquire IT Talent | Define Need | Qualified staffing need | Requester, Recruiter | Demand Management |
| Acquire IT Talent | Source Candidates | Shortlist of matching profiles | Recruiter, Talent Pool Animator, Referrer, Partners | Talent Sourcing, Talent Pool Management, Referral Management, Partner Management |
| Acquire IT Talent | Qualify Competencies | Validated competency assessment | CV Screener and Interviewer (engineers and portfolio members), Criteria and Test Owner, Recruitment Lead (supervision), Candidate, HackerRank (test hosting and automated scoring) | Competency Qualification, Interview Management, Competency Framework |
| Acquire IT Talent | Select Candidate | Hiring decision, with feedback to the candidate | Requester, Recruiter, Candidate | Application Management |
| Acquire IT Talent | Extend Offer | Accepted offer | Recruiter, Candidate | Offer Management |
| Acquire IT Talent | Onboard Talent | Talent ready to start, handed over outside the platform | Recruiter, Requester | Offer Management |
| Engage Talent Pool | Welcome Talent | Profile and consent recorded | Talent Pool Animator, IT talent | Talent Pool Management, Consent Management |
| Engage Talent Pool | Maintain Profile | Current competency profile | IT talent, Talent Pool Animator | Talent Pool Management, Competency Framework |
| Engage Talent Pool | Nurture Relationship | Useful content and feedback | Talent Pool Animator, IT talent | Talent Engagement, Entity Attractiveness |
| Engage Talent Pool | Match Opportunity | Fitting opportunity offered | Recruiter, IT talent | Talent Pool Management, Demand Management |

## 8. Business – Capability map

Fifteen business capabilities enable the two value streams, in three tiers: strategic, core and supporting.

| Tier | Capabilities |
| --- | --- |
| Strategic | Recruitment Strategy, Performance Analytics, Entity Attractiveness |
| Core | Demand Management, Talent Sourcing, **Talent Pool Management**, Application Management, Interview Management, Competency Qualification, Offer Management, Referral Management, **Talent Engagement** |
| Supporting | Competency Framework, Consent Management, Partner Management |

Talent Pool Management and Talent Engagement are the two differentiating capabilities: they turn position-by-position hiring into continuous recruitment and carry goals G1 and G3. Recruitment Strategy and Performance Analytics enable every stage through steering rather than a single stage.

## 9. Business – Business services and processes

Seven business services are delivered to requesters, candidates and the entity's leadership.

| Business service | Consumer | Realizing capability | Goals served |
| --- | --- | --- | --- |
| Recruitment need intake | Requester | Demand Management | G1 |
| Profile search and presentation | Requester | Talent Sourcing, Talent Pool Management | G1, G2 |
| Candidate competency qualification | Requester, Recruiter | Competency Qualification | G2 |
| Real-time application tracking | Candidate, Requester | Application Management | G3, G4 |
| Talent relationship management | IT talent | Talent Engagement | G3 |
| Hiring offer and onboarding handover | Candidate | Offer Management | G1, G3 |
| Recruitment dashboards | Entity Head, Recruitment Cell | Performance Analytics | G4 |

**Target process "Need to Onboarding"** (realizes the Acquire IT Talent value stream)

1. The Requester states the need; the Recruiter qualifies it (competencies, seniority, timing, budget).
2. The Recruiter searches the talent pool first, then launches external sourcing if needed. Applications arrive in the recruitment mailbox; the platform scans it and records every application. An application is not necessarily linked to a need: a candidate can be qualified ahead of any need and linked to one later.
3. Engineers and portfolio members screen the CVs together against the standardized criteria. Screening is where the candidate's information is entered in the platform, duplicates are checked and related records are linked (for example the same candidate applying through several companies). They record their feedback; the platform uses this feedback to pre-generate the response to each candidate, which the Recruitment Cell reviews and sends.
4. Once the screening is validated, the path depends on the profile. If the profile is subject to a technical test, the platform automatically triggers the matching test, created by Engineering on HackerRank; HackerRank sends the invitation and scores the test automatically; the platform retrieves the score, compares it with the pass threshold (a percentage set on the test by Engineering, in discussion with the portfolios and the Recruitment Cell) and proposes the matching pass or fail response, which the Recruitment Cell reviews and sends. Otherwise the candidate goes straight to interview. The Recruitment Cell can also decide to move a candidate from screening to interview directly, without the test.
5. Engineers and portfolio members hold the interview and conclude the competency qualification, under the supervision of the Recruitment Cell; the Requester then decides with the Recruiter.
6. The Recruiter issues the offer; on acceptance, the handover to onboarding starts.
7. Every qualified candidate not hired joins the talent pool, with consent.

**Continuous process "Talent Pool Engagement"** (realizes the Engage Talent Pool value stream)

1. Record the talent's profile and consent, both received through the recruitment mailbox.
2. Segment the pool by competency, seniority and availability.
3. Maintain the relationship: content, events, new opportunities.
4. Refresh profiles (competencies, availability) at regular intervals, from exchanges with the talent.
5. Propose a matching opportunity when a new need arises.
6. Purge the profile or renew consent when the retention period ends.

## 10. Business – Information concepts

Talent is the central concept: it exists independently of any application (principle P1).

| Information concept | Definition | Main relationships |
| --- | --- | --- |
| Talent | IT person known to the entity, applying or not; one record per person, with duplicates resolved at screening | Holds Competencies, belongs to the Talent Pool, gives Consents |
| Competency | Skill from the IT framework, with a level | Required by a Need, held by a Talent |
| Recruitment Need | Request for a profile, qualified and prioritized | Raised by a Requester; Applications can be linked to it |
| Application | A Talent's progress through the pipeline, with a status; linked to a Need when there is one, which is not required | Carries Qualifications, Interviews, an Offer |
| Qualification | Reasoned competency assessment of an Application against standardized criteria, built from the screening feedback, the test score against its pass threshold, and the interview | Given jointly by engineers and portfolio members |
| Interview | Scheduled exchange between a Talent and one or more participants | Attached to an Application |
| Offer | Hiring or assignment proposal | Results from an Application, accepted or declined |
| Talent Pool | Segmented set of Talents followed over time | Groups Talents |
| Interaction | Any dated contact with a Talent, through the recruitment mailbox | Attached to the Talent, optionally to an Application |
| Consent | Talent's agreement on the use of personal data, with an expiry date | Conditions the retention of the Talent |
| Source | Channel of origin (job board, referral, event, direct approach) and, where relevant, the company that submitted the candidate | Qualifies an Application or a Talent |

## 11. Traceability, risks and next steps

Every goal is carried by at least one value stream and one capability: no business element stands without justification.

| Goal | Value stream | Capabilities | Principles |
| --- | --- | --- | --- |
| G1. Hire faster | Acquire IT Talent | Demand Management, Talent Sourcing, Talent Pool Management, Offer Management | P2, P3 |
| G2. Hire better | Acquire IT Talent | Competency Qualification, Competency Framework | P6 |
| G3. Engage talent over time | Engage Talent Pool | Talent Engagement, Application Management | P1, P2, P4 |
| G4. Industrialize and monitor | Both | Performance Analytics, Consent Management | P3, P5 |

**Business risks**

| Risk | Effect | Mitigation |
| --- | --- | --- |
| Low adoption by recruiters | Double entry, incomplete data | Co-design, migration of existing data, active sponsor |
| Portfolio members unavailable for screening or interviews | Longer lead times, late feedback | Rotating role or weekly allocation, simple tool, automated reminders |
| Engineers unavailable for screening, tests or interviews | Longer lead times | Short grids, reserved slots, pool of evaluators |
| Engineering capacity split between building the platform and qualifying candidates | Delayed releases or delayed qualifications | Explicit capacity split, arbitrated by the Entity Head |
| Proposed responses sent without real review, or review becoming a bottleneck | Unfair rejections and legal exposure, or late feedback | Explicit criteria, mandatory review and send by the Recruitment Cell, review queue with reminders, compliance assessment before launch |
| Dependency on the external test platform (HackerRank) | Test unavailable, scores not retrievable | Monitored integration, manual fallback for sending tests and entering scores |
| Poor-quality talent pool | Unreliable searches | Duplicate check and record linking at screening, periodic profile refresh |
| GDPR non-compliance | Sanction, reputational damage | Consent rules held by the Recruitment Cell, automatic purge |
| Over-solicitation of talent | Unsubscriptions | Capped contact frequency, preferences managed by the talent |

**Open questions**

- [ ] Which KPIs and baselines, within the expected families (volumes, time in each pipeline stage, conversion rates)?
- [ ] Which model for portfolio members' contribution (rotating role or allocation across the week), and with what time budget? No figures to date.
- [ ] Is the pass threshold adjusted with seniority? Possible, not clarified yet.
- [ ] By which stage must an application be linked to a need, if at all?

**Topics for a later scoping**

- Automated screening: the platform screens applications itself, beyond today's joint screening by Engineering and the portfolios.
- Interviewer mode: a mode that helps the interviewer record feedback live during the interview and suggests questions to ask.

**Next steps**

1. Validate this scoping with the Entity Head and the two cells (end of Phase A).
2. Detail processes and the baseline/target gaps (Phase B).
3. Start the Data and Application Architectures (Phase C), then the Technology Architecture (Phase D).
