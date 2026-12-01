// Vendored from ReUI (MIT, keenthemes/reui), Radix base, Nova style. See ../README.md.
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-sm bg-surface-container-highest", className)}
      {...props}
    />
  )
}

export { Skeleton }
