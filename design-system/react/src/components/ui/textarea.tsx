// Vendored from ReUI (MIT, keenthemes/reui), Radix base, Nova style. See ../README.md.
import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "ait-field field-sizing-content flex min-h-24 w-full rounded-xs border border-input bg-transparent px-4 py-4 type-body-large text-on-surface outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-on-surface-variant hover:border-on-surface focus-visible:border-primary focus-visible:shadow-[inset_0_0_0_1px_var(--primary)] aria-invalid:border-error aria-invalid:shadow-[inset_0_0_0_1px_var(--md-sys-color-error)] disabled:cursor-not-allowed disabled:border-on-surface/12 disabled:text-on-surface/38",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
