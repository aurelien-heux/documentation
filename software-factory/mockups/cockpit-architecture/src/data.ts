// Made-up data. The structure comes from "Software factory: TOGAF architecture document" (draft, 16 December 2026):
// the eight steps SP01 to SP08 and who decides each, gates G1 to G4, the four change classes, wagons, the knowledge
// base and its six readiness checks, plateaus, the four KPIs, autonomy levels A0 to A3, programs and projects, and
// business users (try and ask). Tickets, numbers, people and results are invented.

export type RoleId = "ba" | "leadba" | "dev" | "techlead" | "architect" | "delegate" | "expert" | "pm" | "sponsor" | "arb" | "headit" | "sfa" | "business"
export type TabId = "actions" | "items" | "programs" | "wagons" | "knowledge" | "changes" | "kpis" | "autonomy" | "business"
export const ROLES: Record<RoleId, { name: string; job: string; home: TabId }> = {
  ba: { name: "Business analyst", job: "Confirms the triage", home: "actions" },
  leadba: { name: "Lead BA", job: "Approves need, design and knowledge", home: "actions" },
  dev: { name: "Developer", job: "Reviews pull requests, takes over a build", home: "actions" },
  techlead: { name: "Tech Lead", job: "Reviews structural pull requests", home: "actions" },
  architect: { name: "Domain architect", job: "Decides G4 and structural designs", home: "actions" },
  delegate: { name: "Domain delegate", job: "Releases wagons, proposes autonomy", home: "actions" },
  expert: { name: "Transversal expert", job: "Validates shared knowledge", home: "actions" },
  pm: { name: "Program manager", job: "Frames a program into agreed epics", home: "programs" },
  sponsor: { name: "Business sponsor", job: "Confirms the brief", home: "actions" },
  arb: { name: "Architecture Board", job: "Decides G1, G2, G3 and structural G4", home: "actions" },
  headit: { name: "Head of IT", job: "Reads the KPIs against the baseline", home: "kpis" },
  sfa: { name: "Software factory architect", job: "Controls agents, audit and autonomy", home: "autonomy" },
  business: { name: "Business user", job: "Tries a change, asks for a small one", home: "business" },
}
export const ROLE_GROUPS: [string, RoleId[]][] = [
  ["Domain", ["ba", "leadba", "delegate", "architect", "expert"]],
  ["Build", ["dev", "techlead"]],
  ["Programs", ["pm", "sponsor"]],
  ["Governance", ["arb", "headit", "sfa"]],
  ["Business", ["business"]],
]
export const TABS: [TabId, string, string, string?][] = [
  ["actions", "My actions", "What waits for me?"],
  ["items", "Items", "What was asked, what was done, what is next?"],
  ["programs", "Programs", "Will the program deliver on time?"],
  ["wagons", "Wagons", "What leaves, when, and is it compliant?"],
  ["knowledge", "Knowledge", "Is the knowledge accepted, sourced and up to date?"],
  ["changes", "Changes and plateaus", "Which class, gate and plateau?", "Proposal"],
  ["kpis", "KPIs", "Are we better than the baseline?"],
  ["autonomy", "Autonomy", "How much can agents do alone, and who can stop them?"],
  ["business", "Try and ask", "Does this change do what I need? Can I have this small change?"],
]

export const DOMAINS = ["Credit Analysis & Decision", "Origination & Structuration", "Portfolio", "Client Credit Risk Monitoring", "Contract & Implementation", "Asset Management", "Credit Protection", "Syndication", "Reporting & Data"] as const
export type Domain = (typeof DOMAINS)[number]
export const CAD: Domain = "Credit Analysis & Decision"

export const STEPS = [
  { id: "SP01", label: "Triage", name: "Confirm triage", prepares: "Type, priority, domain, duplicates" },
  { id: "SP02", label: "Need", name: "Approve need and priority", prepares: "Need, criteria, examples, change class" },
  { id: "SP03", label: "Design", name: "Approve gaps and design", prepares: "Gaps, components, interfaces, data, tests, risks" },
  { id: "SP04", label: "Build", name: "Build and test", prepares: "Code and tests" },
  { id: "SP05", label: "Review", name: "Review pull request", prepares: "Independent review remarks, from a different model" },
  { id: "SP06", label: "G4", name: "G4 Review compliance", prepares: "Comparison of code and design" },
  { id: "SP07", label: "Wagon", name: "Release wagon", prepares: "Change request with the G4 report" },
  { id: "SP08", label: "Knowledge", name: "Accept knowledge update", prepares: "Draft update from the merged code" },
] as const

export type ItemType = "Epic" | "Feature" | "Story" | "Technical task" | "Incident"
export type ChangeClass = "Simplification" | "Feature within target" | "Incremental" | "Re-architecting"
export const CLASS_GATES: Record<ChangeClass, string> = {
  Simplification: "Definition of Ready, G4",
  "Feature within target": "G3, G4",
  Incremental: "G2, G3, G4",
  "Re-architecting": "G1, vote, G2, G3, G4",
}
export interface Item {
  id: string; title: string; domain: Domain; app: string; type: ItemType; cls: ChangeClass
  /** Index of the step that is open, 0 to 7; 8 = in production and knowledge accepted. */
  at: number
  structural?: boolean; shared?: boolean; failed?: boolean; urgent?: boolean
  level: 0 | 1 | 2 | 3
  wagon?: string; plateau: string
  asked: string
  /** What the agent prepared for the open step, and the sources it cites. */
  prepared: string; sources: string[]
  question?: string; yes?: string; no?: string
}
/** Who decides a step of an item: the document's table, with its "if structural" and "if shared" cases. */
export function decider(i: Item, step = i.at): RoleId {
  switch (step) {
    case 0: return "ba"
    case 1: return "leadba"
    case 2: return i.structural ? "architect" : "leadba"
    case 3: return "dev"
    case 4: return i.structural ? "techlead" : "dev"
    case 5: return "architect"
    case 6: return "delegate"
    default: return i.shared ? "expert" : "leadba"
  }
}
/** An incident fix is built at once: no need and design steps. */
export const stepsOf = (i: Item) => STEPS.map((s, n) => ({ ...s, n })).filter((s) => !(i.type === "Incident" && (s.n === 1 || s.n === 2)))

export const ITEMS: Item[] = [
  { id: "CAD-1420", title: "Let analysts attach a peer comparison to the credit proposal", domain: CAD, app: "Credit File", type: "Story", cls: "Simplification", at: 0, level: 1, plateau: "PL-SF1",
    asked: "Jira ticket created this morning by a credit analyst.", prepared: "Proposed type: story. Priority: medium. Domain: Credit Analysis & Decision. Likely duplicate: CAD-1377 (peer data on the proposal, closed in October). Jira changes only after you confirm.",
    sources: ["Jira CAD-1420", "Jira CAD-1377"], question: "Confirm the triage?", yes: "Confirm the triage", no: "Correct it" },
  { id: "CAD-1398", title: "Add an ESG score to the credit proposal", domain: CAD, app: "Credit File", type: "Feature", cls: "Feature within target", at: 1, level: 1, plateau: "PL-SF1",
    asked: "Show the group ESG score next to the internal rating, with its date.", prepared: "Need rewritten in one paragraph, 4 acceptance criteria, 2 examples. Proposed class: feature within target (new work package, target unchanged), so the gates are G3 and G4.",
    sources: ["Jira CAD-1398", "Business rule BR-CAD-212 (accepted)", "Group data dictionary: ESG score"], question: "Approve the need and its priority?", yes: "Approve the need", no: "Send back to refinement" },
  { id: "CAD-1412", title: "Show the covenant waiver end date on the credit file", domain: CAD, app: "Credit File", type: "Story", cls: "Simplification", at: 2, level: 1, urgent: true, plateau: "PL-SF1",
    asked: "The end date of a waiver is stored but not shown on the credit file.", prepared: "No gap in the target. Design: 1 component (credit-file-ui), 1 interface unchanged, 1 data field already exposed, 3 tests, no risk found. API contract unchanged.",
    sources: ["Component CMP-CAD-07 credit-file-ui (accepted)", "Interface INT-CAD-11 waiver API (accepted)", "Jira CAD-1412"], question: "Approve the gaps and the design?", yes: "Approve the design", no: "Ask for changes" },
  { id: "CAD-1385", title: "Replace the synchronous rating call by an event", domain: CAD, app: "Rating Service", type: "Feature", cls: "Incremental", at: 2, structural: true, level: 1, plateau: "PL-SF2",
    asked: "The credit file waits for the rating service; a slow rating blocks the analyst.", prepared: "Gap: the target has no event between Rating Service and Credit File. Design: 2 components, 1 new interface (event rating-updated), 4 tests, risk: ordering of events. The change is structural, so the domain architect decides, and G2 is needed.",
    sources: ["Interface INT-CAD-03 rating call (accepted)", "Procedure PR-CAD-18, section 4", "Jira CAD-1385"], question: "Approve the gaps and the design?", yes: "Approve the design", no: "Ask for changes" },
  { id: "CAD-1366", title: "Round exposure amounts with the group rule", domain: CAD, app: "Exposure Calculator", type: "Story", cls: "Simplification", at: 3, failed: true, level: 1, plateau: "PL-SF1",
    asked: "Exposure totals differ by one cent from the group report.", prepared: "Three attempts failed in the sandbox: the unit test on negative exposures still fails. The agent stopped and hands the branch over, with its three attempts and their logs.",
    sources: ["Sandbox runs 1 to 3", "Business rule BR-CAD-077 (accepted)"], question: "Take over the build?", yes: "Take over the build", no: "Send back to design" },
  { id: "CAD-1371", title: "Export the credit decision as PDF with its conditions", domain: CAD, app: "Decision Workflow", type: "Story", cls: "Simplification", at: 4, level: 1, plateau: "PL-SF1",
    asked: "The PDF of a decision does not list its conditions.", prepared: "Pull request #2291: 5 files, 148 lines, unit tests pass. Independent review (different model): 2 remarks, none blocking. The author agent never reviews its own code.",
    sources: ["Bitbucket pull request #2291", "Review report RV-2291", "Approved design of CAD-1371"], question: "Review the pull request?", yes: "Approve and merge", no: "Request changes" },
  { id: "CAD-1350", title: "Add the watch-list flag to the decision summary", domain: CAD, app: "Decision Workflow", type: "Feature", cls: "Feature within target", at: 5, level: 1, wagon: "W-CAD-07", plateau: "PL-SF1",
    asked: "Deciders must see whether the client is on the watch list.", prepared: "Comparison of the merged code with the approved design: 6 of 7 points conform. 1 deviation: the flag is read from the monitoring API directly, not through the interface named in the design.",
    sources: ["G4 report G4-CAD-1350", "Approved design of CAD-1350", "Merged pull request #2274"], question: "G4: is the change compliant?", yes: "Compliant", no: "Not compliant: reopen" },
  { id: "CAD-1344", title: "Shorten the label of the collateral coverage ratio", domain: CAD, app: "Credit File", type: "Story", cls: "Simplification", at: 6, level: 2, wagon: "W-CAD-07", plateau: "PL-SF1",
    asked: "The label is cut on small screens.", prepared: "In wagon W-CAD-07. G4 passed. Change request drafted with the G4 report.", sources: ["Wagon report W-CAD-07", "G4 report G4-CAD-1344"] },
  { id: "CAD-1339", title: "Validate the sector limit before the decision", domain: CAD, app: "Decision Workflow", type: "Story", cls: "Simplification", at: 7, shared: true, level: 1, plateau: "PL-SF1",
    asked: "A decision could be taken above the sector limit.", prepared: "Draft update of 2 knowledge elements from the merged code: business rule BR-CAD-131 (changed) and interface INT-CAD-20 (new, shared with Portfolio). A shared element needs the final validation of a transversal expert.",
    sources: ["Merged pull request #2260", "Knowledge pull request KB-418"], question: "Accept the knowledge update?", yes: "Accept the update", no: "Reject and comment" },
  { id: "CAD-1425", title: "Decision screen fails for clients with two ratings", domain: CAD, app: "Decision Workflow", type: "Incident", cls: "Simplification", at: 5, urgent: true, level: 1, plateau: "PL-SF1",
    asked: "Critical incident since 08:10: analysts cannot open the decision screen for 41 clients.", prepared: "Fix built at once and reviewed. Fast-track G4: the fix conforms to the design, no deviation. To fix within 24 working hours; G4 is decided in working hours only.",
    sources: ["ServiceNow INC0102233", "Pull request #2295", "G4 report G4-CAD-1425"], question: "Fast-track G4: release the fix?", yes: "Compliant: release", no: "Not compliant" },
  { id: "ORI-220", title: "Add a second signatory to the term sheet", domain: "Origination & Structuration", app: "Term Sheet", type: "Story", cls: "Simplification", at: 0, level: 0, plateau: "PL-SF2",
    asked: "Jira ticket from the structuring desk.", prepared: "Proposed type: story. Priority: low. Domain: Origination & Structuration. No duplicate found. This domain is on the Intake only until its knowledge base passes the six checks.",
    sources: ["Jira ORI-220"], question: "Confirm the triage?", yes: "Confirm the triage", no: "Correct it" },
  { id: "CAD-1301", title: "Add the reviewer name to the decision audit trail", domain: CAD, app: "Decision Workflow", type: "Story", cls: "Simplification", at: 8, level: 2, wagon: "W-CAD-06", plateau: "PL-SF1",
    asked: "The audit trail did not name the reviewer.", prepared: "In production since wagon W-CAD-06. Knowledge update accepted.", sources: ["Wagon report W-CAD-06"] },
]

export interface Task { id: string; role: RoleId; domain: Domain; title: string; detail: string; yes: string; no: string; tab: TabId; urgent?: boolean }
export const TASKS: Task[] = [
  { id: "T-W-G4", role: "architect", domain: CAD, tab: "wagons", title: "G4 for wagon W-CAD-07", detail: "5 items. Checks in integration: non-regression tests pass, code quality passes, vulnerability scan passes, performance tests not checked (planned by 31 March). Business UAT accepted. 1 item has a deviation to decide (CAD-1350).", yes: "Wagon compliant", no: "Hold the wagon" },
  { id: "T-W-REL", role: "delegate", domain: CAD, tab: "wagons", title: "Release wagon W-CAD-06b to production?", detail: "2 items, G4 passed on both. Change request CHG0051872 drafted with the G4 report, to decide with change management. Release window: Thursday 19:00.", yes: "Release the wagon", no: "Postpone" },
  { id: "T-A-PROP", role: "delegate", domain: CAD, tab: "autonomy", title: "Propose A2 for stories on Credit File?", detail: "Four weeks at 93% agreement between the agent's output and what people accepted (threshold 90%). At A2 only the pull request is reviewed before the wagon. You propose, the domain architect approves.", yes: "Propose A2", no: "Stay at A1" },
  { id: "T-A-APP", role: "architect", domain: CAD, tab: "autonomy", title: "Approve A2 for technical tasks on Exposure Calculator?", detail: "Proposed by the domain delegate. Four weeks at 95% agreement, no rollback. A person still merges and decides UAT, G4 and the release.", yes: "Approve A2", no: "Refuse" },
  { id: "T-K-CONF", role: "leadba", domain: CAD, tab: "knowledge", title: "Code and procedure disagree on the approval threshold", detail: "The code escalates decisions above €5m. Procedure PR-CAD-18 (2024) says €3m. The agent reports the conflict and never picks one. Your answer becomes the accepted rule, with its source.", yes: "The code is right", no: "The procedure is right", urgent: true },
  { id: "T-K-EXP", role: "expert", domain: CAD, tab: "knowledge", title: "Final validation of 3 shared knowledge elements", detail: "Client identifier, sector code and country of risk are used by Credit Analysis & Decision and Portfolio. Both lead BAs accepted them.", yes: "Validate", no: "Reject and comment" },
  { id: "T-P-BRIEF", role: "sponsor", domain: CAD, tab: "programs", title: "Confirm the brief of the pilot program", detail: "One page: 3 outcomes, their measures, what is out of scope and 2 open questions. Decided with the program manager.", yes: "Confirm the brief", no: "Ask for changes" },
  { id: "T-P-IMP", role: "leadba", domain: CAD, tab: "programs", title: "Assess the impacts of the pilot program on your domain", detail: "The framing agent found 4 applications touched: 2 exist and stay, 1 to amend (Decision Workflow), 1 new (early-warning feed). Each line cites its knowledge element.", yes: "Confirm the impacts", no: "Correct them" },
  { id: "T-P-EPICS", role: "pm", domain: CAD, tab: "programs", title: "Agree the 6 draft epics with the lead BAs", detail: "6 epics over 3 domains, each with a size range, a target MVP, its dependencies and its change class. 1 question remains on EP-04. You decide together with the lead BA of each domain.", yes: "Agree the epics", no: "Reopen the draft" },
  { id: "T-P-G1", role: "architect", domain: CAD, tab: "programs", title: "G1: approve the Statement of Architecture Work of the pilot program", detail: "One G1 covers the whole program: the lead BA and the architect of each domain decide together; the Board only if the program re-architects. After G1, one Jira epic is created per agreed epic, automatically.", yes: "Approve G1", no: "Refuse G1" },
  { id: "T-ARB-G2", role: "architect", domain: CAD, tab: "changes", title: "G2: approve the target and gap analysis of CAD-1385", detail: "Incremental change: a synchronous call is replaced by an event. One domain and one category of the impact checklist, so the domain architect decides; the Board is not needed.", yes: "Approve G2", no: "Refuse G2" },
  { id: "T-B-REM", role: "leadba", domain: CAD, tab: "business", title: "3 remarks from the trial of CAD-1398", detail: "A business user tried the clickable version of the ESG score. Accept or set aside each remark on the Try and ask screen, then approve the design.", yes: "Open the remarks", no: "Later" },
]

export const WAGONS = [
  { id: "W-CAD-07", domain: CAD, date: "Thu 7 January 2027", at: 3, items: ["CAD-1350", "CAD-1344"], more: 3,
    checks: [["Non-regression tests", "Pass", "212 Playwright tests"], ["Code quality", "Pass", "SonarQube, in the pipeline"], ["Vulnerability scan", "Pass", "No critical finding"], ["Performance tests", "Not checked", "Planned by 31 March (SF33)"]] },
  { id: "W-CAD-06b", domain: CAD, date: "Thu 17 December 2026", at: 4, items: [], more: 2,
    checks: [["Non-regression tests", "Pass", "208 Playwright tests"], ["Code quality", "Pass", "SonarQube, in the pipeline"], ["Vulnerability scan", "Not checked", "Planned by 26 February (SF33)"], ["Performance tests", "Not checked", "Planned by 31 March (SF33)"]] },
  { id: "W-CAD-06", domain: CAD, date: "Thu 10 December 2026", at: 5, items: ["CAD-1301"], more: 6,
    checks: [["Non-regression tests", "Pass", "205 Playwright tests"], ["Code quality", "Pass", "SonarQube, in the pipeline"], ["Vulnerability scan", "Not checked", "Planned by 26 February (SF33)"], ["Performance tests", "Not checked", "Planned by 31 March (SF33)"]] },
] as const
export const WAGON_STEPS = ["Content", "Checks in integration", "Business UAT", "G4", "Release"]

export const CHECKS = ["Every repository is listed and linked to a component", "Every interface between applications is described", "The main business rules are written, each with its source", "The lead BA checked 50 elements at random and at least 90% are right", "No accepted element is without a source", "The lead BA, the delegate and a deputy for each are named"]
/** Per domain: which of the six checks pass, accepted elements, drafts waiting. */
export const KB: Record<Domain, { pass: boolean[]; accepted: number; drafts: number; app: string }> = {
  "Credit Analysis & Decision": { pass: [true, true, true, true, true, true], accepted: 1240, drafts: 7, app: "Credit File" },
  "Origination & Structuration": { pass: [true, true, false, false, true, true], accepted: 310, drafts: 44, app: "Term Sheet" },
  Portfolio: { pass: [true, true, true, false, true, false], accepted: 420, drafts: 31, app: "Portfolio View" },
  "Client Credit Risk Monitoring": { pass: [true, false, false, false, true, true], accepted: 180, drafts: 62, app: "Early Warning" },
  "Contract & Implementation": { pass: [true, true, false, false, false, true], accepted: 205, drafts: 38, app: "Contract Desk" },
  "Asset Management": { pass: [false, false, false, false, true, false], accepted: 60, drafts: 12, app: "Asset Register" },
  "Credit Protection": { pass: [true, true, true, false, true, true], accepted: 390, drafts: 20, app: "Collateral Hub" },
  Syndication: { pass: [true, false, false, false, true, true], accepted: 140, drafts: 27, app: "Syndication Book" },
  "Reporting & Data": { pass: [true, true, false, false, true, false], accepted: 260, drafts: 35, app: "Credit Reporting" },
}
export const SOURCES: [string, string, string][] = [
  ["Code", "What the system does today", "Does not say why"],
  ["Word and PDF procedures", "What the system should do", "May be outdated"],
  ["Group data dictionary", "Definitions of data", "Covers data only"],
  ["Confluence", "Context and explanations", "May be outdated"],
  ["Jira history", "Reasons for past decisions", "Never a rule on its own"],
]

export const PLATEAUS = [
  { id: "PL-SF1", what: "Credit Analysis & Decision, end to end", date: "26 February 2027" },
  { id: "PL-SF2", what: "All nine MCA domains, end to end", date: "31 March 2027" },
  { id: "PL-SF3", what: "Programs and projects in full, complementary features, then Loan IQ and self-service", date: "After Q1 2027" },
]
export const GATES: [string, string, string, string][] = [
  ["G1", "A", "Approval of the Statement of Architecture Work", "Architecture Board"],
  ["G2", "B, C, D", "Approval of the Target Architecture, with its gap analysis", "Architecture Board"],
  ["G3", "E, F", "Approval of the Implementation and Migration Plan", "Architecture Board"],
  ["G4", "G", "Architecture Compliance Review, before release", "Domain architect; Architecture Board if structural"],
]

export const KPIS = [
  { name: "Lead time", def: "Median days from approved need to production", value: "14", unit: "days", base: "Baseline: 23 days, from Jira" },
  { name: "Items delivered per month", def: "Items in production, by type and domain", value: "31", unit: "items", base: "Baseline: 22, from Jira" },
  { name: "Share of work done by agents", def: "Steps done by an agent and accepted without rework, over all steps", value: "38", unit: "%", base: "Baseline: zero by definition" },
  { name: "Cost per delivered item", def: "People, platform and model cost, over items delivered", value: "—", unit: "", base: "Hours per item are not tracked today", missing: true },
  { name: "Defects found in production", def: "Per delivered item, so that speed cannot hide lower quality", value: "0.06", unit: "per item", base: "Baseline: 0.09, from Jira" },
]

export const WORK_TYPES = ["Story", "Technical task", "Feature", "Incident"] as const
/** Autonomy per application and type of work, with the agreement of the last four weeks. */
export const AUTONOMY: { app: string; levels: number[]; agreement: number; weeks: number }[] = [
  { app: "Credit File", levels: [1, 1, 1, 1], agreement: 93, weeks: 4 },
  { app: "Decision Workflow", levels: [1, 1, 1, 1], agreement: 88, weeks: 4 },
  { app: "Exposure Calculator", levels: [2, 1, 1, 1], agreement: 95, weeks: 4 },
  { app: "Rating Service", levels: [1, 1, 1, 0], agreement: 91, weeks: 2 },
]
export const LEVELS = ["A0 People only", "A1 Approval at each step", "A2 Only the pull request is reviewed before the wagon", "A3 The agent runs up to integration"]
export const AGENTS: [string, string, string, string][] = [
  ["Intake agent", "Triage: type, priority, domain, duplicates", "Self-hosted Mistral", "agent-intake"],
  ["Sweep · refinement", "Need, criteria, examples, change class", "Self-hosted Qwen", "agent-sweep-refine"],
  ["Sweep · gaps and design", "Gaps and detailed design", "Self-hosted Qwen", "agent-sweep-design"],
  ["Sweep · code", "Code and unit tests, in a sandbox", "Self-hosted Qwen", "agent-sweep-code"],
  ["Review agent", "Independent pull request review, outside Sweep", "Self-hosted gpt-oss", "agent-review"],
  ["Wagon agent", "Checks in integration, change request draft", "Self-hosted Mistral", "agent-wagon"],
  ["Extraction agent", "Knowledge drafts from code and documents", "Self-hosted Qwen", "agent-extract"],
  ["Framing agent", "Brief, impacts and draft epics of a program", "Self-hosted Qwen", "agent-framing"],
]
export const AUDIT: [string, string, string][] = [
  ["10:02", "agent-review", "Reviewed pull request #2291: 2 remarks, none blocking"],
  ["09:48", "Lead BA", "Approved the need of CAD-1404"],
  ["09:31", "agent-sweep-code", "Third attempt failed on CAD-1366; handed over to a developer"],
  ["09:12", "agent-sweep-design", "Drafted the design of CAD-1412 from 3 accepted elements"],
  ["08:40", "agent-intake", "Created one item from Jira CAD-1420"],
  ["08:22", "Domain architect", "G4 compliant for CAD-1344"],
]

export const PROGRAM = {
  name: "Early warning on credit deterioration", sponsor: "Head of Credit Risk", at: 4,
  steps: [["SP35", "Capture intention"], ["SP36", "Confirm the brief"], ["SP37", "Assess impacts"], ["SP38", "Draft epics and MVPs"], ["SP39", "Agree the epics"], ["SP23", "G1"], ["SP40", "Hand off"]] as [string, string][],
  brief: { outcomes: ["Deteriorating clients flagged 30 days earlier", "One watch-list shared by analysis and monitoring", "Evidence for the regulator on each flag"], out: "Pricing, retail clients", open: ["Which signals are mandatory for the regulator?", "Who owns the watch-list after the program?"] },
  sources: ["Slide deck \"Early warning 2027\", slides 3 to 9", "Workshop notes of 2 December", "Regulatory text, articles 4 and 7"],
  impacts: [["Decision Workflow", CAD, "To amend"], ["Credit File", CAD, "Exists"], ["Early-warning feed", "Client Credit Risk Monitoring", "New"], ["Portfolio View", "Portfolio", "To amend"]] as [string, Domain, string][],
  epics: [
    ["EP-01", "Watch-list flag on decisions", CAD, "8 to 13 tickets", "MVP 1", "—", "Feature within target"],
    ["EP-02", "Early-warning signals feed", "Client Credit Risk Monitoring", "20 to 30 tickets", "MVP 1", "—", "Incremental"],
    ["EP-03", "Shared watch-list", "Client Credit Risk Monitoring", "13 to 20 tickets", "MVP 1", "EP-02", "Incremental"],
    ["EP-04", "Signals on the portfolio view", "Portfolio", "8 to 13 tickets", "MVP 2", "EP-02", "Feature within target"],
    ["EP-05", "Regulatory evidence file", CAD, "5 to 8 tickets", "MVP 2", "EP-01, EP-03", "Feature within target"],
    ["EP-06", "Deterioration score in the credit file", CAD, "13 to 20 tickets", "MVP 2", "EP-02", "Feature within target"],
  ] as [string, string, Domain, string, string, string, string][],
  mvps: [["MVP 1", "Target: 30 April 2027", "Wagon dates only: W-CAD-12 on 22 April"], ["MVP 2", "Target: 30 June 2027", "Wagon dates only: W-CAD-16 on 17 June"]] as [string, string, string][],
}

export const TRIALS = [{ id: "CAD-1398", title: "ESG score on the credit proposal", remarks: [["R1", "Show the date of the score next to it", "open"], ["R2", "The colour alone does not tell me whether the score is good", "open"], ["R3", "I would like the history of the score", "open"]] as [string, string, string][] }]
export const SMALL_CHANGES: [string, string, boolean][] = [
  ["Label or help text", "Text only, with a maximum length", true],
  ["Column or filter in a report", "Only data already shown to the same people", true],
  ["Setting", "Within the limits agreed for that setting", true],
  ["Calculation, access right, interface or new data", "Never allowed: becomes a normal ticket", false],
]
