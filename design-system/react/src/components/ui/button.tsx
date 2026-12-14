// Vendored from ReUI (MIT, keenthemes/reui), Radix base, Nova style. See ../README.md.
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

// AIToolbox button rules (design-system/core/component-rules.md › Button): 40 px, radius-lg 16 px (never a pill), label-large
// in Toolbox Type, 24 px padding (16 px with a leading icon). One filled primary decision per screen, tonal beside it; Run
// is the lime tertiary-container with the Sweep purple label (one per screen, never in a dialog); destructive is a text
// button in error, never a filled red. State layers use the content colour (6 % hover, 10 % pressed); the keyboard
// focus ring is 2 px primary with a 2 px gap.
const buttonVariants = cva(
  "ait-focus ait-state group/button relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent font-ui type-label-large transition-[background-color,box-shadow,color] duration-150 ease-emphasized select-none disabled:pointer-events-none disabled:bg-on-surface/12 disabled:text-on-surface/38 disabled:shadow-none disabled:border-transparent aria-disabled:cursor-not-allowed aria-disabled:bg-on-surface/12 aria-disabled:text-on-surface/38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      variant: {
        /** Filled primary: the one decision on a screen. */
        default: "bg-primary text-primary-foreground",
        /** Tonal: the pale purple secondary-container, beside the filled one. */
        secondary: "bg-secondary text-secondary-foreground",
        /** Elevated: on tinted grounds. */
        elevated: "bg-surface-container-lowest text-primary shadow-elevation-1 [--ait-layer:var(--primary)] hover:shadow-elevation-2",
        /** Outlined: low emphasis. */
        outline: "border-outline bg-transparent text-primary [--ait-layer:var(--primary)] aria-expanded:[--ait-layer-o:10%]",
        /** Text: lowest emphasis, the dialog dismiss. */
        ghost: "bg-transparent text-primary [--ait-layer:var(--primary)] px-3 aria-expanded:[--ait-layer-o:10%]",
        /** Destructive: a text button in error. */
        destructive: "bg-transparent text-error px-3",
        /** Standard icon button: no fill, on-surface-variant; the selected toggle takes primary. */
        standard: "bg-transparent text-on-surface-variant [--ait-layer:var(--primary)] aria-pressed:text-primary aria-expanded:[--ait-layer-o:10%]",
        link: "h-auto bg-transparent px-0 text-primary underline-offset-4 hover:underline [background-image:none]",
        /** Run: the single action that starts work (Run, Deploy, Apply, New run). Lead with the play icon. */
        run: "bg-tertiary-container text-on-tertiary-container [&_svg]:text-on-tertiary-container",
        /** Row run action (Re-run): text in primary; RunTextButton puts the play icon in a lime disc. */
        "run-text": "bg-transparent text-primary [--ait-layer:var(--primary)] px-3",
      },
      size: {
        default: "h-10 px-6 has-[>svg:first-child]:pl-4 has-[>[data-icon=inline-start]]:pl-4 has-[>[data-icon=inline-end]]:pr-4",
        xs: "h-7 gap-1 rounded-sm px-3 type-label-medium [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 gap-1.5 rounded-md px-4 has-[>svg:first-child]:pl-3 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 px-8 has-[>svg:first-child]:pl-6",
        icon: "size-10 rounded-full p-0 [&_svg:not([class*='size-'])]:size-6",
        "icon-xs": "size-6 rounded-full p-0 [&_svg:not([class*='size-'])]:size-4",
        "icon-sm": "size-8 rounded-full p-0 [&_svg:not([class*='size-'])]:size-5",
        "icon-lg": "size-12 rounded-full p-0 [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
