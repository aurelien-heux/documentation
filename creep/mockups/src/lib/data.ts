// Sample data for the framing mockups. Everything here is generated: no real person, need or score.
// The volumes are deliberately large so the screens are judged at the scale the process will reach.
// queryApplications / queryTalents stand in for server endpoints: the grid only ever holds one page.
// In the target platform, applications are recorded by the scan of the recruitment mailbox.

export const TODAY = new Date("2026-12-01T09:00:00Z")

/** Small deterministic PRNG so every build shows the same sample data. */
function prng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const pick = <T,>(r: () => number, xs: readonly T[]) => xs[Math.floor(r() * xs.length)]
const weighted = <T,>(r: () => number, xs: readonly (readonly [T, number])[]) => {
  let x = r() * xs.reduce((s, [, w]) => s + w, 0)
  for (const [v, w] of xs) if ((x -= w) < 0) return v
  return xs[xs.length - 1][0]
}
const daysAgo = (n: number) => new Date(TODAY.getTime() - n * 864e5)
export const fmtDate = (d: Date) => d.toISOString().slice(0, 10)

const FIRST = ["Alex", "Sam", "Noa", "Lina", "Yanis", "Maya", "Hugo", "Ines", "Tom", "Sara", "Leo", "Nina", "Omar", "Jade", "Paul", "Emma", "Ravi", "Zoe", "Marc", "Anna", "Ilan", "Lea", "Karim", "Eva"] as const
const LAST = ["Martin", "Bernard", "Petit", "Durand", "Leroy", "Moreau", "Simon", "Laurent", "Michel", "Garcia", "Roux", "Fournier", "Girard", "Andre", "Mercier", "Blanc", "Guerin", "Muller", "Henry", "Rousseau", "Faure", "Lambert"] as const

export const PROFILES = ["Backend", "Frontend", "DevOps", "Data", "Security", "Architecture", "Project lead"] as const
export type Profile = (typeof PROFILES)[number]
export const SENIORITIES = ["Junior", "Confirmed", "Senior", "Lead"] as const
export const CONTRACTS = ["Employee", "Freelancer"] as const
const SOURCES = ["Talent pool", "Job board", "Referral", "Direct approach", "School", "Agency"] as const

/** Stages of the Acquire IT Talent value stream, as an application moves through them. */
export const STAGES = ["Sourced", "CV screening", "Technical test", "Interview", "Selection", "Offer", "Onboarding"] as const
export type Stage = (typeof STAGES)[number]
export type StageOrClosed = Stage | "Closed"

/** Value stream stage each pipeline stage belongs to. */
export const VALUE_STREAM_STAGE: Record<Stage, string> = {
  Sourced: "Source Candidates",
  "CV screening": "Qualify Competencies",
  "Technical test": "Qualify Competencies",
  Interview: "Qualify Competencies",
  Selection: "Select Candidate",
  Offer: "Extend Offer",
  Onboarding: "Onboard Talent",
}

const STATUS: Record<StageOrClosed, readonly (readonly [string, number])[]> = {
  Sourced: [["To contact", 6], ["Contacted", 4]],
  "CV screening": [["Awaiting feedback", 6], ["Feedback complete", 2], ["Response to review", 1]],
  "Technical test": [["Test sent", 6], ["Score retrieved", 2], ["Response to review", 1]],
  Interview: [["To schedule", 3], ["Scheduled", 5], ["Opinion pending", 2]],
  Selection: [["Decision pending", 1]],
  Offer: [["Offer sent", 3], ["Accepted", 1]],
  Onboarding: [["Handover in progress", 1]],
  Closed: [["Hired", 1], ["Declined", 7], ["Withdrawn", 2]],
}

export interface Need {
  id: string
  title: string
  profile: Profile
  seniority: string
  requester: string
  openedAt: Date
  status: "Open" | "On hold" | "Filled"
}

export interface Application {
  id: string
  candidate: string
  /** What the candidate is considered for, e.g. "Senior Backend Engineer". */
  role: string
  /** An application is not necessarily linked to a need: candidates can be qualified ahead of one. */
  need?: Need
  profile: Profile
  seniority: string
  contract: string
  stage: StageOrClosed
  /** Furthest stage reached (for closed applications, where it stopped). */
  reached: Stage
  status: string
  daysInStage: number
  source: string
  updatedAt: Date
  /** Present once the platform has retrieved the score from the test platform. */
  testScore?: number
  threshold: number
}

const TITLES: Record<Profile, string> = {
  Backend: "Backend Engineer", Frontend: "Frontend Engineer", DevOps: "DevOps Engineer", Data: "Data Engineer",
  Security: "Security Engineer", Architecture: "Solution Architect", "Project lead": "IT Project Lead",
}
/** Pass threshold per profile, set by Engineering with the portfolios and the Recruitment Cell. */
export const THRESHOLDS: Record<Profile, number> = {
  Backend: 70, Frontend: 70, DevOps: 65, Data: 70, Security: 75, Architecture: 0, "Project lead": 0,
}
export const SUBJECT_TO_TEST = (p: Profile) => THRESHOLDS[p] > 0

export const NEEDS: Need[] = (() => {
  const r = prng(7)
  return Array.from({ length: 64 }, (_, i) => {
    const profile = pick(r, PROFILES)
    const seniority = pick(r, SENIORITIES)
    return {
      id: `NEED-${String(412 - i).padStart(4, "0")}`,
      title: `${seniority} ${TITLES[profile]}`,
      profile,
      seniority,
      requester: `${pick(r, FIRST)} ${pick(r, LAST)}`,
      openedAt: daysAgo(Math.floor(r() * 150) + 2),
      status: weighted(r, [["Open", 7], ["On hold", 1], ["Filled", 2]] as const),
    }
  })
})()

export const APPLICATION_COUNT = 48_216

let applications: Application[] | undefined
/** Built once on first use; the "server" then filters, sorts and slices it. */
export function allApplications(): Application[] {
  if (applications) return applications
  const r = prng(42)
  const link = prng(4242)
  const stageWeights: readonly (readonly [StageOrClosed, number])[] = [
    ["Sourced", 22], ["CV screening", 18], ["Technical test", 9], ["Interview", 6], ["Selection", 2], ["Offer", 1.5], ["Onboarding", 1], ["Closed", 40.5],
  ]
  applications = Array.from({ length: APPLICATION_COUNT }, (_, i) => {
    const like = NEEDS[Math.floor(r() * r() * NEEDS.length)] // gives the profile and seniority, linked or not
    const stage = weighted(r, stageWeights)
    const status = weighted(r, STATUS[stage])
    const reached: Stage = stage !== "Closed" ? stage
      : status === "Hired" ? "Onboarding"
      : weighted(r, [["Sourced", 30], ["CV screening", 38], ["Technical test", 18], ["Interview", 10], ["Selection", 3], ["Offer", 1]] as const)
    const reachedIdx = STAGES.indexOf(reached)
    // Sample assumption: one application in five has no need yet, and none past the interview.
    const need = reachedIdx > 3 || link() >= 0.2 ? like : undefined
    const threshold = THRESHOLDS[like.profile]
    const scored = threshold > 0 && (reachedIdx > 2 || (reached === "Technical test" && status !== "Test sent"))
    const daysInStage = Math.floor(Math.pow(r(), 2) * (stage === "Closed" ? 200 : 28)) + 1
    return {
      id: `APP-${String(APPLICATION_COUNT - i).padStart(6, "0")}`,
      candidate: `${pick(r, FIRST)} ${pick(r, LAST)}`,
      role: like.title,
      need,
      profile: like.profile,
      seniority: like.seniority,
      contract: weighted(r, [["Employee", 8], ["Freelancer", 2]] as const),
      stage,
      reached,
      status,
      daysInStage,
      source: pick(r, SOURCES),
      updatedAt: daysAgo(Math.floor(r() * Math.min(daysInStage, 30))),
      testScore: scored ? (reachedIdx > 2 ? threshold + Math.floor(r() * (100 - threshold)) : 35 + Math.floor(r() * 60)) : undefined,
      threshold,
    }
  })
  return applications
}

export interface PageQuery {
  pageIndex: number
  pageSize: number
  sorting: { id: string; desc: boolean }[]
  search: string
  filters: Record<string, string>
}
export interface Page<T> { rows: T[]; total: number }

function page<T>(rows: T[], q: PageQuery, text: (row: T) => string, key: (row: T, id: string) => string | number): Promise<Page<T>> {
  const s = q.search.trim().toLowerCase()
  let out = s ? rows.filter((row) => text(row).toLowerCase().includes(s)) : rows
  for (const [id, value] of Object.entries(q.filters)) if (value !== "all") out = out.filter((row) => String(key(row, id)) === value)
  const sort = q.sorting[0]
  if (sort) {
    out = [...out].sort((a, b) => {
      const x = key(a, sort.id), y = key(b, sort.id)
      return (x < y ? -1 : x > y ? 1 : 0) * (sort.desc ? -1 : 1)
    })
  }
  const start = q.pageIndex * q.pageSize
  const result = { rows: out.slice(start, start + q.pageSize), total: out.length }
  // A short delay so the loading state of the grid is visible, as it will be against a real API.
  return new Promise((resolve) => setTimeout(() => resolve(result), 250))
}

const applicationKey = (a: Application, id: string): string | number =>
  id === "need" ? (a.need?.id ?? "") : id === "linked" ? (a.need ? "Linked to a need" : "No need linked") : id === "updatedAt" ? a.updatedAt.getTime() : id === "testScore" ? (a.testScore ?? -1) : (a[id as keyof Application] as string | number)

export const queryApplications = (q: PageQuery) =>
  page(allApplications(), q, (a) => `${a.id} ${a.candidate} ${a.need?.id ?? ""} ${a.role}`, applicationKey)

/** Responses the platform has proposed and that wait for the Recruitment Cell to review and send. */
export const queryReviewQueue = (q: PageQuery) =>
  page(allApplications().filter((a) => a.status === "Response to review"), q, (a) => `${a.id} ${a.candidate} ${a.role}`, applicationKey)

/** Proposed response and its basis, derived from the screening feedback or from the score against the threshold. */
export function proposal(a: Application): { response: string; basis: string; tone: "success" | "error" } {
  if (a.stage === "Technical test" && a.testScore !== undefined) {
    const passed = a.testScore >= a.threshold
    return passed
      ? { response: "Invite to interview", basis: `Score ${a.testScore}% ≥ threshold ${a.threshold}%`, tone: "success" }
      : { response: "Decline after test", basis: `Score ${a.testScore}% < threshold ${a.threshold}%`, tone: "error" }
  }
  const advance = Number(a.id.slice(-1)) % 3 !== 0
  const next = SUBJECT_TO_TEST(a.profile) ? "Send technical test" : "Invite to interview"
  return advance
    ? { response: next, basis: "Feedback: 2 advance, 0 decline", tone: "success" }
    : { response: "Decline after screening", basis: "Feedback: 0 advance, 2 decline", tone: "error" }
}

/** Company that submitted the candidate, when the application came through one. */
export const submittedBy = (a: Application) =>
  a.source === "Agency" ? `Partner company ${"ABCDE"[Number(a.id.slice(-2)) % 5]}` : undefined

/** Records that may be the same person: same name, profile and seniority. Checked at screening. */
export function possibleDuplicates(a: Application): Application[] {
  return allApplications().filter((x) => x !== a && x.candidate === a.candidate && x.profile === a.profile && x.seniority === a.seniority).slice(0, 2)
}

// ── Pipeline figures, all computed from the sample applications ──────────────────────────────
const median = (xs: number[]) => {
  if (!xs.length) return 0
  const s = [...xs].sort((a, b) => a - b)
  return s[Math.floor(s.length / 2)]
}

export function pipeline() {
  const apps = allApplications()
  const rows = STAGES.map((stage, i) => {
    const inStage = apps.filter((a) => a.stage === stage)
    const reached = apps.filter((a) => STAGES.indexOf(a.reached) >= i).length
    const reachedNext = i < STAGES.length - 1 ? apps.filter((a) => STAGES.indexOf(a.reached) >= i + 1).length : undefined
    return {
      stage,
      valueStreamStage: VALUE_STREAM_STAGE[stage],
      volume: inStage.length,
      medianDays: median(inStage.map((a) => a.daysInStage)),
      conversion: reachedNext === undefined ? undefined : Math.round((reachedNext / reached) * 100),
    }
  })
  return {
    rows,
    maxVolume: Math.max(...rows.map((r) => r.volume)),
    active: apps.filter((a) => a.stage !== "Closed").length,
    toReview: apps.filter((a) => a.status === "Response to review").length,
    openNeeds: NEEDS.filter((n) => n.status === "Open").length,
    fromPool: Math.round((apps.filter((a) => a.status === "Hired" && a.source === "Talent pool").length / Math.max(1, apps.filter((a) => a.status === "Hired").length)) * 100),
  }
}

/** Shown where a need id would be, for an application that has none. */
export const NO_NEED = "No need linked"

export function needCounts(need: Need) {
  const apps = allApplications().filter((a) => a.need === need)
  return {
    total: apps.length,
    qualifying: apps.filter((a) => a.stage === "CV screening" || a.stage === "Technical test" || a.stage === "Interview").length,
  }
}

// ── Talent pool ──────────────────────────────────────────────────────────────────────────────
export interface Talent {
  id: string
  name: string
  profile: Profile
  seniority: string
  contract: string
  competencies: string[]
  availability: "Available" | "In 1–3 months" | "Not looking"
  lastInteraction: Date
  /** Consent to keep the profile; the platform purges or asks for renewal at expiry. */
  consentExpiry: Date
  consent: "Valid" | "Expiring" | "Expired"
}
const SKILLS: Record<Profile, readonly string[]> = {
  Backend: ["Java", "Kotlin", "Python", "Go", "SQL", "Kafka"],
  Frontend: ["TypeScript", "React", "Angular", "CSS", "Testing"],
  DevOps: ["Kubernetes", "Terraform", "CI/CD", "AWS", "Linux"],
  Data: ["Python", "Spark", "SQL", "Airflow", "dbt"],
  Security: ["IAM", "AppSec", "Pentest", "SIEM"],
  Architecture: ["Cloud", "Integration", "TOGAF", "Data"],
  "Project lead": ["Agile", "Delivery", "Budget", "Stakeholders"],
}
export const TALENT_COUNT = 31_870
let talents: Talent[] | undefined
export function allTalents(): Talent[] {
  if (talents) return talents
  const r = prng(99)
  talents = Array.from({ length: TALENT_COUNT }, (_, i) => {
    const profile = pick(r, PROFILES)
    const expiresIn = Math.floor(r() * 760) - 30
    const skills = [...SKILLS[profile]].sort(() => r() - 0.5).slice(0, 3)
    return {
      id: `TAL-${String(TALENT_COUNT - i).padStart(6, "0")}`,
      name: `${pick(r, FIRST)} ${pick(r, LAST)}`,
      profile,
      seniority: pick(r, SENIORITIES),
      contract: weighted(r, [["Employee", 7], ["Freelancer", 3]] as const),
      competencies: skills,
      availability: weighted(r, [["Available", 2], ["In 1–3 months", 3], ["Not looking", 5]] as const),
      lastInteraction: daysAgo(Math.floor(r() * 400)),
      consentExpiry: daysAgo(-expiresIn),
      consent: expiresIn < 0 ? "Expired" : expiresIn < 60 ? "Expiring" : "Valid",
    }
  })
  return talents
}
export const queryTalents = (q: PageQuery) =>
  page(allTalents(), q, (t) => `${t.id} ${t.name} ${t.competencies.join(" ")}`, (t, id) =>
    id === "lastInteraction" ? t.lastInteraction.getTime() : id === "consentExpiry" ? t.consentExpiry.getTime() : (t[id as keyof Talent] as string))
