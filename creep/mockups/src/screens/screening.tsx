import { useMemo, useState, type ReactNode } from "react"
import { Link2 } from "lucide-react"

import { Badge } from "@/components/reui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Data, Panel, StatusChip, count } from "@/app/ui"
import { CONTRACTS, PROFILES, SENIORITIES, allApplications, possibleDuplicates, submittedBy, type Application } from "@/lib/data"

const CRITERIA = ["Core competencies match the need", "Seniority matches the need", "Relevant project experience", "Availability fits the timing"]

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return <div className="flex min-w-0 flex-col gap-1.5"><Label htmlFor={id}>{label}</Label>{children}</div>
}

function Choice({ id, value, options }: { id: string; value: string; options: readonly string[] }) {
  const [v, setV] = useState(value)
  return (
    <Select value={v} onValueChange={setV}>
      <SelectTrigger id={id} className="!h-10 w-full"><SelectValue /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
    </Select>
  )
}

/** Screening is where the candidate's information is entered in the platform. */
function CandidateInformation({ a }: { a: Application }) {
  return (
    <Panel title="Candidate information">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <Field id="name" label="Name"><Input id="name" defaultValue={a.candidate} /></Field>
        <Field id="email" label="E-mail"><Input id="email" type="email" placeholder="From the CV" /></Field>
        <Field id="phone" label="Phone"><Input id="phone" type="tel" placeholder="From the CV" /></Field>
        <Field id="profile" label="Profile"><Choice id="profile" value={a.profile} options={PROFILES} /></Field>
        <Field id="seniority" label="Seniority"><Choice id="seniority" value={a.seniority} options={SENIORITIES} /></Field>
        <Field id="contract" label="Contract"><Choice id="contract" value={a.contract} options={CONTRACTS} /></Field>
        <Field id="company" label="Submitted by"><Input id="company" defaultValue={submittedBy(a) ?? ""} placeholder="Company, if any" /></Field>
      </div>
      <p className="text-muted-foreground m-0 text-xs">The application was recorded by the scan of the recruitment mailbox. Complete it from the CV.</p>
    </Panel>
  )
}

/** Duplicates are checked at screening, and related records linked: the same person may arrive through several companies. */
function PossibleDuplicates({ a }: { a: Application }) {
  const matches = useMemo(() => possibleDuplicates(a), [a])
  const [decision, setDecision] = useState<Record<string, "linked" | "different">>({})
  return (
    <Panel title="Possible duplicates" action={<Badge variant="secondary" size="lg" className="ait-data">{matches.length}</Badge>}>
      {matches.length === 0 && <p className="text-muted-foreground m-0">No other record matches this candidate.</p>}
      {matches.map((m) => (
        <div key={m.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3 first:border-t-0 first:pt-0">
          <div className="min-w-0">
            <div style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}>{m.candidate} · <Data>{m.id}</Data></div>
            <div className="text-muted-foreground">{m.need.title} · {m.stage === "Closed" ? m.status : m.stage} · via {submittedBy(m) ?? m.source.toLowerCase()}</div>
          </div>
          {decision[m.id] === "linked" ? <StatusChip tone="success">Linked</StatusChip>
            : decision[m.id] === "different" ? <StatusChip>Different person</StatusChip>
            : (
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => setDecision((d) => ({ ...d, [m.id]: "linked" }))}><Link2 aria-hidden="true" />Same person, link</Button>
                <Button variant="ghost" size="sm" onClick={() => setDecision((d) => ({ ...d, [m.id]: "different" }))}>Different person</Button>
              </div>
            )}
        </div>
      ))}
      {matches.length > 0 && <p className="text-muted-foreground m-0 text-xs">Matched on name, profile and seniority. Linked records share one talent profile.</p>}
    </Panel>
  )
}

/** The screener's workbench (engineers and portfolio members): a short list on the left, one application on the right. */
export function ScreeningScreen() {
  const queue = useMemo(() => allApplications().filter((a) => a.stage === "CV screening" && a.status === "Awaiting feedback"), [])
  const mine = queue.slice(0, 8)
  const [selectedId, setSelectedId] = useState(mine[0]?.id)
  const [verdict, setVerdict] = useState("")
  const [done, setDone] = useState<string[]>([])
  const a = mine.find((x) => x.id === selectedId) ?? mine[0]

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
      <Panel title="Assigned to you" action={<Badge variant="secondary" size="lg" className="ait-data">{mine.length - done.length} of {count(queue.length)}</Badge>}>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {mine.map((x) => (
            <li key={x.id}>
              <button type="button" onClick={() => { setSelectedId(x.id); setVerdict("") }} aria-current={x.id === a.id}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left ${x.id === a.id ? "bg-secondary text-secondary-foreground" : "hover:bg-primary/[0.06]"}`}>
                <span className="min-w-0"><span className="block truncate">{x.candidate}</span><span className="text-muted-foreground block truncate text-xs font-normal" style={{ fontFamily: "var(--font-sans)" }}>{x.need.title}</span></span>
                {done.includes(x.id) ? <StatusChip tone="success">Done</StatusChip> : <Data className="text-muted-foreground shrink-0">{x.daysInStage} d</Data>}
              </button>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground m-0 text-xs">Screening is shared between Engineering and the portfolios, as a rotating role or an allocation across the week.</p>
      </Panel>

      {/* key: the forms below start fresh for each application */}
      <div key={a.id} className="flex min-w-0 flex-col gap-4">
        <div>
          <h1 className="m-0 text-[22px] leading-7">{a.candidate}</h1>
          <div className="text-muted-foreground">{a.need.title} · <Data>{a.need.id}</Data> · <Data>{a.id}</Data> · source: {submittedBy(a) ?? a.source}</div>
        </div>
        <div className="bg-muted text-muted-foreground flex h-32 items-center justify-center rounded-xl border border-dashed">CV preview</div>
        <CandidateInformation a={a} />
        <PossibleDuplicates a={a} />
        <Panel title="Your feedback">
          <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
            <legend className="text-muted-foreground mb-2 p-0 text-xs">Standardized criteria · {a.profile}</legend>
            {CRITERIA.map((c, i) => (
              <div key={c} className="flex items-center gap-3"><Checkbox id={`c${i}`} /><Label htmlFor={`c${i}`} className="font-normal" style={{ fontFamily: "var(--font-sans)" }}>{c}</Label></div>
            ))}
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-[220px_minmax(0,1fr)]">
            <Field id="verdict" label="Recommendation">
              <Select value={verdict} onValueChange={setVerdict}>
                <SelectTrigger id="verdict" className="!h-10 w-full"><SelectValue placeholder="Choose" /></SelectTrigger>
                <SelectContent><SelectItem value="Advance">Advance</SelectItem><SelectItem value="Decline">Decline</SelectItem></SelectContent>
              </Select>
            </Field>
            <Field id="comment" label="Comment"><Textarea id="comment" rows={3} placeholder="What should the Recruitment Cell know?" /></Field>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button disabled={!verdict || done.includes(a.id)} onClick={() => setDone((d) => [...d, a.id])}>Submit screening</Button>
            <span className="text-muted-foreground text-xs">Your feedback is used to pre-generate the response. The Recruitment Cell reviews and sends it.</span>
          </div>
        </Panel>
      </div>
    </div>
  )
}
