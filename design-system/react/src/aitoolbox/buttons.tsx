import * as React from "react"
import { PlayIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type ButtonProps = React.ComponentProps<typeof Button>

/**
 * RunButton — the single action that starts work (Run, Deploy, Apply, New run): the Sweep lime tertiary-container with
 * the Sweep purple label and play icon (10.4 : 1), no edge. At most one per screen, never in a dialog.
 */
export function RunButton({ children, size, ...props }: Omit<ButtonProps, "variant">) {
  return (
    <Button variant="run" size={size} {...props}>
      <PlayIcon aria-hidden className="fill-current" />
      {children}
    </Button>
  )
}

/** RunTextButton — row run action (Re-run): a text button in primary, the play icon in a 22 px lime disc. */
export function RunTextButton({ children, ...props }: Omit<ButtonProps, "variant">) {
  return (
    <Button variant="run-text" {...props}>
      <span aria-hidden className="inline-flex size-[22px] items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
        <PlayIcon className="size-3 fill-current" />
      </span>
      {children}
    </Button>
  )
}

/**
 * IconButton — 40 px circle, 24 px icon, always named: the label is the aria-label and the plain tooltip (format A).
 * `appearance`: standard (no fill, on-surface-variant), filled (primary), tonal (secondary-container), outlined.
 * Toggles pass `pressed` (aria-pressed; the selected standard state takes primary).
 */
export function IconButton({
  label,
  appearance = "standard",
  pressed,
  tooltip = true,
  className,
  size = "icon",
  ...props
}: Omit<ButtonProps, "variant" | "aria-label"> & {
  label: string
  appearance?: "standard" | "filled" | "tonal" | "outlined"
  pressed?: boolean
  tooltip?: boolean
}) {
  const variant = ({ standard: "standard", filled: "default", tonal: "secondary", outlined: "outline" } as const)[appearance]
  const button = (
    <Button
      variant={variant}
      size={size}
      aria-label={label}
      aria-pressed={pressed}
      className={cn(appearance === "outlined" && "text-on-surface-variant", className)}
      {...props}
    />
  )
  if (!tooltip) return button
  return (
    <Tooltip delayDuration={500}>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/**
 * DisabledReason — a disabled action that explains itself: aria-disabled (stays focusable), the reason as a plain
 * tooltip (format E) and as a persistent hidden description.
 */
export function DisabledReason({ reason, children }: { reason: string; children: React.ReactElement<Record<string, unknown>> }) {
  const id = React.useId()
  const child = React.cloneElement(children, {
    "aria-disabled": true,
    "aria-describedby": id,
    disabled: undefined,
    onClick: (e: React.MouseEvent) => e.preventDefault(),
  })
  return (
    <Tooltip delayDuration={500}>
      <TooltipTrigger asChild>{child}</TooltipTrigger>
      <TooltipContent className="max-w-70">{reason}</TooltipContent>
      <span id={id} className="sr-only">
        {reason}
      </span>
    </Tooltip>
  )
}
