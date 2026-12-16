import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * StatTile — one measure: its label, the value in display type, an optional unit, and one line that says what the
 * value is compared with (baseline, target, "to establish"). A status goes in `status` as one StatusChip, never as a
 * colour of the value.
 */
export function StatTile({
  label,
  value,
  unit,
  note,
  status,
  className,
}: {
  label: React.ReactNode
  /** The number or short text. Use "—" when the measure has no value yet. */
  value: React.ReactNode
  unit?: React.ReactNode
  note?: React.ReactNode
  status?: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="stat-tile" className={cn("flex min-w-0 flex-col gap-1 rounded-lg border border-outline-variant bg-surface-container-lowest p-4", className)}>
      <div className="flex items-start justify-between gap-2">
        <span className="font-ui type-label-large text-on-surface-variant">{label}</span>
        {status}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="font-ui type-headline-medium text-on-surface">{value}</span>
        {unit && <span className="type-body-medium text-on-surface-variant">{unit}</span>}
      </div>
      {note && <span className="type-body-small text-on-surface-variant">{note}</span>}
    </div>
  )
}

/**
 * LevelMeter — a level on a short fixed scale (0 to `max`), as segments. The level is always written beside the
 * segments ("D 2 / 4"): the fill alone never carries it. `blocking` marks the axis that holds a score back.
 */
export function LevelMeter({
  label,
  value,
  max = 4,
  blocking,
  className,
}: {
  /** What is measured, short: "Delivery", "D". */
  label: string
  value: number
  max?: number
  blocking?: boolean
  className?: string
}) {
  return (
    <span data-slot="level-meter" role="img" aria-label={`${label}: level ${value} of ${max}${blocking ? ", blocking axis" : ""}`} className={cn("inline-flex items-center gap-2", className)}>
      <span className="ait-data w-[4.5ch] flex-none text-on-surface">{label}</span>
      <span className="flex gap-0.5" aria-hidden>
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className={cn("h-2 w-4 rounded-[2px] border", i < value ? "border-primary bg-primary" : "border-outline-variant bg-transparent")} />
        ))}
      </span>
      <span className="ait-data flex-none text-on-surface" aria-hidden>{value}/{max}</span>
      {blocking && <span className="type-body-small flex-none text-on-surface-variant" aria-hidden>blocking</span>}
    </span>
  )
}

export interface QuadrantPoint {
  id: string
  label: string
  /** 0 to `max` on each axis. */
  x: number
  y: number
}

/**
 * QuadrantChart — points on two short scales, with the four quadrants named. Content colours only: points are primary
 * dots with their label written beside them, the selected one has a 2 px ring. A table of the same points must sit
 * near the chart: the chart is the overview, the table is the data.
 */
export function QuadrantChart({
  points,
  max = 4,
  split = 2,
  xLabel,
  yLabel,
  quadrants,
  selected,
  onSelect,
  label,
  className,
}: {
  points: QuadrantPoint[]
  max?: number
  /** Where the low and high halves split, on both axes. */
  split?: number
  xLabel: string
  yLabel: string
  /** Names of the quadrants: [top left, top right, bottom left, bottom right]. */
  quadrants: [string, string, string, string]
  selected?: string
  onSelect?: (id: string) => void
  label: string
  className?: string
}) {
  const W = 360, H = 300, L = 34, B = 30, T = 8, R = 8
  const px = (v: number) => L + (v / max) * (W - L - R)
  const py = (v: number) => H - B - (v / max) * (H - B - T)
  // Points on the same spot are fanned out so every label stays readable.
  const seen = new Map<string, number>()
  const rows = new Map<number, number>()
  const placed = points.map((p) => {
    const k = `${p.x}-${p.y}`, n = seen.get(k) ?? 0, r = rows.get(p.y) ?? 0
    seen.set(k, n + 1); rows.set(p.y, r + 1)
    // Labels of one row alternate above and below the dot so neighbours do not run into each other.
    return { ...p, cx: px(p.x) + n * 14, cy: py(p.y) - n * 14, ly: r % 2 ? 16 : -9 }
  })
  const q = [
    [L, T + 13, quadrants[0]], [px(split), T + 13, quadrants[1]], [L, H - B - 6, quadrants[2]], [px(split), H - B - 6, quadrants[3]],
  ] as const
  return (
    <svg data-slot="quadrant-chart" viewBox={`0 0 ${W} ${H}`} role="group" aria-label={label} className={cn("h-auto w-full max-w-[520px]", className)}>
      <rect x={px(split)} y={T} width={W - R - px(split)} height={py(split) - T} fill="var(--md-sys-color-primary-container)" opacity=".55" />
      <rect x={L} y={T} width={W - L - R} height={H - B - T} fill="none" stroke="var(--md-sys-color-outline-variant)" />
      <line x1={px(split)} x2={px(split)} y1={T} y2={H - B} stroke="var(--md-sys-color-outline-variant)" />
      <line x1={L} x2={W - R} y1={py(split)} y2={py(split)} stroke="var(--md-sys-color-outline-variant)" />
      {q.map(([x, y, name]) => (
        <text key={name} x={x + 6} y={y} fontSize="9" fontStyle="italic" fill="var(--md-sys-color-on-surface-variant)" fontFamily="var(--font-ui, inherit)">{name}</text>
      ))}
      {Array.from({ length: max + 1 }, (_, i) => (
        <g key={i} fontSize="9" fill="var(--md-sys-color-on-surface-variant)">
          <text x={px(i)} y={H - B + 12} textAnchor="middle">{i}</text>
          <text x={L - 6} y={py(i) + 3} textAnchor="end">{i}</text>
        </g>
      ))}
      <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize="10" fill="var(--md-sys-color-on-surface)">{xLabel}</text>
      <text transform={`translate(10 ${(T + H - B) / 2}) rotate(-90)`} textAnchor="middle" fontSize="10" fill="var(--md-sys-color-on-surface)">{yLabel}</text>
      {placed.map((p) => (
        <g key={p.id} role={onSelect ? "button" : "img"} tabIndex={onSelect ? 0 : undefined} aria-label={`${p.label}: ${xLabel} ${p.x}, ${yLabel} ${p.y}`}
          onClick={onSelect && (() => onSelect(p.id))} onKeyDown={onSelect && ((e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(p.id) } })}
          style={onSelect ? { cursor: "pointer" } : undefined} className="ait-focus">
          <circle cx={p.cx} cy={p.cy} r="5" fill="var(--md-sys-color-primary)" stroke="var(--md-sys-color-surface)" strokeWidth="1.5" />
          {selected === p.id && <circle cx={p.cx} cy={p.cy} r="8.5" fill="none" stroke="var(--md-sys-color-primary)" strokeWidth="2" />}
          <text x={Math.min(Math.max(p.cx, L + 40), W - R - 40)} y={p.cy + p.ly} textAnchor="middle" fontSize="9.5" fill="var(--md-sys-color-on-surface)" paintOrder="stroke" stroke="var(--md-sys-color-surface)" strokeWidth="2.5">{p.label}</text>
        </g>
      ))}
    </svg>
  )
}
