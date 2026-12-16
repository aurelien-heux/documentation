import type { ReactNode } from "react"
import { Badge, Button, ListItem, StatusChip, snackbar, type TrackStep } from "@aitoolbox/react"

import { E } from "@/engine"

/** A section of a page: a title in title-small and its content. */
export function Sec({ title, children, action }: { title: ReactNode; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-2">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-ui type-title-small text-on-surface">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  )
}

/** Ids, dates and counts: Open Sans 600, so data reads apart from prose. */
export const Data = ({ children }: { children: ReactNode }) => <span className="ait-data">{children}</span>

/** Priority 1 is the only priority shown as a chip: it is the one that changes the order of the day. */
export const P1 = ({ p }: { p: number }) => (p === 1 ? <StatusChip state="error">P1</StatusChip> : null)

/** An error of the open form, announced. */
export const FormError = () => (E.S.u.err ? <p role="alert" className="type-body-small text-error">{E.S.u.err}</p> : null)

/** Save and Cancel of an inline form. */
export const FormActions = ({ label }: { label: string }) => (
  <div className="flex flex-wrap gap-2">
    <Button type="submit">{label}</Button>
    <Button type="button" variant="ghost" onClick={() => E.X("no")}>Cancel</Button>
  </div>
)

/** A link to a source system. The mockup has no real systems behind it, so it says where the link would go. */
export const SourceLink = ({ href }: { href: string }) => (
  <Button variant="link" size="sm" className="justify-start [overflow-wrap:anywhere] whitespace-normal text-left" onClick={() => snackbar(`Demo address. In the real cockpit this opens ${href}`)}>
    <span className="ait-data">{href}</span>
  </Button>
)

/** The seven steps of an item, as the design system's StepTrack expects them. */
export const trackSteps = (x: any): TrackStep[] =>
  E.steps(x).map((z: any) => ({
    id: z.st,
    label: E.S7[z.st],
    state: z.s === "done" ? "done" : z.s === "now" ? "current" : z.s === "skip" ? "skipped" : "todo",
    actor: z.by,
    approved: !!z.ok,
    description: E.stepText(x, z),
  }))

/** One decision in a list: what it is about, the question, and who asked. */
export function DecisionRow({ z, current }: { z: any; current?: boolean }) {
  const x = z.x, q = x && E.ask1(x)
  return (
    <ListItem
      current={current}
      onClick={() => E.go(x ? { item: z.k, a3: null } : { a3: z.k.slice(3), item: null })}
      title={z.t}
      supporting={q && ["ask", "help"].includes(z.cat) ? q[1] : z.d.ask}
      meta={x && <>{E.scope().length > 1 ? `${E.DOM[x.dom].n} · ` : ""}<Data>{x.id}</Data> · {E.ct(x).by} · {x.age ? `waiting ${E.days(x.age)}` : "since today"}</>}
      trailing={<><P1 p={z.p} />{E.isNew(z.k) && <Badge variant="secondary">New</Badge>}</>}
    />
  )
}
