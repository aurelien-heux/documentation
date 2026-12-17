import { Banner, Button, DataList, List, ListItem, StatTile, StatusChip, StepTrack, Subheader, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, type TrackStep } from "@aitoolbox/react"
import { CLASS_GATES, GATES, ITEMS, PLATEAUS, PROGRAM, ROLES, STEPS, TASKS, WAGONS, WAGON_STEPS, type ChangeClass } from "@/data"
import { Data, ItemStatus, Sec, SourceLink, Wide } from "@/app/ui"
import { actions, stepOf, useStore, visibleItems } from "@/store"

const Waiting = ({ tab }: { tab: string }) => {
  const s = useStore(), list = TASKS.filter((t) => t.tab === tab && !s.decided[t.id] && (s.domain === "all" || s.domain === t.domain))
  if (!list.length) return null
  return (
    <Sec title="Waiting for a decision">
      <List label="Decisions waiting">{list.map((t) => <ListItem key={t.id} title={t.title} supporting={t.role === s.role ? "Waits for you" : `Waits for ${ROLES[t.role].name}`} onClick={() => actions.open({ kind: "task", id: t.id })} />)}</List>
    </Sec>
  )
}
export { Waiting }

const wagonChip = (at: number) => at >= 5 ? <StatusChip state="success">Released</StatusChip> : at === 4 ? <StatusChip state="warning">Waits for the release</StatusChip> : at === 3 ? <StatusChip state="warning">Waits for G4</StatusChip> : <StatusChip state="info">{WAGON_STEPS[at]}</StatusChip>

export function WagonsScreen() {
  const s = useStore(), list = WAGONS.filter((w) => s.domain === "all" || s.domain === w.domain)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Waiting tab="wagons" />
      <Sec title="Wagons" note="Each domain decides its own release rhythm. The wagon agent runs the checks in integration; business UAT, G4 and the release each need a person.">
        <List label="Wagons">
          {list.map((w) => <ListItem key={w.id} onClick={() => actions.open({ kind: "wagon", id: w.id })} title={<><Data>{w.id}</Data> · {w.date}</>} supporting={`${w.domain} · ${w.items.length + w.more} items`} meta={wagonChip(w.at)} />)}
        </List>
        {!list.length && <p className="type-body-medium text-on-surface-variant">No wagon yet: this domain is on the Intake only until its knowledge base passes the six checks.</p>}
      </Sec>
      <Sec title="Critical incidents" note="A critical bug is fixed in production within 24 working hours. The fast-track G4 is decided in working hours only; outside them the fix is prepared and waits.">
        <List label="Incidents">{visibleItems(s).filter((i) => i.type === "Incident").map((i) => <ListItem key={i.id} title={i.title} supporting={<><Data>{i.id}</Data> · {i.app}</>} meta={<ItemStatus i={i} />} onClick={() => actions.open({ kind: "item", id: i.id })} />)}</List>
      </Sec>
    </div>
  )
}

export function WagonScreen({ id }: { id: string }) {
  const s = useStore(), w = WAGONS.find((x) => x.id === id)!
  const steps: TrackStep[] = WAGON_STEPS.map((label, n) => ({ id: String(n), label, state: n < w.at ? "done" : n === w.at ? "current" : "todo", actor: n <= 1 ? "agent" : "person", approved: n < w.at && n > 1, description: n === 1 ? "The last step an agent can run alone" : n === 3 ? "Domain architect; Architecture Board if structural" : n === 4 ? "Domain delegate, with change management" : undefined }))
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Subheader backLabel="Back to Wagons" onBack={() => actions.open(null)} title={`Wagon ${w.id}`} status={wagonChip(w.at)} context={<>{w.domain} · {w.date} · {w.items.length + w.more} items</>} />
      <Waiting tab="wagons" />
      <Sec title="From content to production"><StepTrack steps={steps} label={`Steps of wagon ${w.id}`} /></Sec>
      <Sec title="Checks in integration" note="Until a check exists, the wagon report says “not checked”.">
        <Wide>
          <Table>
            <TableHeader><TableRow><TableHead>Check</TableHead><TableHead>Result</TableHead><TableHead>Detail</TableHead></TableRow></TableHeader>
            <TableBody>{w.checks.map(([c, r, d]) => <TableRow key={c}><TableCell>{c}</TableCell><TableCell><StatusChip state={r === "Pass" ? "success" : "unknown"}>{r}</StatusChip></TableCell><TableCell>{d}</TableCell></TableRow>)}</TableBody>
          </Table>
        </Wide>
      </Sec>
      <Sec title="Content">
        <List label="Items of the wagon">
          {w.items.map((x) => { const i = ITEMS.find((y) => y.id === x)!; return <ListItem key={x} title={i.title} supporting={<><Data>{i.id}</Data> · {i.type}</>} meta={stepOf(s, i) > 5 ? <StatusChip state="success">G4 compliant</StatusChip> : <StatusChip state="warning">G4 to decide</StatusChip>} onClick={() => actions.open({ kind: "item", id: x })} /> })}
        </List>
        <p className="type-body-small text-on-surface-variant">And {w.more} other items, not detailed in this mockup.</p>
      </Sec>
    </div>
  )
}

export function ProgramsScreen() {
  const s = useStore(), p = PROGRAM
  const at = p.at + (s.decided["T-P-EPICS"] === "yes" ? 1 : 0) + (s.decided["T-P-EPICS"] === "yes" && s.decided["T-P-G1"] === "yes" ? 2 : 0)
  const who = ["Program manager", "Business sponsor and program manager", "Lead BA of each domain", "Program manager", "Program manager and lead BAs, together", "Architecture Board", "Automatic after G1"]
  const steps: TrackStep[] = p.steps.map(([id, label], n) => ({ id, label, state: n < at ? "done" : n === at ? "current" : "todo", actor: n === 6 ? "agent" : "person", approved: n < at, description: `Decides: ${who[n]}` }))
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid gap-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h2 className="font-ui type-title-medium text-on-surface">{p.name}</h2>{at >= 7 ? <StatusChip state="success">Epics handed off</StatusChip> : <StatusChip state="info">Framing · pilot</StatusChip>}</div>
        <p className="type-body-small text-on-surface-variant">Pilot program · sponsor: {p.sponsor} · framing started 30 November</p>
      </div>
      <Waiting tab="programs" />
      <Sec title="From a business intention to agreed epics" note="The framing agent drafts each step and cites its sources; a person decides each one."><StepTrack steps={steps} label="Framing steps" /></Sec>
      <div className="grid grid-cols-2 gap-3 expanded:grid-cols-4">
        <StatTile label="Framing time" value="17" unit="days" note="From the captured intention; epics not agreed yet" />
        <StatTile label="Scope stability" value="—" note="Epics unchanged since the handoff. Starts at the handoff" />
        <StatTile label="Date confidence" value="—" note="MVPs whose forecast meets the target" status={<StatusChip state="unknown">From Q2</StatusChip>} />
        <StatTile label="Budget against progress" value="—" note="Budget spent, next to epics delivered" status={<StatusChip state="unknown">From Q2</StatusChip>} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 expanded:grid-cols-2">
        <Sec title="Brief">
          <DataList items={[
            { label: "Outcomes", value: <ul className="grid gap-1">{p.brief.outcomes.map((x) => <li key={x}>{x}</li>)}</ul> },
            { label: "Out of scope", value: p.brief.out },
            { label: "Open questions", value: <ul className="grid gap-1">{p.brief.open.map((x) => <li key={x}>{x}</li>)}</ul> },
          ]} />
          <div className="grid">{p.sources.map((x) => <SourceLink key={x} href={x} />)}</div>
        </Sec>
        <Sec title="Impacts on domains" note="Only Credit Analysis & Decision has a finished knowledge base; the other domains assess their impacts by hand.">
          <Wide><Table>
            <TableHeader><TableRow><TableHead>Application</TableHead><TableHead>Domain</TableHead><TableHead>Impact</TableHead></TableRow></TableHeader>
            <TableBody>{p.impacts.map(([a, d, i]) => <TableRow key={a}><TableCell>{a}</TableCell><TableCell>{d}</TableCell><TableCell>{i}</TableCell></TableRow>)}</TableBody>
          </Table></Wide>
        </Sec>
      </div>
      <Sec title="Draft epics and MVPs" note="At the handoff each epic carries its outcome, one owning domain, its scope, its sources, a size range, a target MVP, its dependencies and its change class.">
        <Wide><Table>
          <TableHeader><TableRow><TableHead>Epic</TableHead><TableHead>Domain</TableHead><TableHead>Size range</TableHead><TableHead>MVP</TableHead><TableHead>Depends on</TableHead><TableHead>Change class</TableHead></TableRow></TableHeader>
          <TableBody>{p.epics.map(([id, n, d, size, mvp, dep, cls]) => <TableRow key={id}><TableCell><Data>{id}</Data> {n}</TableCell><TableCell>{d}</TableCell><TableCell>{size}</TableCell><TableCell>{mvp}</TableCell><TableCell>{dep}</TableCell><TableCell>{cls}</TableCell></TableRow>)}</TableBody>
        </Table></Wide>
      </Sec>
      <Sec title="Timeline" note="People set the target dates. The forecast needs about eight weeks of history per domain; before that, only the wagon dates are shown.">
        <DataList items={p.mvps.map(([m, t, f]) => ({ label: m, value: <>{t} <span className="text-on-surface-variant">· {f}</span></> }))} />
      </Sec>
    </div>
  )
}

export function ChangesScreen() {
  const s = useStore(), list = visibleItems(s)
  const next = (cls: ChangeClass, at: number, type: string) => at >= 6 ? "All gates passed" : type === "Incident" ? "Fast-track G4" : at >= 5 ? "G4" : cls === "Simplification" ? (at < 2 ? "Definition of Ready" : "G4") : cls === "Feature within target" ? (at < 3 ? "G3" : "G4") : cls === "Incremental" ? (at < 3 ? "G2" : "G4") : "G1"
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Banner state="info" title="Proposed screen">Changes and plateaus (CI07) is a proposal in the architecture document. It answers the domain architect: which class, which gate, which plateau?</Banner>
      <Waiting tab="changes" />
      <div className="grid grid-cols-1 gap-3 medium:grid-cols-3">
        {PLATEAUS.map((p) => <StatTile key={p.id} label={p.id} value={p.date} note={p.what} status={p.id === "PL-SF1" ? <StatusChip state="info">Current target</StatusChip> : undefined} />)}
      </div>
      <Sec title="Changes" note="The class of a change decides its gates.">
        <Wide><Table>
          <TableHeader><TableRow><TableHead>Change</TableHead><TableHead>Class</TableHead><TableHead>Gates of the class</TableHead><TableHead>Next gate</TableHead><TableHead>Plateau</TableHead></TableRow></TableHeader>
          <TableBody>
            {list.map((i) => (
              <TableRow key={i.id}>
                <TableCell><Button variant="link" size="sm" className="h-auto justify-start whitespace-normal text-left" onClick={() => actions.open({ kind: "item", id: i.id })}><Data>{i.id}</Data>&nbsp;{i.title}</Button></TableCell>
                <TableCell>{i.cls}{i.structural && <> <StatusChip state="warning">Structural</StatusChip></>}</TableCell>
                <TableCell>{i.type === "Incident" ? "Fast-track G4" : CLASS_GATES[i.cls]}</TableCell>
                <TableCell>{next(i.cls, stepOf(s, i), i.type)}</TableCell><TableCell><Data>{i.plateau}</Data></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table></Wide>
      </Sec>
      <Sec title="Gates">
        <Wide><Table>
          <TableHeader><TableRow><TableHead>Gate</TableHead><TableHead>ADM phase</TableHead><TableHead>TOGAF meaning</TableHead><TableHead>Who decides</TableHead></TableRow></TableHeader>
          <TableBody>{GATES.map(([g, p, m, w]) => <TableRow key={g}><TableCell><Data>{g}</Data></TableCell><TableCell>{p}</TableCell><TableCell>{m}</TableCell><TableCell>{w}</TableCell></TableRow>)}</TableBody>
        </Table></Wide>
      </Sec>
    </div>
  )
}
