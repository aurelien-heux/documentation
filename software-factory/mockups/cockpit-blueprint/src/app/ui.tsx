import type { ReactNode } from "react"
import { Button, StatusChip, snackbar, type TrackStep } from "@aitoolbox/react"
import { ROLES, STAGES, type Change } from "@/data"
import { actions, gateOpen, stageOf, useStore } from "@/store"

export function Sec({ title, children, action, note }: { title: ReactNode; children: ReactNode; action?: ReactNode; note?: ReactNode }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="font-ui type-title-small text-on-surface">{title}</h3>
        {action}
      </div>
      {note && <p className="type-body-small text-on-surface-variant">{note}</p>}
      {children}
    </section>
  )
}
export const Data = ({ children }: { children: ReactNode }) => <span className="ait-data">{children}</span>
export const Wide = ({ children }: { children: ReactNode }) => <div className="overflow-x-auto rounded-lg border border-outline-variant">{children}</div>

/** A link to a source system: the mockup says where it would go. */
export const SourceLink = ({ href }: { href: string }) => (
  <Button variant="link" size="sm" className="justify-start [overflow-wrap:anywhere] whitespace-normal text-left" onClick={() => snackbar(`Demo address. In the real cockpit this opens ${href}`)}>
    <span className="ait-data">{href}</span>
  </Button>
)

/** The five stages of a change, as the design system's StepTrack expects them. */
export function useTrack(c: Change): TrackStep[] {
  const s = useStore(), at = stageOf(s, c)
  return STAGES.map((st, i) => ({
    id: st.id, label: st.label,
    state: i < at ? "done" : i === at ? "current" : "todo",
    actor: c.agent.includes(st.id) ? "agent" : "person",
    approved: i < at,
    failed: !!c.failed && i === at,
    description: i < at ? `${st.out}, approved by ${ROLES[st.role].name}` : i === at ? (c.failed ? "Stopped, rerouted to a person" : gateOpen(s, c) ? `Waits for ${ROLES[c.gate!.role].name}` : "In progress") : "Not started",
  }))
}

export function ChangeStatus({ c }: { c: Change }) {
  const s = useStore(), at = stageOf(s, c)
  if (at >= STAGES.length) return <StatusChip state="success">Released</StatusChip>
  if (c.failed) return <StatusChip state="error">Stopped</StatusChip>
  if (gateOpen(s, c)) return <StatusChip state="warning">Waits for {ROLES[c.gate!.role].name}</StatusChip>
  if (s.decided[c.id] === "no") return <StatusChip state="info">Sent back</StatusChip>
  return <StatusChip state="info">{STAGES[at].label} in progress</StatusChip>
}

/** The one decision of a page: the question, what the agent found, the answer as the filled button. */
export function Decision({ id, question, detail, yes, no, mine, who, children }: { id: string; question: string; detail: string; yes: string; no: string; mine: boolean; who: string; children?: ReactNode }) {
  const s = useStore(), done = s.decided[id]
  if (done) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-outline-variant bg-surface-container-low p-4">
        <p className="type-body-medium text-on-surface"><b className="font-ui">{done === "yes" ? yes : no}:</b> recorded with your name and the evidence shown on this page.</p>
        <Button variant="ghost" size="sm" onClick={() => actions.undo(id)}>Undo</Button>
      </div>
    )
  }
  return (
    <div className="grid gap-3 rounded-lg border-2 border-primary bg-primary-container p-4 text-on-primary-container">
      <div className="grid gap-1">
        <p className="font-ui type-label-large">Review gate · {who}</p>
        <h3 className="font-ui type-title-medium">{question}</h3>
        <p className="type-body-medium">{detail}</p>
      </div>
      {children}
      {mine ? (
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => { actions.decide(id, "yes"); snackbar(`${yes}: recorded.`) }}>{yes}</Button>
          <Button variant="outline" onClick={() => { actions.decide(id, "no"); snackbar(`${no}: recorded.`) }}>{no}</Button>
        </div>
      ) : (
        <p className="type-body-small">Only {who} can answer. You see it because it is in your scope.</p>
      )}
    </div>
  )
}
