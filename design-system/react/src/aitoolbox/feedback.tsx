import * as React from "react"
import { XIcon } from "lucide-react"
import { toast as sonnerToast, Toaster as Sonner, type ExternalToast } from "sonner"
import { cn } from "@/lib/utils"
import { useTheme } from "@/lib/theme"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/reui/alert"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { StateMark } from "./state-mark"
import type { AitState } from "./state"

/**
 * EmptyState — table-, panel- or page-level: the 56–96 px circle state mark (or a feature mark), a title-medium line,
 * one body line, and at most one action. Pages use 72–96 px, panels 56–64 px.
 */
export function EmptyState({
  state = "info",
  media,
  title,
  children,
  action,
  size = 64,
  className,
}: {
  state?: AitState
  /** Replaces the state mark, e.g. a FeatureMark at 64 px for a first-use state. */
  media?: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
  action?: React.ReactNode
  size?: number
  className?: string
}) {
  return (
    <div data-slot="empty-state" className={cn("flex flex-col items-center gap-3 px-6 py-8 text-center", className)}>
      {media ?? <StateMark state={state} variant="circle" size={size} />}
      <h3 className="type-title-medium text-on-surface">{title}</h3>
      {children && <p className="max-w-sm type-body-medium text-on-surface-variant">{children}</p>}
      {action && <div className="mt-1">{action}</div>}
    </div>
  )
}

const ALERT_VARIANT = { success: "success", info: "info", warning: "warning", error: "destructive" } as const

/**
 * Banner — inline alert: the state container, a 24 px badge state mark, title-small, one line of body, an optional
 * action (text button) and an optional dismiss. role="alert" for errors and warnings, "status" otherwise.
 */
export function Banner({
  state,
  title,
  children,
  action,
  onDismiss,
  className,
}: {
  state: AitState
  title?: React.ReactNode
  children?: React.ReactNode
  action?: React.ReactNode
  onDismiss?: () => void
  className?: string
}) {
  return (
    <Alert
      variant={ALERT_VARIANT[state]}
      role={state === "error" || state === "warning" ? "alert" : "status"}
      className={cn("grid-cols-[auto_1fr] gap-x-3 [&>[data-slot=state-mark]]:row-span-2 [&>[data-slot=state-mark]]:self-start", className)}
    >
      <StateMark state={state} variant="badge" size={24} />
      {title && <AlertTitle>{title}</AlertTitle>}
      {children && <AlertDescription>{children}</AlertDescription>}
      {(action || onDismiss) && (
        <AlertAction>
          {action}
          {onDismiss && (
            <Button variant="standard" size="icon-sm" aria-label="Dismiss" onClick={onDismiss} className="text-current">
              <XIcon />
            </Button>
          )}
        </AlertAction>
      )}
    </Alert>
  )
}

/**
 * Toaster — the snackbar: inverse-surface ground, inverse-on-surface text, one action in inverse-primary, radius-xs,
 * elevation-3, 4–10 s, never stacked (one visible). The leading mark is drawn in the opposite theme so it reads on the
 * inverse ground. Mount once near the root; call `snackbar(...)`.
 */
export function Toaster(props: React.ComponentProps<typeof Sonner>) {
  const { resolvedTheme } = useTheme()
  return (
    <Sonner
      theme={resolvedTheme}
      visibleToasts={1}
      position="bottom-center"
      gap={8}
      offset={16}
      toastOptions={{
        unstyled: true,
        duration: 6000,
        classNames: {
          toast:
            "flex w-[min(600px,calc(100vw-32px))] min-w-[344px] max-sm:min-w-0 items-center gap-3 rounded-xs bg-inverse-surface px-4 py-3 min-h-12 text-inverse-on-surface shadow-elevation-3 font-sans",
          title: "type-body-medium",
          description: "type-body-small opacity-80",
          content: "flex-1",
          actionButton:
            "ait-focus ait-state ml-auto h-9 shrink-0 rounded-lg px-3 font-ui type-label-large text-inverse-primary",
          cancelButton: "ait-focus ait-state h-9 shrink-0 rounded-lg px-3 font-ui type-label-large text-inverse-on-surface",
          closeButton: "text-inverse-on-surface",
        },
      }}
      {...props}
    />
  )
}

/** Shows a snackbar. role="status" (polite); never for an error that needs a decision (use a dialog). */
export function snackbar(
  message: React.ReactNode,
  options: ExternalToast & { state?: AitState; action?: { label: string; onClick: () => void } } = {}
) {
  const { state, ...rest } = options
  return sonnerToast(message, {
    ...rest,
    icon: state ? <InverseMark state={state} /> : undefined,
  })
}
snackbar.dismiss = sonnerToast.dismiss

function InverseMark({ state }: { state: AitState }) {
  const { resolvedTheme } = useTheme()
  return (
    <span className={cn("inline-flex", resolvedTheme === "dark" ? "light" : "dark")}>
      <StateMark state={state} variant="badge" size={24} />
    </span>
  )
}

/**
 * ConfirmDialog — a basic dialog: optional 32 px state mark beside the title, one line of supporting text, a text
 * dismiss and ONE filled primary confirm (a delete is a text button in error, never a filled red; never the Run button).
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  state,
  title,
  children,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  state?: AitState
  title: React.ReactNode
  children?: React.ReactNode
  confirmLabel: string
  cancelLabel?: string
  /** Confirm is a text button in error. */
  destructive?: boolean
  onConfirm: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <div className="flex items-center gap-3">
            {state && <StateMark state={state} variant="badge" size={32} />}
            <DialogTitle>{title}</DialogTitle>
          </div>
          {children && <DialogDescription>{children}</DialogDescription>}
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">{cancelLabel}</Button>
          </DialogClose>
          <Button
            variant={destructive ? "destructive" : "default"}
            onClick={() => {
              onConfirm()
              onOpenChange(false)
            }}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
