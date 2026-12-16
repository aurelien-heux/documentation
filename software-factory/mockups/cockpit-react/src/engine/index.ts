import { useSyncExternalStore } from "react"
import { createEngine } from "./engine.js"

/** One engine for the app: the state `E.S`, the selectors and the actions of the mockup. */
export const E: any = createEngine()

let version = 0
const listeners = new Set<() => void>()
E.subscribe(() => { version++; listeners.forEach((f) => f()) })
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f) } }

/** Re-renders the component each time the engine draws. */
export function useEngine() {
  useSyncExternalStore(subscribe, () => version)
  return E
}

/** Runs an engine action with the values of a form, and keeps an undo point. */
export function run(action: string, form: Record<string, unknown> = {}) {
  Object.keys(E.FORM).forEach((k) => delete E.FORM[k])
  Object.assign(E.FORM, form)
  E.act(() => E.X(action))
}

/** The values of the named fields of a form. */
export const values = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries()) as Record<string, string>
