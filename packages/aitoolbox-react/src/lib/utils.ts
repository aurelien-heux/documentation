import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// tailwind-merge must know the AIToolbox utilities, or `type-label-large` and `text-on-primary` would be read as
// conflicting font sizes / colours and dropped.
const twMerge = extendTailwindMerge<"ait-type">({
  extend: {
    classGroups: {
      "ait-type": [
        {
          type: [
            "display-large", "display-medium", "display-small", "headline-large", "headline-medium", "headline-small",
            "title-large", "title-medium", "title-small", "body-large", "body-medium", "body-small", "label-large",
            "label-medium", "label-small", "code",
          ],
        },
      ],
      shadow: [{ shadow: ["elevation-1", "elevation-2", "elevation-3", "elevation-4", "elevation-5"] }],
    },
    // A type-* set later in the list replaces earlier size, line-height, weight, tracking and family utilities.
    conflictingClassGroups: {
      "ait-type": ["font-size", "leading", "font-weight", "tracking", "font-family"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

let uid = 0
/** Stable-enough unique ids for SVG masks when React's useId is not available (outside components). */
export function aitUid(prefix = "ait") {
  uid += 1
  return `${prefix}-${uid}`
}
