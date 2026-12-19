import * as React from "react"
import { Minus, Pencil, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type Change = "added" | "changed" | "removed"
const CHANGE: Record<Change, { word: string; icon: typeof Plus; cls: string }> = {
  added: { word: "Added", icon: Plus, cls: "bg-success-container text-on-success-container" },
  changed: { word: "Changed", icon: Pencil, cls: "bg-warning-container text-on-warning-container" },
  removed: { word: "Removed", icon: Minus, cls: "bg-error-container text-on-error-container" },
}

/** ChangeMark — says what a change does to one thing: added, changed or removed. Always a word with its icon. */
export function ChangeMark({ change, children, className }: { change: Change; children?: React.ReactNode; className?: string }) {
  const c = CHANGE[change], Icon = c.icon
  return (
    <span data-slot="change-mark" data-change={change} className={cn("inline-flex h-6 flex-none items-center gap-1 rounded-md px-2 font-ui type-label-small", c.cls, className)}>
      <Icon aria-hidden className="size-3.5" />
      {children ?? c.word}
    </span>
  )
}

/** ChangeLegend — sits on every view that shows changes, so nobody has to guess what the marks mean. */
export function ChangeLegend({ className }: { className?: string }) {
  return (
    <div data-slot="change-legend" className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 type-body-small text-on-surface-variant", className)}>
      <span className="inline-flex items-center gap-1"><ChangeMark change="added" /> does not exist today</span>
      <span className="inline-flex items-center gap-1"><ChangeMark change="changed" /> exists and is modified</span>
      <span className="inline-flex items-center gap-1"><ChangeMark change="removed" /> exists today and goes away</span>
    </div>
  )
}

/** Compare — switches one piece of evidence between its states (today, target, what changes). */
export function Compare<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: readonly { value: T; label: string }[]; label: string }) {
  return (
    <ToggleGroup type="single" variant="outline" size="sm" value={value} onValueChange={(v) => v && onChange(v as T)} aria-label={label}>
      {options.map((o) => <ToggleGroupItem key={o.value} value={o.value} className="px-3 font-ui type-label-medium data-[state=on]:bg-secondary-container data-[state=on]:text-on-secondary-container">{o.label}</ToggleGroupItem>)}
    </ToggleGroup>
  )
}

/**
 * EvidenceFrame — one piece of evidence a person needs to decide: its kind, its title, the deliverable it belongs to,
 * who prepared it and where it comes from. The content (a view, a mockup, a text, a table, a diff) goes inside.
 */
export function EvidenceFrame({
  kind, title, deliverable, source, toolbar, footer, children, className,
}: {
  /** What it is, in one or two words: "Architecture view", "Mockup", "Detailed design". */
  kind: string
  title: React.ReactNode
  /** The deliverable of the gate this evidence belongs to: "Gap list", "ADD", "Design note". */
  deliverable?: React.ReactNode
  /** Who prepared it and from what, as one short line. */
  source?: React.ReactNode
  toolbar?: React.ReactNode
  footer?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <figure data-slot="evidence-frame" className={cn("m-0 min-w-0 overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest", className)}>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-outline-variant bg-surface-container-low px-4 py-2.5">
        <div className="grid min-w-0 gap-0.5">
          <span className="font-ui type-label-small text-on-surface-variant">{kind}{deliverable && <> · {deliverable}</>}</span>
          <span className="font-ui type-title-small text-on-surface">{title}</span>
        </div>
        {toolbar}
      </figcaption>
      <div className="min-w-0">{children}</div>
      {(source || footer) && (
        <div className="grid gap-2 border-t border-outline-variant px-4 py-2.5">
          {footer}
          {source && <span className="type-body-small text-on-surface-variant">{source}</span>}
        </div>
      )}
    </figure>
  )
}

/** DiagramImage — a generated diagram in its light and dark rendering, scrollable when wider than the frame. */
export function DiagramImage({ light, dark, alt, className }: { light: string; dark: string; alt: string; className?: string }) {
  return (
    <div data-slot="diagram-image" className={cn("overflow-x-auto p-4 text-center", className)}>
      <img src={light} alt={alt} className="inline-block max-w-none dark:hidden expanded:max-w-full" />
      <img src={dark} alt={alt} className="hidden max-w-none dark:inline-block expanded:max-w-full" />
    </div>
  )
}

export type DiffLine = [sign: "+" | "-" | " ", text: string]
/** CodeDiff — lines removed and added in a file. The sign is written in the gutter; the tint only repeats it. */
export function CodeDiff({ file, lines, className }: { file?: string; lines: DiffLine[]; className?: string }) {
  return (
    <div data-slot="code-diff" className={cn("min-w-0 overflow-x-auto", className)}>
      {file && <div className="ait-data border-b border-outline-variant px-4 py-1.5 text-on-surface-variant">{file}</div>}
      <pre className="m-0 min-w-max py-2 font-mono text-[12.5px] leading-[1.55]">
        {lines.map(([sign, text], i) => (
          <div key={i} className={cn("flex px-4", sign === "+" && "bg-success-container text-on-success-container", sign === "-" && "bg-error-container text-on-error-container")}>
            <span aria-hidden className="w-5 flex-none select-none">{sign}</span>
            <span className="sr-only">{sign === "+" ? "added: " : sign === "-" ? "removed: " : ""}</span>
            <span>{text || " "}</span>
          </div>
        ))}
      </pre>
    </div>
  )
}
