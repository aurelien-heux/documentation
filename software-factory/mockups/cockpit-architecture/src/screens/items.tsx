import { useState } from "react"
import { Button, ChipSet, DataList, EmptyState, FeatureMark, FilterChip, List, ListItem, StatusChip, StepTrack, StepTrackLegend, Subheader, snackbar } from "@aitoolbox/react"
import { CLASS_GATES, ITEMS, LEVELS, ROLES, STEPS, TABS, TASKS, decider, stepsOf, type Item } from "@/data"
import { Data, Decision, ItemStatus, Sec, SourceLink, useTrack } from "@/app/ui"
import { EvidencePack } from "@/evidence/pack"
import { actions, gateOpen, myActions, stepOf, useStore, visibleItems } from "@/store"

function Row({ i, ask }: { i: Item; ask?: boolean }) {
  const track = useTrack(i)
  return (
    <ListItem onClick={() => actions.open({ kind: "item", id: i.id })} title={ask ? i.question! : i.title}
      supporting={<>{ask && <>{i.title} · </>}<Data>{i.id}</Data> · {i.type} · {i.app}</>}
      meta={ask ? (i.urgent ? <StatusChip state="error">Urgent</StatusChip> : undefined) : <ItemStatus i={i} />}
      trailing={<StepTrack steps={track} size="compact" label={`Steps of ${i.id}`} />} />
  )
}

export function ActionsScreen() {
  const s = useStore(), role = ROLES[s.role], work = myActions(s)
  if (!work.length) {
    const to = role.home === "actions" ? "items" : role.home
    return (
      <EmptyState media={<FeatureMark feature="factory" size={64} />} title={Object.keys(s.decided).length ? "Nothing else waits for you" : `Nothing waits for ${role.name}`}
        action={<Button variant="secondary" onClick={() => actions.tab(to)}>Open {TABS.find((t) => t[0] === to)![1]}</Button>}>
        An agent drafts, a person decides. A decision appears here when a step needs you.
      </EmptyState>
    )
  }
  return (
    <Sec title={`${work.length} ${work.length === 1 ? "decision waits" : "decisions wait"} for you`} note={`As ${role.name}: ${role.job.toLowerCase()}. The agent has prepared each one and cites its sources.`}>
      <List label="Decisions waiting for you">
        {work.map((w) => w.kind === "item" ? <Row key={w.i.id} i={w.i} ask /> : (
          <ListItem key={w.t.id} onClick={() => actions.open({ kind: "task", id: w.t.id })} title={w.t.title}
            supporting={<>{TABS.find((t) => t[0] === w.t.tab)![1]} · {w.t.domain}</>} meta={w.t.urgent ? <StatusChip state="error">Urgent</StatusChip> : undefined} />
        ))}
      </List>
    </Sec>
  )
}

export function TaskScreen({ id }: { id: string }) {
  const s = useStore(), t = TASKS.find((x) => x.id === id)!, section = TABS.find((x) => x[0] === t.tab)![1]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Subheader backLabel="Back to My actions" onBack={() => actions.open(null)} title={t.title}
        status={s.decided[id] ? <StatusChip state="success">Answered</StatusChip> : <StatusChip state="warning">Waits for {ROLES[t.role].name}</StatusChip>}
        context={<>{t.domain} · {section}</>} actions={<Button variant="outline" onClick={() => actions.tab(t.tab)}>Open {section}</Button>} />
      <EvidencePack id={id} />
      <Decision id={id} question={t.title} detail={t.detail} yes={t.yes} no={t.no} mine={s.role === t.role} who={ROLES[t.role].name} />
    </div>
  )
}

const FILTERS = ["All", "Waiting for a decision", "In a wagon", "In production"] as const
export function ItemsScreen() {
  const s = useStore(), [f, setF] = useState<(typeof FILTERS)[number]>("All")
  const list = visibleItems(s).filter((i) => f === "All" || (f === "In production" ? stepOf(s, i) >= 8 : f === "In a wagon" ? !!i.wagon && stepOf(s, i) < 8 : gateOpen(s, i)))
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ChipSet label="Filter items">{FILTERS.map((x) => <FilterChip key={x} selected={f === x} onSelectedChange={() => setF(x)}>{x}</FilterChip>)}</ChipSet>
        <StepTrackLegend />
      </div>
      <List label="Items">{list.map((i) => <Row key={i.id} i={i} />)}</List>
      {!list.length && <p className="type-body-medium text-on-surface-variant">No item matches in {s.domain === "all" ? "the nine domains" : s.domain}.</p>}
    </div>
  )
}

export function ItemScreen({ id }: { id: string }) {
  const s = useStore(), i = ITEMS.find((x) => x.id === id)!, track = useTrack(i), at = Math.min(stepOf(s, i), 7)
  const [sel, setSel] = useState<string>(STEPS[at].id)
  const st = stepsOf(i).find((x) => x.id === sel) ?? stepsOf(i)[0], who = ROLES[decider(i)].name
  const stopped = s.stops[`item-${i.id}`]
  const from = TABS.find((t) => t[0] === s.tab)![1]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Subheader backLabel={`Back to ${from}`} onBack={() => actions.open(null)} title={i.title} status={<ItemStatus i={i} />} context={<><Data>{i.id}</Data> · {i.type} · {i.app} · {i.domain}</>}
        actions={stepOf(s, i) < 8 && i.level > 0 ? <Button variant="outline" onClick={() => { actions.stop(`item-${i.id}`, !stopped); snackbar(stopped ? "The agent resumes on this ticket." : "The agent is stopped on this ticket. People carry on.") }}>{stopped ? "Resume the agent" : "Stop the agent on this ticket"}</Button> : undefined} />
      <EvidencePack id={i.id} />
      {i.question && (
        <Decision id={i.id} question={i.question} detail={i.prepared} yes={i.yes!} no={i.no!} mine={s.role === decider(i)} who={who}>
          <div className="grid gap-0.5"><p className="font-ui type-label-large">Sources cited by the agent</p>{i.sources.map((x) => <SourceLink key={x} href={x} />)}</div>
        </Decision>
      )}
      <Sec title="Steps" note="Select a step to see what the agent prepares and who decides.">
        <StepTrack steps={track} label={`Steps of ${i.id}`} selected={sel} onSelect={setSel} />
      </Sec>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 expanded:grid-cols-2">
        <Sec title={`${st.id} ${st.name}`}>
          <DataList items={[
            { label: "Agent prepares", value: i.level === 0 ? "Nothing: people only on this application" : st.prepares },
            { label: "Who decides", value: st.n === 3 ? "Developer takes over after three failed attempts" : ROLES[decider(i, st.n)].name },
            { label: "Status", value: track.find((x) => x.id === st.id)!.description },
          ]} />
        </Sec>
        <Sec title="What was asked">
          <DataList items={[
            { label: "Request", value: i.asked },
            { label: "Type", value: i.type },
            { label: "Change class", value: <>{i.cls} <span className="text-on-surface-variant">· gates: {i.type === "Incident" ? "fast-track G4" : CLASS_GATES[i.cls]}</span></> },
            { label: "Autonomy", value: LEVELS[i.level] },
            { label: "Wagon", value: i.wagon ? <Button variant="link" size="sm" onClick={() => actions.open({ kind: "wagon", id: i.wagon! }, "wagons")}>{i.wagon}</Button> : "Not in a wagon yet" },
            { label: "Plateau", value: i.plateau },
          ]} />
        </Sec>
      </div>
      {!i.question && <Sec title="Where it stands"><p className="type-body-medium text-on-surface">{i.prepared}</p><div className="grid">{i.sources.map((x) => <SourceLink key={x} href={x} />)}</div></Sec>}
    </div>
  )
}
