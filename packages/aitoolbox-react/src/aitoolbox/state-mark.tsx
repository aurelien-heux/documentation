import * as React from "react"
import { cn } from "@/lib/utils"
import { AIT_STATE_LABELS, AIT_STATE_VARS, type AitState, type AitStateOrPending } from "./state"

/**
 * How the state mark is dressed, chosen by size:
 * - `badge` (A) alone on a surface, 24–40 px: snackbars, dialog headers, inline alerts, banners.
 * - `circle` (B) 56–96 px: empty states, table-, panel- or dialog-level errors.
 * - `tile` (C, filled) 18–20 px: table status columns, list rows, menu items.
 * - `tinted` (C, tinted) 18–20 px: inside a chip or alert that already carries the state container.
 * Loading is not a dressing: `state="pending"` shows the pen-orbit ring around the plain toolbox.
 */
export type StateMarkVariant = "badge" | "circle" | "tile" | "tinted"

const DEFAULT_SIZE: Record<StateMarkVariant, number> = { badge: 24, circle: 64, tile: 20, tinted: 18 }

const BOX = "M21 23v-6a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v6"

function BadgeSymbol({ state, ink }: { state: AitState; ink: string }) {
  const p = { fill: "none", stroke: ink, strokeWidth: 3.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  switch (state) {
    case "success":
      return <path d="M52 15.5l4.5 4.5 9.5-9.5" {...p} />
    case "info":
      return (
        <>
          <path d="M59 13.5v7.5" {...p} />
          <circle cx="59" cy="8.5" r="2.2" fill={ink} />
        </>
      )
    case "warning":
      return (
        <>
          <path d="M59 8v7.5" {...p} />
          <circle cx="59" cy="21" r="2.2" fill={ink} />
        </>
      )
    case "error":
      return <path d="M54 10l10 10M64 10L54 20" {...p} />
  }
}

function Toolbox({ uid, box, chev, cursor }: { uid: string; box: string; chev: string; cursor: string }) {
  return (
    <>
      <mask id={uid} maskUnits="userSpaceOnUse" x="0" y="0" width="74" height="64">
        <rect width="74" height="64" fill="#fff" />
        <rect x="44.5" y="0.5" width="29" height="29" rx="8.5" fill="#000" />
      </mask>
      <g mask={`url(#${uid})`}>
        <path d={BOX} fill="none" stroke={box} strokeWidth="6" strokeLinecap="round" />
        <rect x="4" y="22" width="56" height="36" rx="10" fill={box} />
        <path d="M17.5 33l8 7-8 7" fill="none" stroke={chev} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M33.5 47h13" fill="none" stroke={cursor} strokeWidth="5.5" strokeLinecap="round" />
      </g>
    </>
  )
}

/**
 * StateMark — the feedback icon of the system: the logo's construction with the state in the corner badge (✓ success,
 * i info, ! warning, ✕ error). Decorative by default (`aria-hidden`) because the word next to it carries the state;
 * give it a `label` when it stands alone. Never below 18 px, never recoloured, no entrance animation.
 */
export function StateMark({
  state,
  variant = "badge",
  size,
  label,
  className,
}: {
  state: AitStateOrPending
  variant?: StateMarkVariant
  size?: number
  label?: string
  className?: string
}) {
  const uid = "sm" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const px = Math.max(18, size ?? (state === "pending" ? 48 : DEFAULT_SIZE[variant]))
  const vars = state === "pending" ? {} : AIT_STATE_VARS[state]
  const logo = { box: "var(--md-sys-color-logo-box)", chev: "var(--md-sys-color-on-logo-box)", cursor: "var(--md-sys-color-logo-cursor)" }

  let svg: React.ReactNode
  if (state === "pending") {
    svg = (
      <svg viewBox="0 0 100 100" width={px} height={px} focusable="false" className="ait-motion">
        <circle cx="50" cy="50" r="48" fill="none" stroke="var(--md-sys-color-primary-container)" strokeWidth="4" />
        <g className="origin-center animate-[spin_1.4s_linear_infinite] [transform-box:view-box]">
          <circle cx="50" cy="50" r="48" fill="none" stroke="var(--md-sys-color-logo-box)" strokeWidth="4" strokeLinecap="round" strokeDasharray="156.8 144.8" transform="rotate(-90 50 50)" />
          <circle cx="43.98" cy="97.62" r="4" fill="var(--md-sys-color-ai)" />
        </g>
        <g transform="translate(22 22) scale(0.875)">
          <path d={BOX} fill="none" stroke={logo.box} strokeWidth="6" strokeLinecap="round" />
          <rect x="4" y="22" width="56" height="36" rx="10" fill={logo.box} />
          <path d="M17.5 33l8 7-8 7" fill="none" stroke={logo.chev} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33.5 47h13" fill="none" stroke={logo.cursor} strokeWidth="5.5" strokeLinecap="round" />
        </g>
      </svg>
    )
  } else if (variant === "badge") {
    svg = (
      <svg viewBox="0 0 74 64" height={px} width={(px * 74) / 64} focusable="false">
        <Toolbox uid={uid} {...logo} />
        <rect x="47" y="3" width="24" height="24" rx="6" fill="var(--_role)" />
        <BadgeSymbol state={state} ink="var(--_on)" />
      </svg>
    )
  } else if (variant === "circle") {
    svg = (
      <svg viewBox="0 0 100 100" width={px} height={px} focusable="false">
        <circle cx="50" cy="50" r="48" fill="var(--_role)" />
        <g transform="translate(17.62 22) scale(0.875)">
          <Toolbox uid={uid} box="var(--_on)" chev="var(--_role)" cursor="var(--_role)" />
          <rect x="47" y="3" width="24" height="24" rx="6" fill="var(--_ctr)" />
          <BadgeSymbol state={state} ink="var(--_on-ctr)" />
        </g>
      </svg>
    )
  } else {
    const tinted = variant === "tinted"
    const tile = tinted ? "var(--_ctr)" : "var(--_role)"
    const ink = tinted ? "var(--_on-ctr)" : "var(--_on)"
    const p = { fill: "none", stroke: ink, strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
    svg = (
      <svg viewBox="0 0 64 64" width={px} height={px} focusable="false">
        <rect width="64" height="64" rx="14" fill={tile} />
        <path d="M17 23l10 9-10 9" {...p} />
        {state === "success" && <path d="M35 33l5 5 10-10" {...p} />}
        {state === "info" && (
          <>
            <path d="M42 31v10" {...p} />
            <circle cx="42" cy="21" r="4" fill={ink} />
          </>
        )}
        {state === "warning" && (
          <>
            <path d="M42 23v10" {...p} />
            <circle cx="42" cy="43" r="4" fill={ink} />
          </>
        )}
        {state === "error" && <path d="M35 25l14 14M49 25L35 39" {...p} />}
      </svg>
    )
  }

  return (
    <span
      data-slot="state-mark"
      data-state={state}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn("inline-flex flex-none align-middle leading-none", className)}
      style={vars as React.CSSProperties}
    >
      {svg}
    </span>
  )
}

export { AIT_STATE_LABELS }
