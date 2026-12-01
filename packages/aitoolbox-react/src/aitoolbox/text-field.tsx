import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

/**
 * TextField — outlined, 56 px, radius-xs, the label floating on the border on the surface colour behind it (set
 * `labelBackground` inside a dialog or card). Resting 1 px outline; focused 2 px primary; error 2 px error with the label
 * and the helper in error, aria-invalid + aria-describedby. Code, keys, URLs and paths: `data` (Open Sans 600).
 * A visible label always — never a placeholder alone.
 */
export function TextField({
  label,
  helper,
  error,
  data,
  multiline,
  labelBackground = "var(--md-sys-color-surface)",
  className,
  id,
  ...props
}: Omit<React.ComponentProps<"input">, "size"> & {
  label: string
  helper?: React.ReactNode
  /** Error message: sets aria-invalid and replaces the helper. */
  error?: React.ReactNode
  /** Identifier values (keys, paths, URLs): Open Sans 600. */
  data?: boolean
  multiline?: boolean
  /** Colour behind the floating label: the container the field sits on. */
  labelBackground?: string
}) {
  const auto = React.useId()
  const fieldId = id ?? auto
  const helpId = `${fieldId}-help`
  const described = error || helper ? helpId : undefined
  const control = multiline ? (
    <Textarea
      id={fieldId}
      aria-invalid={error ? true : undefined}
      aria-describedby={described}
      className={cn(data && "ait-data")}
      {...(props as React.ComponentProps<"textarea">)}
    />
  ) : (
    <Input id={fieldId} aria-invalid={error ? true : undefined} aria-describedby={described} className={cn(data && "ait-data")} {...props} />
  )
  return (
    <div data-slot="text-field" className={cn("group/field relative grid gap-1", className)}>
      <div className="relative">
        {control}
        <label
          htmlFor={fieldId}
          style={{ background: labelBackground }}
          className={cn(
            "pointer-events-none absolute -top-2 left-3 px-1 type-body-small text-on-surface-variant transition-colors",
            "group-focus-within/field:text-primary",
            error && "text-error group-focus-within/field:text-error"
          )}
        >
          {label}
          {props.required && <span aria-hidden> *</span>}
        </label>
      </div>
      {(error || helper) && (
        <p id={helpId} role={error ? "alert" : undefined} className={cn("px-4 type-body-small", error ? "text-error" : "text-on-surface-variant")}>
          {error ?? helper}
        </p>
      )}
    </div>
  )
}
