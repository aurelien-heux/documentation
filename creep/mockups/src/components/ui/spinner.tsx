import type { ComponentProps } from "react"
import { LoaderCircleIcon } from "lucide-react"

/** Loading mark for the Data Grid; @aitoolbox/react has no spinner primitive yet. */
export function Spinner({ className = "", ...props }: ComponentProps<"svg">) {
  return <LoaderCircleIcon role="status" aria-label="Loading" className={`size-4 animate-spin motion-reduce:animate-none ${className}`} {...props} />
}
