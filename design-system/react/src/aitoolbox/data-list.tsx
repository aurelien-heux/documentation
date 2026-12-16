import * as React from "react"
import { cn } from "@/lib/utils"

export interface DataListItem {
  label: React.ReactNode
  value: React.ReactNode
}

/**
 * DataList — facts as label and value rows: the label in on-surface-variant at the start, the value at the end, a
 * 1 px outline-variant rule between rows. For the facts of a decision, the details of a rule, a report. It is a
 * description list (`dl`), so each value is announced with its label. Not for editing: use fields.
 */
export function DataList({ items, dense, className }: { items: DataListItem[]; dense?: boolean; className?: string }) {
  return (
    <dl data-slot="data-list" className={cn("grid", className)}>
      {items.map((it, i) => (
        <div key={i} className={cn("flex items-baseline justify-between gap-4 border-t border-outline-variant first:border-t-0", dense ? "py-1.5" : "py-2")}>
          <dt className="type-body-medium text-on-surface-variant">{it.label}</dt>
          <dd className="min-w-0 text-right type-body-medium text-on-surface [overflow-wrap:anywhere]">{it.value}</dd>
        </div>
      ))}
    </dl>
  )
}
