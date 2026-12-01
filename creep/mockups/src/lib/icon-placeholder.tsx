// Resolves ReUI's <IconPlaceholder lucide="..."/> to lucide-react icons (the shadcn CLI does this at install time).
import type { ComponentProps } from "react"
import { ArrowDownIcon, ArrowLeftIcon, ArrowLeftToLineIcon, ArrowRightIcon, ArrowRightToLineIcon, ArrowUpIcon, CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon, ChevronsUpDownIcon, Loader2Icon, PinOffIcon, PlusIcon, Settings2Icon } from "lucide-react"

const icons = { ArrowDownIcon, ArrowLeftIcon, ArrowLeftToLineIcon, ArrowRightIcon, ArrowRightToLineIcon, ArrowUpIcon, CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon, ChevronsUpDownIcon, Loader2Icon, PinOffIcon, PlusIcon, Settings2Icon } as const

export function IconPlaceholder({ lucide, tabler: _t, hugeicons: _h, phosphor: _p, remixicon: _r, ...props }: {
  lucide: string; tabler?: string; hugeicons?: string; phosphor?: string; remixicon?: string
} & ComponentProps<"svg">) {
  const Icon = icons[lucide as keyof typeof icons]
  return Icon ? <Icon {...props} /> : null
}
