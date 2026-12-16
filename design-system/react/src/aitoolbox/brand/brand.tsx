import * as React from "react"
import { cn } from "@/lib/utils"
import { FEATURE_SVG, LOGO_SVG, type SvgData } from "./svg-data"

function useSvgUid() {
  return React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
}

function InlineSvg({
  data,
  height,
  uid,
  className,
  label,
}: {
  data: SvgData
  height: number
  uid: string
  className?: string
  label?: string
}) {
  const [, , w, h] = data.viewBox.split(/\s+/).map(Number)
  return (
    <svg
      viewBox={data.viewBox}
      height={height}
      width={(height * w) / h}
      className={cn(data.cls, className)}
      style={{ overflow: "visible" }}
      focusable="false"
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: data.body.replaceAll("__UID__", `${uid}-`) }}
    />
  )
}

/**
 * - `horizontal` default lockup · `stacked` square slots and splash screens
 * - `mark` the toolbox prompt with the AI badge, from 24 px · `mark-plain` without the badge, under 24 px
 * - `wordmark` "AIToolbox", outlined (never retyped)
 */
export type LogoVariant = keyof typeof LOGO_SVG

const LOGO_HEIGHT: Record<LogoVariant, number> = { horizontal: 44, stacked: 96, mark: 32, "mark-plain": 24, wordmark: 24 }

/**
 * Logo — the toolbox-prompt mark and its lockups, drawn from the design-system files with the logo tokens: the night box
 * on light grounds and the lavender box on dark grounds, without picking a file. Under 32 px use the plain mark.
 */
export function Logo({
  variant = "horizontal",
  size,
  label = "AIToolbox",
  className,
}: {
  variant?: LogoVariant
  /** Rendered height in px. Defaults: horizontal 44, stacked 96, mark 32, mark-plain 24, wordmark 24. */
  size?: number
  label?: string
  className?: string
}) {
  const uid = useSvgUid()
  return (
    <span data-slot="logo" className={cn("inline-flex flex-none leading-none", className)}>
      <InlineSvg data={LOGO_SVG[variant]} height={size ?? LOGO_HEIGHT[variant]} uid={uid} label={label} />
    </span>
  )
}

export type FeatureName = keyof typeof FEATURE_SVG

/**
 * FeatureMark — Sweep, Environments, Docs, Catalog, Factory, Architecture, Chatbot (the brace box) and Notifications. 24 px in the
 * navigation, 32–48 in feature headers, 64+ in empty states. The light and dark files are drawn as designed (never
 * recoloured); the theme class decides which one shows. `motion="loop"` for a working state (one per screen at most);
 * under reduced motion the static mark shows.
 */
export function FeatureMark({
  feature,
  size = 24,
  motion = "static",
  label,
  className,
}: {
  feature: FeatureName
  size?: number
  motion?: "static" | "loop"
  /** Accessible name; leave empty when a visible label sits next to the mark. */
  label?: string
  className?: string
}) {
  const uid = useSvgUid()
  const set = FEATURE_SVG[feature]
  return (
    <span
      data-slot="feature-mark"
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn("inline-flex flex-none leading-none", className)}
    >
      {(["light", "dark"] as const).map((theme) => (
        <span key={theme} className={theme === "light" ? "contents dark:hidden" : "hidden dark:contents"}>
          {motion === "loop" ? (
            <>
              <InlineSvg data={set[theme].loop} height={size} uid={`${uid}${theme}l`} className="motion-reduce:hidden" />
              <InlineSvg data={set[theme].static} height={size} uid={`${uid}${theme}s`} className="hidden motion-reduce:inline" />
            </>
          ) : (
            <InlineSvg data={set[theme].static} height={size} uid={`${uid}${theme}`} />
          )}
        </span>
      ))}
    </span>
  )
}

/**
 * ChatbotMark — the assistant's avatar, the `{ >_ }` brace box. Never the brand mark, never below 24 px: 24 in a message,
 * 32 in the assistant header, 48 in a launcher.
 */
export function ChatbotMark({ size = 24, label, className }: { size?: number; label?: string; className?: string }) {
  return <FeatureMark feature="chatbot" size={Math.max(24, size)} label={label} className={className} />
}
