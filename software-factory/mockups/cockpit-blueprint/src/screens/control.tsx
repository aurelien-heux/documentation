import { Banner, Button, DataList, StatTile, StatusChip, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, snackbar } from "@aitoolbox/react"
import { AGENTS, CHANGES, DOMAINS, KPIS, OPS_MEASURES, STAGES } from "@/data"
import { Data, Sec, Wide } from "@/app/ui"
import { actions, stageOf, useStore, visibleChanges } from "@/store"

export function ValueScreen() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Banner state="info" title="North star (proposed)">Reduce time and effort to deliver a trusted, business-valued IT change, without degrading quality or control. Throughput is never read alone.</Banner>
      <Sec title="Outcomes" note="Pilot cohort, same change classes as the baseline. Scale only when the evidence supports it.">
        <div className="grid grid-cols-1 gap-3 medium:grid-cols-2 expanded:grid-cols-3">
          {KPIS.map((k) => (
            <StatTile key={k.o} label={`${k.o} ${k.name}`} value={k.value} unit={k.unit}
              status={k.baseline === "To establish" ? <StatusChip state="warning">Baseline to establish</StatusChip> : undefined}
              note={<>{k.kpi}. {k.baseline === "To establish" ? "" : `Baseline: ${k.baseline}. `}{k.p}.<br />Evidence: {k.evidence}.</>} />
          ))}
        </div>
      </Sec>
      <Sec title="Product operational measures">
        <DataList items={OPS_MEASURES.map(([l, v, n]) => ({ label: l, value: <><Data>{v}</Data> {n}</> }))} />
      </Sec>
    </div>
  )
}

const STOPS: [string, string, string][] = [
  ["global", "Everything", "Every agent, every domain"],
  ...DOMAINS.map((d): [string, string, string] => [`domain-${d}`, `Domain · ${d}`, "Every agent on the applications of the domain"]),
  ["flow-build", "Flow · Build", "Code generation and change preparation, everywhere"],
  ["flow-release", "Flow · Release", "Progressive releases, everywhere"],
]

export function AgentsScreen() {
  const s = useStore(), canStop = ["ops", "risk", "factory"].includes(s.role)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {s.rerouted
        ? <Banner state="warning" title="Model gateway degraded since 09:20" action={s.role === "ops" && !s.decided["T-OPS-1"] ? <Button variant="ghost" size="sm" onClick={() => actions.open({ kind: "task", id: "T-OPS-1" }, "work")}>Open the decision</Button> : undefined}>Agent-dependent steps of 3 changes are rerouted to their human owners. Nothing is blocked.</Banner>
        : <Banner state="success" title="Agent work resumed">The gateway is still slow: steps may take longer.</Banner>}
      <Sec title="Agents" note="Each agent has its own identity and token; every decision is logged with its rationale. A new version is released only if it scores at least as well on the task bank.">
        <Wide>
          <Table>
            <TableHeader><TableRow><TableHead>Agent</TableHead><TableHead>Service</TableHead><TableHead>Identity</TableHead><TableHead>Version</TableHead><TableHead>Task-bank score</TableHead><TableHead>Candidate</TableHead></TableRow></TableHeader>
            <TableBody>
              {AGENTS.map((a) => {
                const d = s.decided[a.id === "code" ? "T-FAC-1" : "T-FAC-2"]
                return (
                  <TableRow key={a.id}>
                    <TableCell>{a.name}</TableCell><TableCell>{a.service}</TableCell><TableCell><Data>{a.identity}</Data></TableCell><TableCell><Data>{a.version}</Data></TableCell>
                    <TableCell><Data>{a.score.toFixed(1)}</Data> <span className="type-body-small text-on-surface-variant">was {a.previous.toFixed(1)}</span></TableCell>
                    <TableCell>{!a.candidate ? "—" : d ? <StatusChip state="unknown">Decided</StatusChip> : a.candidate.score >= a.score
                      ? <StatusChip state="success">{a.candidate.version} scores {a.candidate.score.toFixed(1)}</StatusChip>
                      : <StatusChip state="error">{a.candidate.version} blocked at {a.candidate.score.toFixed(1)}</StatusChip>}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </Wide>
      </Sec>
      <Sec title="Stops" note={canStop ? "A stop takes effect at once: running steps finish in their sandbox and are handed to their human owner." : "Operations, Risk & Compliance and the Factory team can switch a stop."}>
        <div className="grid gap-px overflow-hidden rounded-lg border border-outline-variant bg-outline-variant">
          {STOPS.map(([id, name, what]) => (
            <label key={id} className="flex items-center justify-between gap-4 bg-surface p-3">
              <span className="grid"><span className="font-ui type-label-large text-on-surface">{name}</span><span className="type-body-small text-on-surface-variant">{what}</span></span>
              <span className="flex items-center gap-3">
                {s.stops[id] && <StatusChip state="error">Stopped</StatusChip>}
                <Switch checked={!!s.stops[id]} disabled={!canStop} aria-label={`Stop agents: ${name}`} onCheckedChange={(on) => { actions.stop(id, on); snackbar(on ? `Agents stopped: ${name}.` : `Agents resumed: ${name}.`) }} />
              </span>
            </label>
          ))}
        </div>
      </Sec>
    </div>
  )
}

export function EvidenceScreen() {
  const s = useStore(), list = visibleChanges(s)
  const rows = list.map((c) => ({ c, have: c.evidence.filter((e) => e.state === "present").length, all: c.evidence.length, missing: c.evidence.filter((e) => e.state === "missing").length }))
  const released = rows.filter((r) => stageOf(s, r.c) >= 5), complete = released.filter((r) => r.have === r.all).length
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid grid-cols-2 gap-3 expanded:grid-cols-4">
        <StatTile label="Released with complete evidence" value={`${complete} of ${released.length}`} note="Mandatory evidence and required approvals" />
        <StatTile label="Changes with missing evidence" value={rows.filter((r) => r.missing).length} note="Blocks the release gate" />
        <StatTile label="Agents in the register" value={AGENTS.length} note="EU AI Act register, kept from the agent catalogue" />
        <StatTile label="Unsafe action attempts" value="0" note="This month, all agents" />
      </div>
      <Sec title="Evidence per change" note="Collected by the workflow as the change moves. Nothing is declared by hand.">
        <Wide>
          <Table>
            <TableHeader><TableRow><TableHead>Change</TableHead><TableHead>Stage</TableHead><TableHead>Evidence</TableHead><TableHead>State</TableHead></TableRow></TableHeader>
            <TableBody>
              {rows.map(({ c, have, all, missing }) => (
                <TableRow key={c.id}>
                  <TableCell><Button variant="link" size="sm" className="h-auto justify-start whitespace-normal text-left" onClick={() => actions.open({ kind: "change", id: c.id })}><Data>{c.id}</Data>&nbsp;{c.title}</Button></TableCell>
                  <TableCell>{stageOf(s, c) >= 5 ? "Released" : STAGES[stageOf(s, c)].label}</TableCell>
                  <TableCell><Data>{have} of {all}</Data></TableCell>
                  <TableCell>{missing ? <StatusChip state="error">{missing} missing</StatusChip> : have === all ? <StatusChip state="success">Complete</StatusChip> : <StatusChip state="warning">Waits for approval</StatusChip>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Wide>
      </Sec>
      <Sec title="Agent register">
        <Wide>
          <Table>
            <TableHeader><TableRow><TableHead>Agent</TableHead><TableHead>Purpose</TableHead><TableHead>Risk class</TableHead><TableHead>Human oversight</TableHead></TableRow></TableHeader>
            <TableBody>{AGENTS.map((a) => <TableRow key={a.id}><TableCell>{a.name}</TableCell><TableCell>{a.service}</TableCell><TableCell>{a.act}</TableCell><TableCell>Review gate before every effect</TableCell></TableRow>)}</TableBody>
          </Table>
        </Wide>
      </Sec>
    </div>
  )
}
