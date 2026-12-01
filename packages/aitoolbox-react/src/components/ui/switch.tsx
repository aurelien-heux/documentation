// Vendored from ReUI (MIT, keenthemes/reui), Radix base, Nova style. See ../README.md.
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Switch as SwitchPrimitive } from "radix-ui"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "ait-focus peer group/switch relative inline-flex h-8 w-[52px] shrink-0 items-center rounded-full border-2 transition-colors duration-150 data-checked:border-primary data-checked:bg-primary data-unchecked:border-outline data-unchecked:bg-surface-container-highest after:absolute after:-inset-x-2 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-38",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full transition-all duration-150 ease-emphasized data-unchecked:ml-[6px] data-unchecked:size-4 data-unchecked:bg-outline data-checked:ml-[22px] data-checked:size-6 data-checked:bg-on-primary"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
