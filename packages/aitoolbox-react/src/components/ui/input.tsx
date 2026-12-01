// Vendored from ReUI (MIT, keenthemes/reui), Radix base, Nova style. See ../README.md.
import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "ait-field h-14 w-full min-w-0 rounded-xs border border-input bg-transparent px-4 type-body-large text-on-surface outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-on-surface-variant hover:border-on-surface focus-visible:border-primary focus-visible:shadow-[inset_0_0_0_1px_var(--primary)] aria-invalid:border-error aria-invalid:shadow-[inset_0_0_0_1px_var(--md-sys-color-error)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-on-surface/12 disabled:text-on-surface/38 file:inline-flex file:h-8 file:border-0 file:bg-transparent file:type-label-large file:text-on-surface",
        className
      )}
      {...props}
    />
  )
}

export { Input }
