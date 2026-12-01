import * as React from "react"
import { ArrowLeftIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { IconButton } from "./buttons"

/**
 * Subheader — the first row of a page under another one: back (named by where it goes), optional lead, the title as
 * the page's h2, optional status (one StatusChip), a divider, the context (at most three plain facts), and the actions
 * right-aligned (one primary, two more at most). One row, min 48 px, 1 px outline-variant border 8 px under it.
 * Never a back link on its own row, never a breadcrumb; not on top-level pages.
 */
export function Subheader({
  backLabel,
  onBack,
  lead,
  title,
  status,
  context,
  actions,
  className,
}: {
  /** "Back to the Catalog" — where the arrow goes. */
  backLabel: string
  onBack: () => void
  lead?: React.ReactNode
  title: React.ReactNode
  status?: React.ReactNode
  context?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="subheader"
      className={cn(
        "flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 border-b border-outline-variant pb-2 medium:flex-nowrap",
        className
      )}
    >
      <IconButton label={backLabel} onClick={onBack} className="-ml-2 shrink-0">
        <ArrowLeftIcon />
      </IconButton>
      {lead}
      <h2 className="min-w-0 truncate type-title-large text-on-surface">{title}</h2>
      {status}
      {context && (
        <>
          <span aria-hidden className="hidden h-6 w-px shrink-0 bg-outline-variant medium:block" />
          <p className="min-w-0 flex-1 truncate type-body-small text-on-surface-variant max-medium:basis-full max-medium:pl-10">{context}</p>
        </>
      )}
      {actions && <div className="ml-auto flex shrink-0 items-center gap-2 max-medium:w-full max-medium:justify-end">{actions}</div>}
    </div>
  )
}
