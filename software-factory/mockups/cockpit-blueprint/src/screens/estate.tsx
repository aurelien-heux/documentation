import { Button, DataList, LevelMeter, List, ListItem, QuadrantChart, StatTile, StatusChip, StepTrack, Subheader, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, type TrackStep } from "@aitoolbox/react"
import { APPS, COVERAGE, DOMAINS, ONBOARDING, QUADRANT, ROLES, SOURCES, TASKS, WAVES, autonomy, scope, type App } from "@/data"
import { Data, Sec, Wide } from "@/app/ui"
import { actions, useStore } from "@/store"

const apps = (d: string) => APPS.filter((a) => d === "all" || a.domain === d)
const pct = (n: number, of: number) => (of ? Math.round((n / of) * 100) : 0)
const onboarded = (a: App) => a.onboarding >= 5

function OnboardingChip({ a }: { a: App }) {
  return onboarded(a) ? <StatusChip state="success">Onboarded</StatusChip> : a.onboarding === 0 ? <StatusChip state="warning">At the gate</StatusChip> : <StatusChip state="info">{ONBOARDING[a.onboarding]}</StatusChip>
}

export function AppsScreen() {
  const s = useStore(), list = apps(s.domain)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid grid-cols-2 gap-3 expanded:grid-cols-4">
        <StatTile label="Applications" value={list.length} note={`${list.filter(onboarded).length} onboarded`} />
        <StatTile label="At the onboarding gate" value={list.filter((a) => a.onboarding === 0).length} note="Sensitivity, readiness and ceiling to approve" />
        <StatTile label="In the onboarding pipeline" value={list.filter((a) => a.onboarding > 0 && !onboarded(a)).length} note="Bootstrap, automation, hookup, shadow" />
        <StatTile label="Teams migrating" value={list.filter((a) => a.wave != null).length} note="In ordered, traceable waves" />
      </div>
      <Sec title="Applications" note="No agent runs on an application before its onboarding gate is passed. The ceiling caps the autonomy whatever the maturity score.">
        <Wide>
          <Table>
            <TableHeader><TableRow><TableHead>Application</TableHead><TableHead>Domain</TableHead><TableHead>Data sensitivity</TableHead><TableHead>Autonomy ceiling</TableHead><TableHead>Onboarding</TableHead><TableHead>Team migration</TableHead></TableRow></TableHeader>
            <TableBody>
              {list.map((a) => (
                <TableRow key={a.name}>
                  <TableCell><Button variant="link" size="sm" onClick={() => actions.open({ kind: "app", id: a.name })}>{a.name}</Button></TableCell>
                  <TableCell>{a.domain}</TableCell><TableCell>{a.sensitivity}</TableCell><TableCell><Data>{a.ceiling} / 4</Data></TableCell>
                  <TableCell><OnboardingChip a={a} /></TableCell>
                  <TableCell>{a.wave == null ? "—" : `Wave ${a.wave} of 3 done`}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Wide>
      </Sec>
    </div>
  )
}

export function AppScreen({ name }: { name: string }) {
  const s = useStore(), a = APPS.find((x) => x.name === name)!
  const steps: TrackStep[] = ONBOARDING.map((label, i) => ({ id: String(i), label, state: i < a.onboarding ? "done" : i === a.onboarding ? "current" : "todo", actor: i === 0 ? "person" : "agent", approved: i < a.onboarding, description: i === 0 ? "Classify data sensitivity, score readiness, approve the autonomy ceiling" : "Automated and measured, once the gate is passed" }))
  const waves: TrackStep[] = WAVES.map((label, i) => ({ id: String(i), label, state: i < (a.wave ?? 0) ? "done" : i === (a.wave ?? 0) ? "current" : "todo", actor: "person", approved: i < (a.wave ?? 0) }))
  const waiting = TASKS.filter((t) => t.ref === a.name && !s.decided[t.id])
  const au = autonomy(a), sc = scope(a)
  const back = s.tab === "maturity" ? "Maturity" : "Applications"
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Subheader backLabel={`Back to ${back}`} onBack={() => actions.open(null)} title={a.name} status={<OnboardingChip a={a} />} context={<>{a.domain} · {a.repos} repositories · {a.sensitivity}</>} />
      {waiting.length > 0 && (
        <Sec title="Waiting for a decision">
          <List label="Decisions about this application">{waiting.map((t) => <ListItem key={t.id} title={t.title} supporting={t.role === s.role ? "Waits for you" : `Waits for ${ROLES[t.role].name}`} onClick={() => actions.open({ kind: "task", id: t.id })} />)}</List>
        </Sec>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 expanded:grid-cols-2">
        <Sec title="AI SDLC maturity" note="Autonomy = the weaker of Delivery and Governance. Scope = the weaker of Context and Specification. Scored from collected signals, never declared.">
          <div className="grid gap-2 rounded-lg border border-outline-variant p-4">
            <LevelMeter label="D" value={a.d} blocking={a.d < a.g} /><LevelMeter label="G" value={a.g} blocking={a.g < a.d} />
            <LevelMeter label="C" value={a.c} blocking={a.c < a.s} /><LevelMeter label="S" value={a.s} blocking={a.s < a.c} />
          </div>
          <DataList items={[
            { label: "Autonomy", value: <><Data>{au} / 4</Data> · capped at {a.ceiling} by the onboarding gate</> },
            { label: "Scope", value: <Data>{sc} / 4</Data> },
            { label: "Position", value: QUADRANT(a) },
            { label: "Next unlocker", value: a.g <= a.d ? "Governance: policy checks as code on every pull request" : "Delivery: coverage gate on changed lines" },
          ]} />
        </Sec>
        <Sec title="Onboarding" note="One automated, measured workflow after the gate.">
          <StepTrack steps={steps} label={`Onboarding of ${a.name}`} />
          {a.wave != null && <>
            <h4 className="mt-4 font-ui type-title-small text-on-surface">Team scope migration</h4>
            <StepTrack steps={waves} label={`Migration waves of ${a.name}`} />
            <p className="type-body-small text-on-surface-variant">Every person whose scope moves has a tracked transition path and a rehearsed rollback to team-mode handling.</p>
          </>}
        </Sec>
      </div>
    </div>
  )
}

export function MaturityScreen() {
  const s = useStore(), list = apps(s.domain).filter(onboarded)
  const hiA = list.filter((a) => autonomy(a) >= 3).length, hiS = list.filter((a) => scope(a) >= 2).length
  const block = { Delivery: 0, Governance: 0, Context: 0, Specification: 0 }
  list.forEach((a) => { block[a.d <= a.g ? "Delivery" : "Governance"]++; block[a.c <= a.s ? "Context" : "Specification"]++ })
  const top = Object.entries(block).sort((x, y) => y[1] - x[1])[0]
  const repos = list.reduce((n, a) => n + a.repos, 0), allRepos = apps(s.domain).reduce((n, a) => n + a.repos, 0)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid grid-cols-2 gap-3 expanded:grid-cols-4">
        <StatTile label="At autonomy ≥ 3" value={pct(hiA, list.length)} unit="%" note={`${hiA} of ${list.length} scored applications`} />
        <StatTile label="At scope ≥ 2" value={pct(hiS, list.length)} unit="%" note={`${hiS} of ${list.length} scored applications`} />
        <StatTile label="Most frequent blocking axis" value={top[0]} note={`Holds back ${top[1]} of ${list.length} applications`} />
        <StatTile label="Mapping coverage" value={pct(repos, allRepos)} unit="%" note={`${repos} of ${allRepos} repositories scored`} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 expanded:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Sec title="Where the estate stands" note="The target is the top right: autonomous feature delivery, where risk permits.">
          <QuadrantChart label="Applications by autonomy and scope" xLabel="Autonomy" yLabel="Scope" points={list.map((a) => ({ id: a.name, label: a.name, x: autonomy(a), y: scope(a) }))}
            quadrants={["Developer-driven refactoring", "Autonomous feature delivery", "Assisted editing", "Always-on remediation"]} onSelect={(id) => actions.open({ kind: "app", id })} />
        </Sec>
        <Sec title="Per application" note="Worst-of roll-up from its repositories. The axis marked blocking is the one to fund next.">
          <Wide>
            <Table>
              <TableHeader><TableRow><TableHead>Application</TableHead><TableHead>Autonomy</TableHead><TableHead>Scope</TableHead><TableHead>Axes</TableHead></TableRow></TableHeader>
              <TableBody>
                {list.map((a) => (
                  <TableRow key={a.name}>
                    <TableCell><Button variant="link" size="sm" onClick={() => actions.open({ kind: "app", id: a.name })}>{a.name}</Button></TableCell>
                    <TableCell><Data>{autonomy(a)}</Data></TableCell><TableCell><Data>{scope(a)}</Data></TableCell>
                    <TableCell><div className="grid gap-1 py-1"><LevelMeter label="D" value={a.d} blocking={a.d < a.g} /><LevelMeter label="G" value={a.g} blocking={a.g < a.d} /><LevelMeter label="C" value={a.c} blocking={a.c < a.s} /><LevelMeter label="S" value={a.s} blocking={a.s < a.c} /></div></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Wide>
          <p className="type-body-small text-on-surface-variant">{apps(s.domain).length - list.length} applications are not scored yet: they are still being onboarded.</p>
        </Sec>
      </div>
    </div>
  )
}

export function KnowledgeScreen() {
  const s = useStore(), doms = DOMAINS.filter((d) => s.domain === "all" || s.domain === d)
  const queue = TASKS.filter((t) => t.tab === "knowledge" && !s.decided[t.id] && (s.domain === "all" || t.domain === s.domain))
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid grid-cols-1 gap-3 medium:grid-cols-3">
        {doms.map((d) => <StatTile key={d} label={`${d} · baseline coverage`} value={pct(COVERAGE[d].validated, COVERAGE[d].expected)} unit="%" note={`${COVERAGE[d].validated} of ${COVERAGE[d].expected} expected elements validated; ${COVERAGE[d].waiting} wait for an expert`} status={pct(COVERAGE[d].validated, COVERAGE[d].expected) < 60 ? <StatusChip state="warning">Below threshold</StatusChip> : undefined} />)}
      </div>
      {queue.length > 0 && (
        <Sec title="Waiting for an expert" note="The knowledge agent reconciles documents and code; an expert validates before anything joins the baseline.">
          <List label="Validations waiting">{queue.map((t) => <ListItem key={t.id} title={t.title} supporting={t.domain} onClick={() => actions.open({ kind: "task", id: t.id })} />)}</List>
        </Sec>
      )}
      <Sec title="Sources" note="What the knowledge base is built from. Every element keeps its source and version.">
        <Wide>
          <Table>
            <TableHeader><TableRow><TableHead>Source</TableHead><TableHead>Kind</TableHead><TableHead>Ingestion yield</TableHead><TableHead>Last ingested</TableHead><TableHead>Rejected at validation</TableHead></TableRow></TableHeader>
            <TableBody>
              {SOURCES.filter((x) => s.domain === "all" || x.domain === s.domain).map((x) => (
                <TableRow key={x.name}>
                  <TableCell>{x.name}</TableCell><TableCell>{x.kind}</TableCell><TableCell><Data>{x.yield}%</Data></TableCell>
                  <TableCell>{x.fresh} ago {x.fresh.includes("24") && <StatusChip state="warning">Stale</StatusChip>}</TableCell><TableCell><Data>{x.rejected}</Data></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Wide>
      </Sec>
    </div>
  )
}
