import { useState } from "react"
import { Banner, Button, LevelMeter, List, ListItem, RunButton, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, StatTile, StatusChip, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TextField, snackbar } from "@aitoolbox/react"
import { AGENTS, AUDIT, AUTONOMY, CAD, CHECKS, DOMAINS, KB, KPIS, LEVELS, SMALL_CHANGES, SOURCES, TRIALS, WORK_TYPES } from "@/data"
import { Data, Sec, Wide } from "@/app/ui"
import { Waiting } from "@/screens/delivery"
import { actions, useStore } from "@/store"

export function KnowledgeScreen() {
  const s = useStore(), doms = DOMAINS.filter((d) => s.domain === "all" || s.domain === d)
  const ready = doms.filter((d) => KB[d].pass.every(Boolean)).length
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Waiting tab="knowledge" />
      <div className="grid grid-cols-2 gap-3 expanded:grid-cols-4">
        <StatTile label="Domains ready" value={`${ready} of ${doms.length}`} note="A domain is ready when its six checks pass" />
        <StatTile label="Accepted elements" value={doms.reduce((n, d) => n + KB[d].accepted, 0).toLocaleString("en")} note="Each with a source, an owner and a date" />
        <StatTile label="Drafts waiting" value={doms.reduce((n, d) => n + KB[d].drafts, 0)} note="Accepted with each wagon, by a person" />
        <StatTile label="Checkpoint" value="12 February" note="A domain that does not pass stays on the Intake only" />
      </div>
      <Sec title="Readiness by domain" note="Each domain starts with one application, so its knowledge base stays small enough to finish.">
        <Wide><Table>
          <TableHeader><TableRow><TableHead>Domain</TableHead><TableHead>First application</TableHead><TableHead>Six checks</TableHead><TableHead>Accepted</TableHead><TableHead>Drafts</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>
            {doms.map((d) => { const k = KB[d], n = k.pass.filter(Boolean).length; return (
              <TableRow key={d}>
                <TableCell>{d}</TableCell><TableCell>{k.app}</TableCell>
                <TableCell><LevelMeter label="" value={n} max={6} className="[&>span:first-child]:hidden" /></TableCell>
                <TableCell><Data>{k.accepted}</Data></TableCell><TableCell><Data>{k.drafts}</Data></TableCell>
                <TableCell>{n === 6 ? <StatusChip state="success">Ready</StatusChip> : <StatusChip state="warning">Intake only</StatusChip>}</TableCell>
              </TableRow>) })}
          </TableBody>
        </Table></Wide>
      </Sec>
      {s.domain !== "all" && (
        <Sec title={`The six checks · ${s.domain}`}>
          <List label="Readiness checks">{CHECKS.map((c, n) => <ListItem key={c} title={`${n + 1}. ${c}`} meta={KB[s.domain as never as keyof typeof KB].pass[n] ? <StatusChip state="success">Passes</StatusChip> : <StatusChip state="error">Does not pass</StatusChip>} />)}</List>
        </Sec>
      )}
      <Sec title="What each source is trusted for" note="Proposal. When the code and a procedure disagree, the agent reports a conflict and never picks one.">
        <Wide><Table>
          <TableHeader><TableRow><TableHead>Source</TableHead><TableHead>Trusted for</TableHead><TableHead>Limit</TableHead></TableRow></TableHeader>
          <TableBody>{SOURCES.map(([a, b, c]) => <TableRow key={a}><TableCell>{a}</TableCell><TableCell>{b}</TableCell><TableCell>{c}</TableCell></TableRow>)}</TableBody>
        </Table></Wide>
      </Sec>
    </div>
  )
}

export function KpisScreen() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Sec title="Against the baseline of January" note="Credit Analysis & Decision, last four weeks. The definitions are proposals.">
        <div className="grid grid-cols-1 gap-3 medium:grid-cols-2 expanded:grid-cols-3">
          {KPIS.map((k) => <StatTile key={k.name} label={k.name} value={k.value} unit={k.unit} status={k.missing ? <StatusChip state="warning">No baseline</StatusChip> : undefined} note={<>{k.def}.<br />{k.base}.</>} />)}
        </div>
      </Sec>
      <Banner state="warning" title="Cost per item cannot be measured yet">Hours per item are not tracked today. They should be recorded from January, before the savings ledger exists (proposal).</Banner>
    </div>
  )
}

export function AutonomyScreen() {
  const s = useStore()
  const stops: [string, string, string, boolean][] = [
    ["all", "Everything", "Software factory architect", s.role === "sfa"],
    [`domain-${CAD}`, `Domain · ${CAD}`, "Domain delegate", s.role === "delegate" || s.role === "sfa"],
  ]
  const raised = s.decided["T-A-APP"] === "yes"
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Waiting tab="autonomy" />
      <Sec title="Autonomy by application and type of work" note="Every agent starts at A1. Raise: four weeks at 90% agreement; the delegate proposes, the domain architect approves. Lower: one level down after a rollback or a week below 90% (proposal).">
        <Wide><Table>
          <TableHeader><TableRow><TableHead>Application</TableHead>{WORK_TYPES.map((t) => <TableHead key={t}>{t}</TableHead>)}<TableHead>Agreement</TableHead></TableRow></TableHeader>
          <TableBody>
            {AUTONOMY.map((a) => (
              <TableRow key={a.app}>
                <TableCell>{a.app}</TableCell>
                {a.levels.map((l, n) => { const v = raised && a.app === "Exposure Calculator" && n === 1 ? 2 : l; return <TableCell key={n}><LevelMeter label={`A${v}`} value={v} max={3} className="[&>span:last-child]:hidden" /></TableCell> })}
                <TableCell><Data>{a.agreement}%</Data> <span className="type-body-small text-on-surface-variant">over {a.weeks} weeks</span> {a.agreement < 90 && <StatusChip state="warning">Below 90%</StatusChip>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table></Wide>
        <ul className="grid gap-0.5 type-body-small text-on-surface-variant">{LEVELS.map((l) => <li key={l}>{l}</li>)}</ul>
      </Sec>
      <Sec title="Stops" note="The delegate stops the agents of a domain, the software factory architect stops everything, and any user stops the agent on their own ticket, from the item page.">
        <div className="grid gap-px overflow-hidden rounded-lg border border-outline-variant bg-outline-variant">
          {stops.map(([id, name, who, can]) => (
            <label key={id} className="flex items-center justify-between gap-4 bg-surface p-3">
              <span className="grid"><span className="font-ui type-label-large text-on-surface">{name}</span><span className="type-body-small text-on-surface-variant">{who}</span></span>
              <span className="flex items-center gap-3">{s.stops[id] && <StatusChip state="error">Stopped</StatusChip>}
                <Switch checked={!!s.stops[id]} disabled={!can} aria-label={`Stop agents: ${name}`} onCheckedChange={(on) => { actions.stop(id, on); snackbar(on ? `Agents stopped: ${name}. People carry on by hand.` : `Agents resumed: ${name}.`) }} /></span>
            </label>
          ))}
        </div>
      </Sec>
      <Sec title="Agent register" note="No agent merges code, approves a gate or deploys beyond integration. Agents use self-hosted models until security approves calls to Claude from a service.">
        <Wide><Table>
          <TableHeader><TableRow><TableHead>Agent</TableHead><TableHead>What it prepares</TableHead><TableHead>Model</TableHead><TableHead>Identity</TableHead></TableRow></TableHeader>
          <TableBody>{AGENTS.map(([a, b, c, d]) => <TableRow key={a}><TableCell>{a}</TableCell><TableCell>{b}</TableCell><TableCell>{c}</TableCell><TableCell><Data>{d}</Data></TableCell></TableRow>)}</TableBody>
        </Table></Wide>
      </Sec>
      <Sec title="Audit log · today" note="Every agent action and every decision is logged.">
        <List label="Audit log">{AUDIT.map(([t, who, what]) => <ListItem key={t} title={what} supporting={<><Data>{t}</Data> · {who}</>} />)}</List>
      </Sec>
    </div>
  )
}

export function BusinessScreen() {
  const s = useStore(), [type, setType] = useState(SMALL_CHANGES[0][0]), [text, setText] = useState(""), [remark, setRemark] = useState("")
  const t = TRIALS[0], chosen = SMALL_CHANGES.find((x) => x[0] === type)!, lead = s.role === "leadba"
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 expanded:grid-cols-2">
      <Sec title={<>Try it <StatusChip state="unknown">Planned for Q2</StatusChip></>} note="The prototype agent turns the proposed design into a clickable version with sample data. Its code never goes into the product.">
        <div className="grid gap-3 rounded-lg border border-outline-variant p-4">
          <p className="font-ui type-title-small text-on-surface"><Data>{t.id}</Data> {t.title}</p>
          <div><RunButton onClick={() => snackbar("Demo. In the real cockpit this opens the clickable version with sample data.")}>Open the clickable version</RunButton></div>
          <List label="Remarks">
            {t.remarks.map(([id, r]) => (
              <ListItem key={id} title={r} supporting={s.remarks[id] ? `${s.remarks[id][0].toUpperCase()}${s.remarks[id].slice(1)} by the lead BA` : "Waits for the lead BA"}
                trailing={lead && !s.remarks[id] ? <span className="flex gap-1"><Button size="sm" variant="secondary" onClick={() => actions.remark(id, "accepted")}>Accept</Button><Button size="sm" variant="ghost" onClick={() => actions.remark(id, "set aside")}>Set aside</Button></span> : undefined} />
            ))}
          </List>
          {s.role === "business" && <>
            <TextField label="Your remark" multiline value={remark} onChange={(e) => setRemark(e.target.value)} />
            <div><Button variant="secondary" disabled={!remark.trim()} onClick={() => { setRemark(""); snackbar("Remark sent to the lead BA.") }}>Leave a remark</Button></div>
          </>}
          {!lead && s.role !== "business" && <p className="type-body-small text-on-surface-variant">A business user leaves remarks; the lead BA accepts or sets aside each one, then approves the design.</p>}
        </div>
      </Sec>
      <Sec title={<>Ask for a change <StatusChip state="unknown">Later</StatusChip></>} note="Pick a type of small change from the allowed list. The lead BA and the domain architect own this list for their domain.">
        <div className="grid gap-3 rounded-lg border border-outline-variant p-4">
          <Select value={type} onValueChange={setType}>
            <SelectTrigger aria-label="Type of change"><SelectValue>{type}</SelectValue></SelectTrigger>
            <SelectContent>{SMALL_CHANGES.map(([n]) => <SelectItem key={n} value={n}>{n}</SelectItem>)}</SelectContent>
          </Select>
          <p className="type-body-small text-on-surface-variant">Limit: {chosen[1]}.</p>
          <TextField label="What do you need?" multiline value={text} onChange={(e) => setText(e.target.value)} />
          {!chosen[2] && <Banner state="warning" title="Outside the allowed list">This request becomes a normal ticket and follows the full path. You will see it under Items.</Banner>}
          <div><Button disabled={!text.trim()} onClick={() => { actions.ask(`${type}: ${text.trim()}`); setText(""); snackbar(chosen[2] ? "Sent to a BA with its need, design and test prepared." : "Created as a normal ticket.") }}>{chosen[2] ? "Ask for this change" : "Create a normal ticket"}</Button></div>
          {s.asked.length > 0 && <List label="Your requests">{s.asked.map((a, n) => <ListItem key={n} title={a} supporting="After one approval it follows the normal path: build, pull request review, wagon and G4" meta={<StatusChip state="warning">Waits for a BA</StatusChip>} />)}</List>}
        </div>
      </Sec>
    </div>
  )
}
