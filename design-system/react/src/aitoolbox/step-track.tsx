import * as React from "react"
import { BotIcon, CheckIcon, MinusIcon, UserIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface TrackStep {
  id: string
  /** Short name under the tile: "Design", "Review". */
  label: string
  state: "done" | "current" | "todo" | "skipped"
  /** Who does the step: an agent (teal square) or a person (primary circle). */
  actor: "agent" | "person"
  /** A person approved it (done) or will approve it (todo, a planned stop). */
  approved?: boolean
  /** The step failed and waits for a decision. */
  failed?: boolean
  /** One sentence for assistive technology and for the line under the track. */
  description?: string
}

/** One tile of a StepTrack, for a line of an activity list or a legend: who did it, agent or person. */
export function StepTile({ step, size = 28 }: { step: Pick<TrackStep, "state" | "actor" | "approved" | "failed">; size?: number }) {
  const todo = step.state === "todo"
  const Icon = step.failed ? XIcon : step.state === "skipped" ? MinusIcon : step.actor === "agent" ? BotIcon : UserIcon
  return (
    <span
      data-slot="step-tile"
      style={{ width: size, height: size }}
      className={cn(
        "relative inline-flex flex-none items-center justify-center",
        step.actor === "agent" ? "rounded-sm" : "rounded-full",
        step.failed
          ? "bg-error-container text-on-error-container"
          : step.state === "skipped"
            ? "bg-surface-container-highest text-on-surface-variant"
            : todo
              ? "border border-dashed border-outline text-on-surface-variant"
              : step.actor === "agent"
                ? "bg-ai text-on-ai"
                : "bg-primary text-on-primary",
        step.state === "current" && "outline-2 outline-offset-2 outline-on-surface"
      )}
    >
      <Icon aria-hidden style={{ width: size * 0.62, height: size * 0.62 }} />
      {step.approved && (
        <span
          aria-hidden
          className={cn(
            "absolute -right-1.5 -bottom-1 inline-flex size-3.5 items-center justify-center rounded-full border border-surface",
            todo ? "bg-surface text-on-surface-variant outline outline-outline" : "bg-primary text-on-primary"
          )}
        >
          <CheckIcon className="size-2.5" strokeWidth={3} />
        </span>
      )}
    </span>
  )
}

/**
 * StepTrack — the steps of a piece of work, each done by an agent or by a person. Agents are teal squares, people
 * primary circles; a small check says a person approved the step (or will, on a planned step); the current step has
 * an outline. `full` shows a tile and a label per step and can select one; `compact` is a strip for a list row.
 * Colour is never the only sign: the shape tells agent from person, the dashed border tells planned from done.
 */
export function StepTrack({
  steps,
  size = "full",
  label,
  selected,
  onSelect,
  className,
}: {
  steps: TrackStep[]
  size?: "full" | "compact"
  /** Names the track: "Progress of COV-102". */
  label: string
  selected?: string
  onSelect?: (id: string) => void
  className?: string
}) {
  const said = steps.map((s) => s.description ?? `${s.label}: ${s.state}`).join(". ")
  if (size === "compact") {
    return (
      <span data-slot="step-track" role="img" aria-label={`${label}. ${said}`} className={cn("flex w-full min-w-24 items-center gap-1", className)}>
        {steps.map((s) => (
          <span
            key={s.id}
            className={cn(
              "h-1.5 flex-1",
              s.actor === "agent" ? "rounded-none" : "rounded-full",
              s.failed
                ? "bg-error"
                : s.state === "done"
                  ? s.actor === "agent" ? "bg-ai" : "bg-primary"
                  : s.state === "current"
                    ? "h-2 border-2 border-on-surface bg-surface"
                    : "border border-outline-variant bg-surface-container-highest"
            )}
          />
        ))}
      </span>
    )
  }
  return (
    <div data-slot="step-track" role="group" aria-label={label} className={cn("grid w-full", className)} style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((s, i) => {
        const inner = (
          <>
            {i > 0 && (
              <span aria-hidden className={cn("absolute top-[18px] right-[calc(50%+20px)] left-[calc(-50%+20px)] border-t-2", s.state === "todo" ? "border-dashed border-outline-variant" : "border-outline")} />
            )}
            <StepTile step={s} size={28} />
            <span className={cn("max-w-full truncate type-label-medium", s.state === "current" || selected === s.id ? "text-on-surface" : "text-on-surface-variant")}>{s.label}</span>
          </>
        )
        const cls = cn("relative flex min-h-14 flex-col items-center gap-1.5 rounded-sm px-0.5 py-1", selected === s.id && "bg-secondary-container")
        return onSelect ? (
          <button key={s.id} type="button" aria-pressed={selected === s.id} aria-label={s.description ?? s.label} onClick={() => onSelect(s.id)} className={cn("ait-focus ait-state [--ait-layer:var(--primary)]", cls)}>
            {inner}
          </button>
        ) : (
          <span key={s.id} className={cls} title={s.description}>
            {inner}
          </span>
        )
      })}
    </div>
  )
}

/** The legend of a StepTrack: agent, person, approved, planned. Put it once per page, near the first track. */
export function StepTrackLegend({ className }: { className?: string }) {
  const item = (step: TrackStep, text: string) => (
    <span className="inline-flex items-center gap-2">
      <StepTile step={step} size={18} />
      {text}
    </span>
  )
  const base = { id: "", label: "" }
  return (
    <div data-slot="step-track-legend" className={cn("flex flex-wrap gap-x-5 gap-y-2 type-body-small text-on-surface-variant", className)}>
      {item({ ...base, state: "done", actor: "agent" }, "Agent")}
      {item({ ...base, state: "done", actor: "person" }, "Person")}
      {item({ ...base, state: "done", actor: "agent", approved: true }, "Approved")}
      {item({ ...base, state: "todo", actor: "agent" }, "Planned")}
      {item({ ...base, state: "todo", actor: "agent", approved: true }, "Planned stop")}
    </div>
  )
}
