import { EmptyState, FeatureMark, List, ListItem, StatusChip, StepTrack, Subheader, Button } from "@aitoolbox/react"
import { CHANGES, ROLES, STAGES, TABS, TASKS } from "@/data"
import { ChangeStatus, Data, Decision, Sec, useTrack } from "@/app/ui"
import { actions, myWork, useStore } from "@/store"

function ChangeRow({ id }: { id: string }) {
  const c = CHANGES.find((x) => x.id === id)!, track = useTrack(c)
  return (
    <ListItem
      onClick={() => actions.open({ kind: "change", id })}
      title={c.gate!.question}
      supporting={<>{c.title} · <Data>{c.id}</Data> · {c.app}</>}
      meta={c.urgent ? <StatusChip state="error">Urgent</StatusChip> : undefined}
      trailing={<StepTrack steps={track} size="compact" label={`Stages of ${c.id}`} />}
    />
  )
}

export function WorkScreen() {
  const s = useStore(), role = ROLES[s.role], work = myWork(s)
  const done = Object.keys(s.decided).length
  if (!work.length) {
    return (
      <EmptyState media={<FeatureMark feature="factory" size={64} />} title={done ? "Nothing else waits for you" : `Nothing waits for ${role.name}`}
        action={<Button variant="secondary" onClick={() => actions.tab(role.home === "work" ? "changes" : role.home)}>Open {TABS.find((t) => t[0] === (role.home === "work" ? "changes" : role.home))![1]}</Button>}>
        {s.role === "mgmt" ? "Steering does not approve single changes. Maturity and Value show where the estate stands." : "Agents carry on within the approved scope. A decision appears here when a review gate needs you."}
      </EmptyState>
    )
  }
  return (
    <Sec title={`${work.length} ${work.length === 1 ? "decision waits" : "decisions wait"} for you`} note={`As ${role.name}: ${role.job.toLowerCase()}. Agents stop at each of these gates until you answer.`}>
      <List label="Decisions waiting for you">
        {work.map((w) => w.kind === "change" ? <ChangeRow key={w.c.id} id={w.c.id} /> : (
          <ListItem key={w.t.id} onClick={() => actions.open({ kind: "task", id: w.t.id })} title={w.t.title}
            supporting={<>{TABS.find((t) => t[0] === w.t.tab)![1]} · {w.t.domain}</>} meta={w.t.urgent ? <StatusChip state="error">Urgent</StatusChip> : undefined} />
        ))}
      </List>
    </Sec>
  )
}

/** A decision that is not about one change: onboarding, autonomy, knowledge validation, migration, agent release. */
export function TaskScreen({ id }: { id: string }) {
  const s = useStore(), t = TASKS.find((x) => x.id === id)!
  const section = TABS.find((x) => x[0] === t.tab)![1]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Subheader backLabel="Back to My work" onBack={() => actions.open(null)} title={t.title}
        status={s.decided[id] ? <StatusChip state="success">Answered</StatusChip> : <StatusChip state="warning">Waits for {ROLES[t.role].name}</StatusChip>}
        context={<>{t.domain} · {section}</>}
        actions={<Button variant="outline" onClick={() => t.tab === "apps" || t.tab === "maturity" ? actions.open({ kind: "app", id: t.ref }, t.tab) : actions.tab(t.tab)}>Open in {section}</Button>} />
      <Decision id={id} question={t.title} detail={t.detail} yes={t.yes} no={t.no} mine={s.role === t.role} who={ROLES[t.role].name} />
    </div>
  )
}
