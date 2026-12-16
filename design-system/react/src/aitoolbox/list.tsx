import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * List — rows separated by a 1 px outline-variant rule. Give it a label when no heading names it.
 */
export function List({ label, children, className }: { label?: string; children: React.ReactNode; className?: string }) {
  return (
    <ul data-slot="list" aria-label={label} className={cn("grid [&>li]:border-t [&>li]:border-outline-variant [&>li:first-child]:border-t-0", className)}>
      {React.Children.map(children, (c) => c && <li>{c}</li>)}
    </ul>
  )
}

/**
 * ListItem — one row of a List: a title (title-small), one supporting line (body-medium), one line of metadata
 * (body-small, on-surface-variant), an optional lead and trailing chips. The whole row is the target when it opens
 * something (`onClick`); `current` marks the row whose detail is shown beside the list.
 */
export function ListItem({
  title,
  supporting,
  meta,
  lead,
  trailing,
  current,
  onClick,
  className,
}: {
  title: React.ReactNode
  supporting?: React.ReactNode
  meta?: React.ReactNode
  lead?: React.ReactNode
  trailing?: React.ReactNode
  current?: boolean
  onClick?: () => void
  className?: string
}) {
  const body = (
    <>
      {lead && <span className="flex-none pt-0.5">{lead}</span>}
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="font-ui type-title-small text-on-surface">{title}</span>
        {supporting && <span className="type-body-medium text-on-surface">{supporting}</span>}
        {meta && <span className="type-body-small text-on-surface-variant">{meta}</span>}
      </span>
      {trailing && <span className="flex flex-none items-center gap-1.5">{trailing}</span>}
    </>
  )
  const cls = cn("flex w-full items-start gap-3 px-2 py-3 text-left", current && "bg-secondary-container", className)
  return onClick ? (
    <button type="button" data-slot="list-item" aria-current={current ? "true" : undefined} onClick={onClick} className={cn("ait-focus ait-state [--ait-layer:var(--primary)]", cls)}>
      {body}
    </button>
  ) : (
    <div data-slot="list-item" className={cls}>
      {body}
    </div>
  )
}
