/** The four feedback states. Info is the one status that uses primary; lime and teal are never a status. */
export type AitState = "success" | "info" | "warning" | "error"
export type AitStateOrPending = AitState | "pending"

export const AIT_STATE_LABELS: Record<AitStateOrPending, string> = {
  success: "Success",
  info: "Information",
  warning: "Warning",
  error: "Error",
  pending: "Loading",
}

/** Tailwind classes for a state's container pair (chips, banners, tiles). */
export const AIT_STATE_CONTAINER: Record<AitState, string> = {
  success: "bg-success-container text-on-success-container",
  info: "bg-primary-container text-on-primary-container",
  warning: "bg-warning-container text-on-warning-container",
  error: "bg-error-container text-on-error-container",
}

/** CSS custom properties the state mark reads: role, on-role, container, on-container. */
export const AIT_STATE_VARS: Record<AitState, Record<string, string>> = {
  success: { "--_role": "var(--md-sys-color-success)", "--_on": "var(--md-sys-color-on-success)", "--_ctr": "var(--md-sys-color-success-container)", "--_on-ctr": "var(--md-sys-color-on-success-container)" },
  info: { "--_role": "var(--md-sys-color-primary)", "--_on": "var(--md-sys-color-on-primary)", "--_ctr": "var(--md-sys-color-primary-container)", "--_on-ctr": "var(--md-sys-color-on-primary-container)" },
  warning: { "--_role": "var(--md-sys-color-warning)", "--_on": "var(--md-sys-color-on-warning)", "--_ctr": "var(--md-sys-color-warning-container)", "--_on-ctr": "var(--md-sys-color-on-warning-container)" },
  error: { "--_role": "var(--md-sys-color-error)", "--_on": "var(--md-sys-color-on-error)", "--_ctr": "var(--md-sys-color-error-container)", "--_on-ctr": "var(--md-sys-color-on-error-container)" },
}
