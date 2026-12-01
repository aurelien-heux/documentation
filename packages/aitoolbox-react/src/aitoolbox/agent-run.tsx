import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { WorkingDots } from "./progress"

/** The eight run states. Running is the only teal state; teal never stays once a run stops. */
export type RunState = "queued" | "running" | "waiting-you" | "waiting-other" | "changes" | "done" | "failed" | "cancelled"

/** Order of attention when several runs are summed up (header, strip). */
export const RUN_ATTENTION: RunState[] = ["waiting-you", "failed", "changes", "running", "queued", "done", "waiting-other", "cancelled"]

const RUN: Record<RunState, { glyph: string; chip: string; tile: string; label: string }> = {
  queued: { glyph: "·", chip: "bg-surface-container-highest text-on-surface-variant", tile: "bg-on-surface-variant text-surface-container-highest", label: "Queued" },
  running: { glyph: "✦", chip: "bg-ai-container text-on-ai-container", tile: "bg-ai text-on-ai", label: "Running" },
  "waiting-you": { glyph: "!", chip: "bg-primary-container text-on-primary-container border-2 border-primary", tile: "bg-primary text-on-primary", label: "Waiting for you" },
  "waiting-other": { glyph: "!", chip: "bg-primary-container text-on-primary-container", tile: "bg-primary text-on-primary", label: "Waiting" },
  changes: { glyph: "↩", chip: "bg-warning-container text-on-warning-container", tile: "bg-warning text-on-warning", label: "Changes requested" },
  done: { glyph: "✓", chip: "bg-success-container text-on-success-container", tile: "bg-success text-on-success", label: "Done" },
  failed: { glyph: "✕", chip: "bg-error-container text-on-error-container", tile: "bg-error text-on-error", label: "Failed" },
  cancelled: { glyph: "–", chip: "bg-transparent text-on-surface-variant border border-outline", tile: "bg-transparent text-on-surface-variant", label: "Cancelled" },
}

function GlyphTile({ state }: { state: RunState }) {
  return (
    <span aria-hidden className={cn("inline-flex size-5 shrink-0 items-center justify-center rounded-[3px] font-ui text-[12px] leading-none", RUN[state].tile)}>
      {RUN[state].glyph}
    </span>
  )
}

/** RunStatusChip — one of the eight states with its glyph tile; "Waiting for <name>" when `waitingFor` is given. */
export function RunStatusChip({ state, waitingFor, className }: { state: RunState; waitingFor?: string; className?: string }) {
  const label = state === "waiting-other" && waitingFor ? `Waiting for ${waitingFor}` : RUN[state].label
  return (
    <span data-slot="run-status-chip" data-state={state} className={cn("inline-flex h-7 items-center gap-1.5 rounded-xs pr-2 pl-1 font-ui type-label-medium whitespace-nowrap", RUN[state].chip, className)}>
      <GlyphTile state={state} />
      {label}
      {state === "running" && <WorkingDots kind="ai" label="" className="ml-0.5" />}
    </span>
  )
}

export interface RunStep {
  name: string
  state: "done" | "current" | "todo" | "waiting"
}

/** RunStrip — pinned under the assistant panel header: chip, agent, n / m steps, the trail of steps, Open in <object>. */
export function RunStrip({
  state,
  agent,
  steps,
  objectLabel,
  onOpen,
  className,
}: {
  state: RunState
  agent: string
  steps: RunStep[]
  objectLabel: string
  onOpen?: () => void
  className?: string
}) {
  const done = steps.filter((s) => s.state === "done").length
  return (
    <div role="status" className={cn("flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2", className)}>
      <RunStatusChip state={state} />
      <span className="type-title-small text-on-surface">{agent}</span>
      <span className="ait-data type-body-small text-on-surface-variant">
        {done} / {steps.length} steps
      </span>
      <span aria-hidden className="flex items-center gap-1 type-label-medium">
        {steps.map((s, i) => (
          <span key={i} title={s.name} className={cn(s.state === "done" && "text-success", s.state === "current" && "text-ai", s.state === "waiting" && "text-primary", s.state === "todo" && "text-outline")}>
            {s.state === "done" ? "✓" : s.state === "current" ? "✦" : s.state === "waiting" ? "!" : "·"}
          </span>
        ))}
      </span>
      <Button variant="ghost" size="sm" className="ml-auto" onClick={onOpen}>
        Open in {objectLabel}
      </Button>
    </div>
  )
}

/**
 * ReviewGate — the question is an action on the object ("Approve the change"). Only the named approver sees buttons:
 * the filled gate action, outlined Request changes, text View output. Others see "Waiting for <name>", read-only.
 */
export function ReviewGate({
  question,
  approver,
  isApprover,
  primaryLabel = "Approve",
  onPrimary,
  onRequestChanges,
  onViewOutput,
  answered,
}: {
  question: string
  approver: string
  isApprover: boolean
  primaryLabel?: string
  onPrimary?: () => void
  onRequestChanges?: () => void
  onViewOutput?: () => void
  /** "Approved by you · 10:42" once answered. */
  answered?: string
}) {
  return (
    <div role="group" aria-label={question} className={cn("grid gap-3 rounded-md bg-surface-container-lowest p-3", isApprover && !answered ? "border-2 border-primary" : "border border-outline-variant")}>
      <p className="type-title-small text-on-surface">{question}</p>
      {answered ? (
        <p className="type-body-small text-on-surface-variant">{answered}</p>
      ) : isApprover ? (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={onPrimary}>
            {primaryLabel}
          </Button>
          {onRequestChanges && (
            <Button size="sm" variant="outline" onClick={onRequestChanges}>
              Request changes
            </Button>
          )}
          {onViewOutput && (
            <Button size="sm" variant="ghost" onClick={onViewOutput}>
              View output
            </Button>
          )}
        </div>
      ) : (
        <RunStatusChip state="waiting-other" waitingFor={approver} className="w-fit" />
      )}
    </div>
  )
}

/**
 * StageCard — one card per agent on the object page, in process order (never sorted by state): step number and name,
 * agent, phase, chip, n / m steps, a progress bar, the next step or the output line. A button with aria-pressed.
 */
export function StageCard({
  index,
  name,
  agent,
  phase,
  state,
  done,
  total,
  line,
  selected,
  onSelect,
}: {
  index: number
  name: string
  agent: string
  phase?: string
  state: RunState
  done: number
  total: number
  line?: string
  selected?: boolean
  onSelect?: () => void
}) {
  const pct = total ? (done / total) * 100 : 0
  return (
    <button
      type="button"
      aria-pressed={!!selected}
      onClick={onSelect}
      className={cn(
        "ait-focus ait-state grid w-full gap-2 rounded-md bg-surface-container-lowest p-3 text-left [--ait-layer:var(--primary)]",
        state === "waiting-you" ? "border-2 border-primary" : "border border-outline-variant",
        selected && "ring-1 ring-primary"
      )}
    >
      <span className="flex items-center gap-2">
        <span className="ait-data type-label-medium text-on-surface-variant">{index}</span>
        <span className="type-title-small text-on-surface">{name}</span>
        <RunStatusChip state={state} className="ml-auto" />
      </span>
      <span className="type-body-small text-on-surface-variant">
        {agent}
        {phase && ` · ${phase}`} · {done} / {total} steps
      </span>
      <span aria-hidden className="h-1 overflow-hidden rounded-full bg-surface-container-highest">
        <span className={cn("block h-full rounded-full", state === "failed" ? "bg-error" : state === "running" ? "bg-ai" : "bg-primary")} style={{ width: `${pct}%` }} />
      </span>
      {line && <span className="truncate type-body-small text-on-surface">{line}</span>}
    </button>
  )
}
