import * as React from "react"
import { cn } from "@/lib/utils"

const clamp = (v: number) => Math.min(100, Math.max(0, v))

function progressAria(label: string, value?: number) {
  return {
    role: "progressbar" as const,
    "aria-label": label,
    "aria-valuenow": value == null ? undefined : Math.round(clamp(value)),
    "aria-valuemin": value == null ? undefined : 0,
    "aria-valuemax": value == null ? undefined : 100,
  }
}

/**
 * PenOrbit — the circular indicator: a violet arc with the teal pen at its head on a primary-container track. 48 px in
 * content, 24 px inline, 18 px inside a button. Indeterminate unless `value` (0–100) is given.
 */
export function PenOrbit({ size = 48, value, label = "Loading", className }: { size?: number; value?: number; label?: string; className?: string }) {
  const stroke = size <= 24 ? 5 : 4
  const pen = size <= 24 ? 4.5 : 3.6
  const sweep = value == null ? 190 : (clamp(value) / 100) * 360
  const c = 2 * Math.PI * 20
  return (
    <span data-slot="pen-orbit" className={cn("inline-flex flex-none align-middle", className)} style={{ width: size, height: size }} {...progressAria(label, value)}>
      <svg viewBox="0 0 48 48" width={size} height={size} focusable="false" aria-hidden>
        <circle cx="24" cy="24" r="20" fill="none" stroke="var(--md-sys-color-primary-container)" strokeWidth={stroke} />
        <g className={value == null ? "ait-po-spin" : undefined} transform={value == null ? undefined : `rotate(${sweep - 90} 24 24)`}>
          <circle cx="24" cy="24" r="20" fill="none" stroke="var(--md-sys-color-primary)" strokeWidth={stroke} strokeLinecap="round"
            strokeDasharray={`${(sweep / 360) * c} ${c}`} transform={`rotate(${-sweep} 24 24)`} />
          <circle cx="44" cy="24" r={pen} fill="var(--md-sys-color-ai)" />
        </g>
      </svg>
    </span>
  )
}

/**
 * GuideLine — the linear indicator (4 px): a dashed teal construction guide, the violet bar runs along it with the pen
 * on its edge. Indeterminate at the top of the app bar during navigation; `value` (0–100) for determinate.
 */
export function GuideLine({ value, label = "Loading", className }: { value?: number; label?: string; className?: string }) {
  return (
    <span data-slot="guide-line" className={cn("ait-gl", className)} data-indeterminate={value == null ? "" : undefined} {...progressAria(label, value)}>
      <span className="ait-gl-guide" />
      <span className="ait-gl-bar" style={{ width: value == null ? "30%" : `${clamp(value)}%` }}>
        <span className="ait-gl-pen" />
      </span>
    </span>
  )
}

/** WorkingDots — three dots on a 1.4 s rhythm: `run` (tertiary, a command executes) or `ai` (teal, a model thinks). */
export function WorkingDots({ kind = "run", label = "Working", className }: { kind?: "run" | "ai"; label?: string; className?: string }) {
  return (
    <span data-slot="working-dots" data-kind={kind} role="img" aria-label={label} className={cn("ait-dots", className)}>
      <span />
      <span />
      <span />
    </span>
  )
}

const BOX_PATH = "M44 22H14a10 10 0 0 0-10 10v16a10 10 0 0 0 10 10h36a10 10 0 0 0 10-10V32a10 10 0 0 0-10-10H44"

/**
 * ConstructorProgress — long operations with a known value (install, deploy, migration): the pen draws the box in
 * proportion to progress and at 100 % the toolbox fills. 64–96 px in dialogs and empty states.
 */
export function ConstructorProgress({ value, size = 72, label = "Progress", className }: { value: number; size?: number; label?: string; className?: string }) {
  const v = Math.round(clamp(value))
  return (
    <span data-slot="constructor-progress" className={cn("inline-flex flex-none", className)} {...progressAria(label, v)}>
      <svg viewBox="-4 2 76 64" height={size} width={(size * 76) / 64} focusable="false" aria-hidden className={cn("ait-cp overflow-visible", v >= 100 && "done")}>
        <rect x="4" y="22" width="56" height="36" rx="10" fill="none" stroke="var(--md-sys-color-ai)" strokeWidth="1" strokeDasharray="2 2" opacity=".45" />
        <path d="M21 23v-6a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v6" fill="none" stroke="var(--md-sys-color-ai)" strokeWidth="1" strokeDasharray="2 2" opacity=".6" />
        <g className="solid">
          <rect x="4" y="22" width="56" height="36" rx="10" fill="var(--md-sys-color-logo-box)" />
          <path d="M21 23v-6a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v6" fill="none" stroke="var(--md-sys-color-logo-box)" strokeWidth="6" strokeLinecap="round" />
          <path d="M17.5 33l8 7-8 7" fill="none" stroke="var(--md-sys-color-on-logo-box)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33.5 47h13" fill="none" stroke="var(--md-sys-color-logo-cursor)" strokeWidth="5.5" strokeLinecap="round" />
        </g>
        <path className="line" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - v} d={BOX_PATH} fill="none"
          stroke="var(--md-sys-color-ai)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="pen" r="2.6" fill="var(--md-sys-color-ai)" style={{ offsetDistance: `${v}%` }} />
        {v < 100 && (
          <text x="32" y="43" textAnchor="middle" fill="var(--md-sys-color-ai)" style={{ font: "600 11px var(--md-sys-typeface-plain)" }}>
            {v}%
          </text>
        )}
      </svg>
    </span>
  )
}

/**
 * BrandLoader "Constructor" — app-level waits only (boot, workspace switch), never inside a screen: the AI tag comes in,
 * guides appear, a teal pen draws the toolbox and the night box becomes solid; 4.8 s loop, or `once` for a splash.
 * 96 px for splash, 40 px minimum. Under reduced motion it shows the finished logo; the label carries the state.
 */
export function BrandLoader({ size = 96, once, label, className }: { size?: number; once?: boolean; label?: string; className?: string }) {
  const uid = "ldr" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const ai = { stroke: "var(--md-sys-color-ai)" }
  const line = { fill: "none", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, pathLength: 100, strokeDasharray: "100", ...ai }
  return (
    <span data-slot="brand-loader" role="status" className={cn("inline-flex flex-col items-center gap-3", className)}>
      <svg className={cn("ait-ldr", once && "once")} viewBox="-4 2 76 64" height={Math.max(40, size)} width={(Math.max(40, size) * 76) / 64} focusable="false" aria-hidden>
        <defs>
          <mask id={`${uid}-hole`} maskUnits="userSpaceOnUse" x="-4" y="2" width="76" height="64">
            <rect x="-4" y="2" width="76" height="64" fill="#fff" />
            <rect x="37" y="3" width="36" height="24" rx="7" fill="#000" />
          </mask>
          <clipPath id={`${uid}-tag`}>
            <rect x="39.5" y="5.5" width="31" height="19" rx="5" />
          </clipPath>
        </defs>
        <g className="o guide" opacity="0" fill="none" {...ai}>
          <rect x="4" y="22" width="56" height="36" strokeWidth=".8" strokeDasharray="2 2" />
          <path d="M-2 22h62M-2 58h62M4 16v48M60 16v48M21 11h22M21 11v12M43 11v12" strokeWidth=".8" strokeDasharray="2 2" />
          <path d="M4 20v4M60 20v4M2 22h4M2 58h4" strokeWidth="1.2" />
        </g>
        <g mask={`url(#${uid}-hole)`}>
          <rect className="fill" x="4" y="22" width="56" height="36" rx="10" fill="var(--md-sys-color-logo-box)" />
          <path className="fill" d="M21 23v-6a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v6" fill="none" stroke="var(--md-sys-color-logo-box)" strokeWidth="6" strokeLinecap="round" />
          <path className="fill" d="M17.5 33l8 7-8 7" fill="none" stroke="var(--md-sys-color-on-logo-box)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path className="blink" d="M33.5 47h13" fill="none" stroke="var(--md-sys-color-logo-cursor)" strokeWidth="5.5" strokeLinecap="round" />
        </g>
        <path className="o ln-box" d={BOX_PATH} {...line} />
        <path className="o ln-handle" d="M43 23v-6a6 6 0 0 0-6-6H27a6 6 0 0 0-6 6v6" {...line} />
        <path className="o ln-chev" d="M17.5 33l8 7-8 7" {...line} />
        <path className="o ln-cur" d="M33.5 47h13" {...line} />
        <circle className="pen" r="2.6" fill="var(--md-sys-color-ai)" />
        <g className="badge-in">
          <g className="badge-pulse">
            <rect x="39.5" y="5.5" width="31" height="19" rx="5" fill="var(--md-sys-color-logo-ai)" />
            <g clipPath={`url(#${uid}-tag)`}>
              <g className="la">
                <path fill="var(--md-sys-color-on-logo-ai)" d="M48.567 20.04 51.647 9.96H54.489L57.569 20.04H55.609L54.958 17.94H51.164L50.527 20.04ZM54.412 16.162 53.047 11.745 51.703 16.162Z" />
              </g>
              <g className="li">
                <path fill="var(--md-sys-color-on-logo-ai)" d="M58.689 20.04V9.96H60.593V20.04Z" />
              </g>
              <g className="sheen" opacity="0">
                <rect x="34" y="2" width="6" height="28" fill="#FFFFFF" transform="skewX(-20)" />
              </g>
            </g>
          </g>
        </g>
      </svg>
      {label ? <span className="type-title-small text-on-surface-variant">{label}</span> : <span className="sr-only">Loading</span>}
    </span>
  )
}
