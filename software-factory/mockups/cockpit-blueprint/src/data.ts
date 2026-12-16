// Made-up data. The structure comes from the Product Strategy & Architecture Blueprint (software-factory/architecture):
// stakeholders ST01–ST11, the priority journey Frame → Design → Build → Verify → Release, the knowledge objects,
// the application services AS01–AS19 and the AI SDLC maturity model (D/G/C/S, 0 to 4).

export type RoleId = "po" | "arch" | "dev" | "qa" | "ops" | "risk" | "mgmt" | "owner" | "lead" | "rel" | "factory"
export const ROLES: Record<RoleId, { name: string; job: string; st: string; home: TabId }> = {
  po: { name: "Product Owner / BA", job: "Frame and specify change", st: "ST01", home: "work" },
  arch: { name: "Architect", job: "Assess and design solutions", st: "ST02", home: "work" },
  dev: { name: "Developer", job: "Implement change", st: "ST03", home: "work" },
  qa: { name: "Tester / QA", job: "Verify expected behavior", st: "ST04", home: "work" },
  ops: { name: "Operations", job: "Run and restore services", st: "ST05", home: "work" },
  risk: { name: "Risk & Compliance", job: "Assess and evidence controls", st: "ST06", home: "work" },
  mgmt: { name: "IT Management", job: "Steer transformation", st: "ST07", home: "maturity" },
  owner: { name: "Application owner", job: "Admit and onboard an application", st: "ST08", home: "work" },
  lead: { name: "Domain lead", job: "Hand over team scope to the factory", st: "ST09", home: "work" },
  rel: { name: "Release manager", job: "Ship changes safely", st: "ST10", home: "work" },
  factory: { name: "Factory team", job: "Build and maintain agents", st: "ST11", home: "work" },
}
export const ROLE_GROUPS: [string, RoleId[]][] = [
  ["Delivery", ["po", "arch", "dev", "qa", "rel"]],
  ["Run and control", ["ops", "risk"]],
  ["Steering", ["mgmt", "owner", "lead"]],
  ["Factory", ["factory"]],
]

export type TabId = "work" | "changes" | "knowledge" | "apps" | "maturity" | "value" | "agents" | "evidence"
export const TABS: [TabId, string, string][] = [
  ["work", "My work", "What waits for your decision, most urgent first"],
  ["changes", "Changes", "Every change, from Frame to Release"],
  ["knowledge", "Knowledge", "Sources, baseline coverage and what experts must validate"],
  ["apps", "Applications", "Onboarding, readiness and team scope migration"],
  ["maturity", "Maturity", "AI SDLC maturity per application: scope and autonomy"],
  ["value", "Value", "Outcomes O01 to O06 against their baseline"],
  ["agents", "Agents", "Agents, their evaluation, and the stops you control"],
  ["evidence", "Evidence", "Mandatory evidence and approvals per change"],
]

export const DOMAINS = ["Lending", "Collateral", "Limits"] as const
export type Domain = (typeof DOMAINS)[number]

export const STAGES = [
  { id: "frame", label: "Frame", out: "Clarified need", service: "AS01 Contextual framing & impact analysis", role: "po" as RoleId },
  { id: "design", label: "Design", out: "Validated model", service: "AS02–AS03 Solution and detailed design", role: "arch" as RoleId },
  { id: "build", label: "Build", out: "Reviewable change", service: "AS04 Code generation & change preparation", role: "dev" as RoleId },
  { id: "verify", label: "Verify", out: "Control evidence", service: "AS05 Test & control automation", role: "qa" as RoleId },
  { id: "release", label: "Release", out: "Approved change", service: "AS06 Release & deployment coordination", role: "rel" as RoleId },
] as const
export type StageId = (typeof STAGES)[number]["id"]

export interface Evidence { stage: StageId; name: string; object: string; state: "present" | "missing" | "waiting"; link: string }
export interface Gate { stage: StageId; role: RoleId; question: string; detail: string; yes: string; no: string }
export interface Change {
  id: string; title: string; domain: Domain; app: string; source: string
  /** Index of the current stage; 5 = released. */
  at: number
  /** Stages done by an agent (the others by a person). */
  agent: StageId[]
  gate?: Gate
  failed?: boolean
  urgent?: boolean
  context: string[]
  evidence: Evidence[]
  history: [string, string, "agent" | "person" | "system"][]
}

const ev = (stage: StageId, name: string, object: string, state: Evidence["state"], link: string): Evidence => ({ stage, name, object, state, link })

export const CHANGES: Change[] = [
  {
    id: "CHG-2041", title: "Add a waiver end date to covenant monitoring", domain: "Lending", app: "Covenant Monitor", source: "JIRA LEND-812", at: 1,
    agent: ["frame", "design"], urgent: true,
    gate: { stage: "design", role: "arch", question: "Validate the detailed design?", detail: "The design agent proposes one new attribute on the Covenant aggregate and one change to the waiver API. Two impacted consumers were found in the architecture baseline.", yes: "Validate the design", no: "Send back with a comment" },
    context: ["Architecture baseline: Covenant Monitor v4.2 (validated 2026-12-02)", "Business rule BR-114: a waiver always has an end date", "2 impacted consumers: Limits Engine, Reporting Hub"],
    evidence: [ev("frame", "Clarified need and acceptance criteria", "Change request", "present", "jira/LEND-812"), ev("frame", "Impact analysis", "KO03 Architecture baseline", "present", "kb/impact/CHG-2041"), ev("design", "Detailed design", "KO04 Validated detailed design", "waiting", "kb/design/CHG-2041")],
    history: [["Today 09:12", "Design agent produced the detailed design from the baseline", "agent"], ["Today 08:40", "Framing approved by the Product Owner", "person"], ["Yesterday", "Framing agent clarified the need and ran the impact analysis", "agent"], ["Yesterday", "Change received from JIRA LEND-812", "system"]],
  },
  {
    id: "CHG-2038", title: "Expose collateral revaluation dates to the limits engine", domain: "Collateral", app: "Collateral Hub", source: "JIRA COLL-377", at: 2,
    agent: ["frame", "design", "build"],
    gate: { stage: "build", role: "dev", question: "Review the pull request?", detail: "The code agent opened PR #1184: 6 files, 212 lines, built in an isolated sandbox and reviewed by an independent model. CI and SAST / SCA are green.", yes: "Approve the pull request", no: "Request changes" },
    context: ["Validated detailed design v2 (approved by the Architect)", "Coding standards: hexagonal modules, no cross-module repository access", "Similar change: CHG-1877 (same API family)"],
    evidence: [ev("frame", "Clarified need and acceptance criteria", "Change request", "present", "jira/COLL-377"), ev("design", "Detailed design", "KO04 Validated detailed design", "present", "kb/design/CHG-2038"), ev("build", "Pull request #1184", "KO02 Source code repositories", "waiting", "git/collateral-hub/pull/1184"), ev("build", "Sandbox run and independent AI review", "KO05 Review and test evidence", "present", "runs/CHG-2038/build")],
    history: [["Today 10:02", "Code agent opened PR #1184 after the independent review", "agent"], ["Today 09:31", "CI, SAST and SCA passed", "system"], ["Monday", "Detailed design validated by the Architect", "person"]],
  },
  {
    id: "CHG-2035", title: "Round exposure amounts with the bank-wide rule", domain: "Limits", app: "Limits Engine", source: "JIRA LIM-560", at: 3,
    agent: ["frame", "design", "build", "verify"],
    gate: { stage: "verify", role: "qa", question: "Accept the test evidence?", detail: "The test agent generated 14 tests from the acceptance criteria. 13 pass. 1 acceptance criterion (rounding of negative exposures) has no test.", yes: "Accept the evidence", no: "Ask for the missing test" },
    context: ["Acceptance criteria AC-1 to AC-5", "Requirement ↔ test trace: 4 of 5 criteria covered", "Control: four-eyes on calculation rules"],
    evidence: [ev("build", "Pull request #1179 approved", "KO02 Source code repositories", "present", "git/limits-engine/pull/1179"), ev("verify", "Test run: 13 of 14 pass", "KO05 Review and test evidence", "waiting", "runs/CHG-2035/verify"), ev("verify", "Requirement ↔ test trace", "KO05 Review and test evidence", "missing", "kb/trace/CHG-2035")],
    history: [["Today 07:55", "Test agent ran 14 tests; AC-4 has no test", "agent"], ["Yesterday", "Pull request approved by the Developer", "person"]],
  },
  {
    id: "CHG-2029", title: "New early-warning indicator on covenant breaches", domain: "Lending", app: "Covenant Monitor", source: "JIRA LEND-790", at: 4,
    agent: ["frame", "design", "build", "verify"],
    gate: { stage: "release", role: "rel", question: "Start the progressive release?", detail: "Pre-approved standard change. Canary on 5% of traffic for 2 hours, automatic rollback if the error rate crosses 0.5%. All mandatory evidence is complete.", yes: "Start the canary release", no: "Hold the release" },
    context: ["Release wagon: 18 December", "Standard change STD-CH-22 (canary, automatic rollback)", "Evidence pack complete: 6 of 6"],
    evidence: [ev("verify", "Test run: 22 of 22 pass", "KO05 Review and test evidence", "present", "runs/CHG-2029/verify"), ev("verify", "Requirement ↔ test trace", "KO05 Review and test evidence", "present", "kb/trace/CHG-2029"), ev("release", "Release approval", "Approval", "waiting", "snow/CHG0042211")],
    history: [["Today 06:30", "Evidence pack assembled", "system"], ["Yesterday", "Test evidence accepted by Tester / QA", "person"]],
  },
  {
    id: "CHG-2044", title: "Clarify who can extend a temporary limit", domain: "Limits", app: "Limits Engine", source: "JIRA LIM-571", at: 0,
    agent: ["frame"],
    gate: { stage: "frame", role: "po", question: "Which roles can extend a temporary limit?", detail: "The ticket is not executable as written: the framing agent could not find the rule in the knowledge base. It needs one answer before it can go on.", yes: "Answer and continue", no: "Close the ticket" },
    context: ["Gap assessment: 1 open question", "Bounded KB extract: Limits Engine, temporary limits (3 rules)", "No rule found for extension rights"],
    evidence: [ev("frame", "Clarified need and acceptance criteria", "Change request", "waiting", "jira/LIM-571")],
    history: [["Today 09:48", "Framing agent returned the ticket with one precise question", "agent"], ["Today 09:40", "Change received from JIRA LIM-571", "system"]],
  },
  {
    id: "CHG-2031", title: "Fix rounding in the collateral coverage ratio", domain: "Collateral", app: "Collateral Hub", source: "ServiceNow INC0098123", at: 2, failed: true,
    agent: ["frame", "design", "build"],
    context: ["Incident INC0098123 linked to component coverage-ratio", "Validated detailed design v1"],
    evidence: [ev("design", "Detailed design", "KO04 Validated detailed design", "present", "kb/design/CHG-2031"), ev("build", "Sandbox run", "KO05 Review and test evidence", "missing", "runs/CHG-2031/build")],
    history: [["Today 08:15", "Build stopped: the sandbox budget was reached. Rerouted to the Developer", "system"], ["Today 07:50", "Code agent started the change in a sandbox", "agent"]],
  },
  {
    id: "CHG-2022", title: "Add the reviewer name to the limit audit trail", domain: "Limits", app: "Limits Engine", source: "JIRA LIM-548", at: 5,
    agent: ["frame", "design", "build", "verify"],
    context: ["Released on 11 December, canary then full"],
    evidence: [ev("release", "Release approval", "Approval", "present", "snow/CHG0041987"), ev("verify", "Test run: 9 of 9 pass", "KO05 Review and test evidence", "present", "runs/CHG-2022/verify")],
    history: [["11 December", "Released to production, no rollback", "system"]],
  },
  {
    id: "CHG-2019", title: "Archive closed covenants after seven years", domain: "Lending", app: "Covenant Monitor", source: "JIRA LEND-765", at: 5,
    agent: ["frame", "design"],
    context: ["Released on 9 December"],
    evidence: [ev("release", "Release approval", "Approval", "present", "snow/CHG0041802"), ev("verify", "Requirement ↔ test trace", "KO05 Review and test evidence", "missing", "kb/trace/CHG-2019")],
    history: [["9 December", "Released to production", "system"]],
  },
]

/** Decisions that are not about one change. */
export interface Task { id: string; role: RoleId; domain: Domain; title: string; detail: string; yes: string; no: string; tab: TabId; ref: string; urgent?: boolean }
export const TASKS: Task[] = [
  { id: "T-ONB-1", role: "owner", domain: "Collateral", title: "Admit Valuation Feed to the factory?", detail: "The onboarding gate asks for three things before any agent runs on the application: data sensitivity, technical readiness and an autonomy ceiling. All three are filled in; the ceiling proposed is autonomy 1.", yes: "Admit the application", no: "Not yet", tab: "apps", ref: "Valuation Feed" },
  { id: "T-ONB-2", role: "arch", domain: "Collateral", title: "Confirm the technical readiness of Valuation Feed", detail: "Readiness score 2 of 4: no non-production environment for agents, CI present, no branch protection.", yes: "Confirm the score", no: "Correct the score", tab: "apps", ref: "Valuation Feed" },
  { id: "T-RSK-1", role: "risk", domain: "Lending", title: "Open Covenant Monitor to autonomous handling of low-risk changes?", detail: "Four weeks of shadow mode: the agent's decision matched the team's on 94% of 212 changes, above the 90% threshold agreed with finance. Autonomy would move from 2 to 3 for the change class \"configuration and labels\".", yes: "Open the flow", no: "Keep human approval", tab: "maturity", ref: "Covenant Monitor", urgent: true },
  { id: "T-KB-1", role: "arch", domain: "Limits", title: "Validate 12 reconciled elements of the Limits Engine baseline", detail: "The knowledge agent reconciled the code and the documentation. 12 elements differ from the last validated baseline: 9 additions, 3 changes.", yes: "Validate the elements", no: "Reject and comment", tab: "knowledge", ref: "Limits Engine" },
  { id: "T-OPS-1", role: "ops", domain: "Lending", title: "Model gateway degraded: keep agent work rerouted to people?", detail: "Since 09:20 the model gateway answers slowly. Agent-dependent steps of 3 changes were rerouted to their human owners. Nothing is blocked.", yes: "Keep rerouting", no: "Resume agent work", tab: "agents", ref: "gateway", urgent: true },
  { id: "T-LEAD-1", role: "lead", domain: "Limits", title: "Start wave 2 of the Limits team migration?", detail: "Wave 1 (backlog) is done and traced. Wave 2 moves the documentation and the support routing. Two people change role; both have a transition path and a rehearsed rollback.", yes: "Start wave 2", no: "Postpone", tab: "apps", ref: "Limits Engine" },
  { id: "T-FAC-1", role: "factory", domain: "Lending", title: "Release version 14 of the code agent prompt?", detail: "Scored on the internal task bank (180 closed tickets): 81.4, against 79.9 for the current version. No task family drops.", yes: "Release version 14", no: "Keep version 13", tab: "agents", ref: "code" },
  { id: "T-FAC-2", role: "factory", domain: "Lending", title: "Version 7 of the test agent scores below the current one", detail: "Scored 74.2 against 76.0. Release is blocked by the rule \"no silent regression\". You can discard the version or open it for investigation.", yes: "Discard version 7", no: "Investigate", tab: "agents", ref: "test" },
]

export interface App {
  name: string; domain: Domain; d: number; g: number; c: number; s: number
  sensitivity: "Public" | "Internal" | "Confidential"; ceiling: number
  /** Onboarding pipeline step reached: 0 gate, 1 knowledge bootstrap, 2 repository and environments, 3 tool hookup, 4 shadow entry, 5 onboarded. */
  onboarding: number
  /** Team migration wave reached, of 3; undefined when the team does not migrate. */
  wave?: number
  repos: number
}
export const APPS: App[] = [
  { name: "Covenant Monitor", domain: "Lending", d: 3, g: 2, c: 3, s: 2, sensitivity: "Confidential", ceiling: 3, onboarding: 5, repos: 4 },
  { name: "Loan Origination", domain: "Lending", d: 2, g: 2, c: 2, s: 1, sensitivity: "Confidential", ceiling: 2, onboarding: 5, repos: 9 },
  { name: "Collateral Hub", domain: "Collateral", d: 2, g: 1, c: 3, s: 2, sensitivity: "Internal", ceiling: 2, onboarding: 5, repos: 5 },
  { name: "Valuation Feed", domain: "Collateral", d: 1, g: 1, c: 0, s: 1, sensitivity: "Internal", ceiling: 1, onboarding: 0, repos: 2 },
  { name: "Limits Engine", domain: "Limits", d: 3, g: 3, c: 2, s: 2, sensitivity: "Confidential", ceiling: 3, onboarding: 5, wave: 1, repos: 6 },
  { name: "Limits Reporting", domain: "Limits", d: 1, g: 2, c: 1, s: 0, sensitivity: "Internal", ceiling: 1, onboarding: 3, repos: 3 },
]
export const autonomy = (a: App) => Math.min(a.d, a.g)
export const scope = (a: App) => Math.min(a.c, a.s)
export const ONBOARDING = ["Onboarding gate", "Knowledge bootstrap", "Repository and environments", "Tool hookup", "Shadow entry"]
export const WAVES = ["Backlog", "Documentation and support routing", "Run and on-call"]
export const QUADRANT = (a: App) => (scope(a) >= 2 ? (autonomy(a) >= 2 ? "Autonomous feature delivery" : "Developer-driven refactoring") : autonomy(a) >= 2 ? "Always-on remediation" : "Assisted editing")

export const SOURCES = [
  { name: "Covenant Monitor · repositories", kind: "KO02 Source code", domain: "Lending", yield: 96, fresh: "2 hours", rejected: 1 },
  { name: "Covenant Monitor · functional specifications", kind: "KO01 Business documentation", domain: "Lending", yield: 88, fresh: "3 days", rejected: 4 },
  { name: "Collateral Hub · repositories", kind: "KO02 Source code", domain: "Collateral", yield: 93, fresh: "5 hours", rejected: 0 },
  { name: "Collateral Hub · process documentation", kind: "KO01 Business documentation", domain: "Collateral", yield: 71, fresh: "24 days", rejected: 9 },
  { name: "Limits Engine · repositories", kind: "KO02 Source code", domain: "Limits", yield: 97, fresh: "1 hour", rejected: 0 },
  { name: "Limits Engine · business rules", kind: "KO01 Business documentation", domain: "Limits", yield: 84, fresh: "6 days", rejected: 2 },
]
export const COVERAGE: Record<Domain, { validated: number; expected: number; waiting: number }> = {
  Lending: { validated: 412, expected: 520, waiting: 18 },
  Collateral: { validated: 198, expected: 410, waiting: 41 },
  Limits: { validated: 301, expected: 350, waiting: 12 },
}

export const KPIS = [
  { o: "O01", name: "Lead time", kpi: "Median elapsed time, accepted need → production", value: "11.5", unit: "days", baseline: "16 days", p: "p90: 27 days", evidence: "Workflow and release timestamps" },
  { o: "O02", name: "Cost of change", kpi: "Median human effort per accepted comparable change", value: "19", unit: "hours", baseline: "26 hours", p: "plus €41 of model usage", evidence: "Activity samples and usage costs" },
  { o: "O03", name: "Architecture coverage", kpi: "Validated objects and links ÷ expected inventory", value: "71", unit: "%", baseline: "Not measured before the pilot", p: "911 of 1,280", evidence: "Graph quality report" },
  { o: "O04", name: "Quality", kpi: "Rework rate; escaped defects per released change", value: "12", unit: "% rework", baseline: "17%", p: "0.08 escaped defects per change", evidence: "PR, QA and incident records" },
  { o: "O05", name: "Traceability & controls", kpi: "Changes with complete mandatory evidence and approvals", value: "86", unit: "%", baseline: "To establish", p: "of in-scope changes", evidence: "Workflow and control logs" },
  { o: "O06", name: "Experience", kpi: "Satisfaction and repeat usage among eligible pilot users", value: "—", unit: "", baseline: "To establish", p: "Survey opens in January", evidence: "Survey and telemetry" },
]
export const OPS_MEASURES: [string, string, string][] = [
  ["Adoption", "38 of 61", "eligible users active this month; 142 completed journeys"],
  ["Knowledge", "89%", "ingestion yield; 16 validations rejected; median freshness 3 days"],
  ["AI", "81.4", "task success on the evaluation set; 0 unsafe action attempts; €3.90 per accepted output"],
  ["Workflow", "4", "failed runs this week; recovery 22 minutes; 9% manual intervention"],
]

export interface Agent { id: string; name: string; service: string; identity: string; version: string; score: number; previous: number; candidate?: { version: string; score: number }; act: string }
export const AGENTS: Agent[] = [
  { id: "intake", name: "Intake", service: "AS11 Workflow execution & integration", identity: "svc-sf-intake", version: "v9", score: 92.1, previous: 91.0, act: "Limited risk" },
  { id: "framing", name: "Framing agent", service: "AS01 Contextual framing & impact analysis", identity: "svc-sf-framing", version: "v6", score: 84.0, previous: 82.5, act: "Limited risk" },
  { id: "design", name: "Design agent", service: "AS03 Detailed design generation & validation", identity: "svc-sf-design", version: "v4", score: 77.3, previous: 77.1, act: "Limited risk" },
  { id: "code", name: "Code agent", service: "AS04 Code generation & change preparation", identity: "svc-sf-code", version: "v13", score: 79.9, previous: 78.2, candidate: { version: "v14", score: 81.4 }, act: "Limited risk" },
  { id: "test", name: "Test agent", service: "AS05 Test & control automation", identity: "svc-sf-test", version: "v6", score: 76.0, previous: 75.2, candidate: { version: "v7", score: 74.2 }, act: "Limited risk" },
  { id: "knowledge", name: "Knowledge agent", service: "AS08–AS09 Knowledge discovery and lifecycle", identity: "svc-sf-knowledge", version: "v5", score: 88.6, previous: 86.9, act: "Minimal risk" },
]
