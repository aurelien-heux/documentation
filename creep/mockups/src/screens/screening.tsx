import { useMemo, useState } from "react"

import { Badge } from "@/components/reui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Data, Panel, StatusChip, count } from "@/app/ui"
import { allApplications } from "@/lib/data"

const CRITERIA = ["Core competencies match the need", "Seniority matches the need", "Relevant project experience", "Availability fits the timing"]

/** The screener's workbench (engineers and portfolio members): a short list on the left, one CV and its feedback on the right. */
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

      <div className="flex min-w-0 flex-col gap-4">
        <div>
          <h1 className="m-0 text-[22px] leading-7">{a.candidate}</h1>
          <div className="text-muted-foreground">{a.need.title} · <Data>{a.need.id}</Data> · {a.contract} · source: {a.source}</div>
        </div>
        <div className="bg-muted text-muted-foreground flex h-40 items-center justify-center rounded-xl border border-dashed">CV preview</div>
        <Panel title="Your feedback">
          <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
            <legend className="text-muted-foreground mb-2 p-0 text-xs">Standardized criteria · {a.profile}</legend>
            {CRITERIA.map((c, i) => (
              <div key={c} className="flex items-center gap-3"><Checkbox id={`c${i}`} /><Label htmlFor={`c${i}`} className="font-normal" style={{ fontFamily: "var(--font-sans)" }}>{c}</Label></div>
            ))}
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-[220px_minmax(0,1fr)]">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="verdict">Recommendation</Label>
              <Select value={verdict} onValueChange={setVerdict}>
                <SelectTrigger id="verdict" className="w-full"><SelectValue placeholder="Choose" /></SelectTrigger>
                <SelectContent><SelectItem value="Advance">Advance</SelectItem><SelectItem value="Decline">Decline</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5"><Label htmlFor="comment">Comment</Label><Textarea id="comment" rows={3} placeholder="What should the Recruitment Cell know?" /></div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button disabled={!verdict || done.includes(a.id)} onClick={() => setDone((d) => [...d, a.id])}>Submit feedback</Button>
            <span className="text-muted-foreground text-xs">Your feedback is used to pre-generate the response. The Recruitment Cell reviews and sends it.</span>
          </div>
        </Panel>
      </div>
    </div>
  )
}
