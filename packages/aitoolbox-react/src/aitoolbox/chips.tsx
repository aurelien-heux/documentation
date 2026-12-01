import * as React from "react"
import { CheckIcon, SparklesIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { StateMark } from "./state-mark"
import { AIT_STATE_CONTAINER, type AitState } from "./state"

/**
 * StatusChip — health status: the state container with its on-container word, led by the 18 px tinted tile glyph.
 * Label-medium, radius-xs. `unknown` is a 6 px outline dot on surface-container-highest. The glyph is aria-hidden: the
 * word is the name. Never primary / secondary / tertiary for a status, never colour alone.
 */
export function StatusChip({
  state,
  children,
  className,
}: {
  state: AitState | "unknown"
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      data-slot="status-chip"
      data-state={state}
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-xs pr-2 pl-[3px] font-ui type-label-medium whitespace-nowrap",
        state === "unknown" ? "bg-surface-container-highest pl-2 text-on-surface-variant" : AIT_STATE_CONTAINER[state],
        className
      )}
    >
      {state === "unknown" ? (
        <span aria-hidden className="size-1.5 rounded-full bg-outline" />
      ) : (
        <StateMark state={state} variant="tinted" size={18} />
      )}
      {children}
    </span>
  )
}

/** Log level: only the level word is coloured, Open Sans 600 — INFO success, WARN warning, ERR error. */
export function LogLevel({ level, className }: { level: "INFO" | "WARN" | "ERR" | "DEBUG"; className?: string }) {
  const colour = { INFO: "text-success", WARN: "text-warning", ERR: "text-error", DEBUG: "text-on-surface-variant" }[level]
  return <span className={cn("ait-data", colour, className)}>{level}</span>
}

const chipBase =
  "ait-focus ait-state inline-flex h-8 shrink-0 items-center gap-2 rounded-sm border px-4 font-ui type-label-large whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-38 [&_svg]:size-[18px] [&_svg]:shrink-0"

/**
 * FilterChip — a toggle button (aria-pressed). Unselected: outlined `outline`, on-surface text; selected: the pale purple
 * secondary-container with a leading check. Put chips in a <ChipSet> (one Tab stop, arrow keys).
 */
export function FilterChip({
  selected,
  onSelectedChange,
  icon,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "onChange"> & {
  selected?: boolean
  onSelectedChange?: (selected: boolean) => void
  icon?: React.ReactNode
}) {
  return (
    <button
      type="button"
      data-slot="chip"
      aria-pressed={!!selected}
      onClick={() => onSelectedChange?.(!selected)}
      className={cn(
        chipBase,
        selected
          ? "border-transparent bg-secondary-container pl-2 text-on-secondary-container"
          : "border-outline bg-transparent text-on-surface [--ait-layer:var(--primary)]",
        icon && !selected && "pl-2",
        className
      )}
      {...props}
    >
      {selected ? <CheckIcon aria-hidden /> : icon}
      {children}
    </button>
  )
}

/** InputChip — an applied filter or a tag like `env:prod`, outlined, with a trailing remove button named "Remove <label>". */
export function InputChip({
  children,
  label,
  onRemove,
  className,
}: {
  children: React.ReactNode
  /** Plain-text name for the remove button when children is not a string. */
  label?: string
  onRemove?: () => void
  className?: string
}) {
  const name = label ?? (typeof children === "string" ? children : "")
  return (
    <span
      data-slot="chip"
      className={cn("inline-flex h-8 items-center gap-1 rounded-sm border border-outline pr-1 pl-3 font-ui type-label-large text-on-surface", className)}
    >
      {children}
      <button
        type="button"
        aria-label={`Remove ${name}`}
        onClick={onRemove}
        className="ait-focus ait-state inline-flex size-6 items-center justify-center rounded-full text-on-surface-variant [--ait-layer:var(--primary)]"
      >
        <XIcon className="size-4" aria-hidden />
      </button>
    </span>
  )
}

/** AiChip — ai-container with the sparkle icon. Only for AI features; a teal tint is never a selection. */
export function AiChip({
  children,
  className,
  asButton,
  ...props
}: React.ComponentProps<"button"> & { asButton?: boolean }) {
  const cls = cn(
    "inline-flex h-8 shrink-0 items-center gap-2 rounded-sm bg-ai-container pr-4 pl-2 font-ui type-label-large text-on-ai-container whitespace-nowrap [&_svg]:size-[18px]",
    asButton && "ait-focus ait-state",
    className
  )
  if (!asButton) {
    return (
      <span data-slot="ai-chip" className={cls}>
        <SparklesIcon aria-hidden />
        {children}
      </span>
    )
  }
  return (
    <button type="button" data-slot="ai-chip" className={cls} {...props}>
      <SparklesIcon aria-hidden />
      {children}
    </button>
  )
}

/**
 * ChipSet — a wrapping row of chips with 8 px gaps and one Tab stop: arrow keys move between chips (roving tabindex).
 */
export function ChipSet({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(0)
  React.useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>(":scope > button, :scope > [data-slot=chip] > button")
    items?.forEach((el, i) => (el.tabIndex = i === active ? 0 : -1))
  })
  const onKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>(":scope > button, :scope > [data-slot=chip] > button") ?? [])
    const i = items.indexOf(document.activeElement as HTMLElement)
    if (i < 0) return
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const n = (next + items.length) % items.length
    setActive(n)
    items[n].focus()
  }
  return (
    <div ref={ref} role="group" aria-label={label} onKeyDown={onKeyDown} className={cn("flex flex-wrap gap-2", className)}>
      {children}
    </div>
  )
}
