import { useState } from "react"
import { ChipSet, DataList, FilterChip, List, ListItem, StatusChip, StepTrack, StepTrackLegend, Subheader, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TextField } from "@aitoolbox/react"
import { CHANGES, ROLES, STAGES, type Change, type StageId } from "@/data"
import { ChangeStatus, Data, Decision, Sec, SourceLink, Wide, useTrack } from "@/app/ui"
import { actions, gateOpen, stageOf, useStore, visibleChanges } from "@/store"

function Row({ c }: { c: Change }) {
  const track = useTrack(c)
  return (
    <ListItem onClick={() => actions.open({ kind: "change", id: c.id })} title={c.title}
      supporting={<><Data>{c.id}</Data> · {c.app} · {c.domain}</>} meta={<ChangeStatus c={c} />}
      trailing={<StepTrack steps={track} size="compact" label={`Stages of ${c.id}`} />} />
  )
}

const FILTERS = ["All", "Waiting for a decision", "Stopped", "Released"] as const
export function ChangesScreen() {
  const s = useStore(), [f, setF] = useState<(typeof FILTERS)[number]>("All")
  const all = visibleChanges(s)
  const list = all.filter((c) => f === "All" || (f === "Released" ? stageOf(s, c) >= 5 : f === "Stopped" ? !!c.failed : gateOpen(s, c)))
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ChipSet label="Filter changes">
          {FILTERS.map((x) => <FilterChip key={x} selected={f === x} onSelectedChange={() => setF(x)}>{x}</FilterChip>)}
        </ChipSet>
        <StepTrackLegend />
      </div>
      <List label="Changes">{list.map((c) => <Row key={c.id} c={c} />)}</List>
      {!list.length && <p className="type-body-medium text-on-surface-variant">No change matches this filter in {s.domain === "all" ? "your domains" : s.domain}.</p>}
    </div>
  )
}

export function ChangeScreen({ id }: { id: string }) {
  const s = useStore(), c = CHANGES.find((x) => x.id === id)!, track = useTrack(c), at = Math.min(stageOf(s, c), 4)
  const [sel, setSel] = useState<StageId>(STAGES[at].id)
  const [answer, setAnswer] = useState("")
  const stage = STAGES.find((x) => x.id === sel)!, step = track.find((x) => x.id === sel)!
  const ev = c.evidence.filter((e) => e.stage === sel)
  const from = s.tab === "work" ? "My work" : s.tab === "evidence" ? "Evidence" : "Changes"
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Subheader backLabel={`Back to ${from}`} onBack={() => actions.open(null)} title={c.title} status={<ChangeStatus c={c} />} context={<><Data>{c.id}</Data> · {c.app} · {c.source}</>} />
      {c.gate && (gateOpen(s, c) || s.decided[c.id]) && (
        <Decision id={c.id} question={c.gate.question} detail={c.gate.detail} yes={c.gate.yes} no={c.gate.no} mine={s.role === c.gate.role} who={ROLES[c.gate.role].name}>
          {c.gate.stage === "frame" && s.role === c.gate.role && <TextField label="Your answer" multiline value={answer} onChange={(e) => setAnswer(e.target.value)} helper="The answer is added to the ticket and to the knowledge base as a rule to validate." labelBackground="var(--md-sys-color-primary-container)" />}
        </Decision>
      )}
      <Sec title="Journey" note="Select a stage to see who did it, with what context, and the evidence it left.">
        <StepTrack steps={track} label={`Stages of ${c.id}`} selected={sel} onSelect={(x) => setSel(x as StageId)} />
      </Sec>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 expanded:grid-cols-2">
        <Sec title={`${stage.label} · ${stage.out}`}>
          <DataList items={[
            { label: "Status", value: step.description },
            { label: "Done by", value: step.actor === "agent" ? "Agent, within the approved scope" : ROLES[stage.role].name },
            { label: "Approved by", value: step.approved ? ROLES[stage.role].name : "Not yet" },
            { label: "Service", value: stage.service },
          ]} />
        </Sec>
        <Sec title="Context given to the agent" note="Governed knowledge only: every line has a source and a version.">
          <List label="Context">{c.context.map((x) => <ListItem key={x} title={x} />)}</List>
        </Sec>
      </div>
      <Sec title={`Evidence of ${stage.label}`}>
        {ev.length ? (
          <Wide>
            <Table>
              <TableHeader><TableRow><TableHead>Evidence</TableHead><TableHead>Knowledge object</TableHead><TableHead>State</TableHead><TableHead>Source</TableHead></TableRow></TableHeader>
              <TableBody>
                {ev.map((e) => (
                  <TableRow key={e.name}>
                    <TableCell>{e.name}</TableCell><TableCell>{e.object}</TableCell>
                    <TableCell><StatusChip state={e.state === "present" ? "success" : e.state === "waiting" ? "warning" : "error"}>{e.state === "present" ? "Present" : e.state === "waiting" ? "Waits for approval" : "Missing"}</StatusChip></TableCell>
                    <TableCell><SourceLink href={e.link} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Wide>
        ) : <p className="type-body-medium text-on-surface-variant">No evidence yet for this stage.</p>}
      </Sec>
      <Sec title="History">
        <List label="History">
          {c.history.map(([when, what, who]) => <ListItem key={when + what} title={what} supporting={when} meta={<StatusChip state="unknown">{who === "agent" ? "Agent" : who === "person" ? "Person" : "System"}</StatusChip>} />)}
        </List>
      </Sec>
    </div>
  )
}
