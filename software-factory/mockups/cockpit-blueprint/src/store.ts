import { useSyncExternalStore } from "react"
import { CHANGES, ROLES, TASKS, type Change, type Domain, type RoleId, type TabId, type Task } from "@/data"

export type Open = { kind: "change" | "app" | "task"; id: string } | null
interface State {
  role: RoleId; domain: "all" | Domain; tab: TabId; open: Open
  /** Decisions taken in the mockup: id → yes / no. */
  decided: Record<string, "yes" | "no">
  /** Stops switched on, by scope id. */
  stops: Record<string, boolean>
  rerouted: boolean
}
const initial = (): State => ({ role: "arch", domain: "all", tab: "work", open: null, decided: {}, stops: {}, rerouted: true })
let state = initial()
const subs = new Set<() => void>()
const set = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((f) => f()) }

export const useStore = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => state)
export const actions = {
  role: (role: RoleId) => set({ role, tab: ROLES[role].home, open: null }),
  domain: (domain: State["domain"]) => set({ domain }),
  tab: (tab: TabId) => set({ tab, open: null }),
  open: (open: Open, tab?: TabId) => set(tab ? { open, tab } : { open }),
  decide: (id: string, answer: "yes" | "no") => set({ decided: { ...state.decided, [id]: answer }, ...(id === "T-OPS-1" ? { rerouted: answer === "yes" } : {}) }),
  undo: (id: string) => { const d = { ...state.decided }; delete d[id]; set({ decided: d }) },
  stop: (id: string, on: boolean) => set({ stops: { ...state.stops, [id]: on } }),
  reset: () => set(initial()),
}

const inDomain = (s: State, d: Domain) => s.domain === "all" || s.domain === d
/** The stage a change is at, once the decisions of the mockup are applied. */
export const stageOf = (s: State, c: Change) => c.at + (c.gate && s.decided[c.id] === "yes" ? 1 : 0)
export const gateOpen = (s: State, c: Change) => !!c.gate && !s.decided[c.id]
export const visibleChanges = (s: State) => CHANGES.filter((c) => inDomain(s, c.domain))
/** What waits for the current role: gates of changes, then the other decisions. */
export const myWork = (s: State): ({ kind: "change"; c: Change } | { kind: "task"; t: Task })[] => [
  ...CHANGES.filter((c) => c.gate?.role === s.role && gateOpen(s, c) && inDomain(s, c.domain)).map((c) => ({ kind: "change" as const, c })),
  ...TASKS.filter((t) => t.role === s.role && !s.decided[t.id] && inDomain(s, t.domain)).map((t) => ({ kind: "task" as const, t })),
].sort((a, b) => Number(!!(b.kind === "change" ? b.c.urgent : b.t.urgent)) - Number(!!(a.kind === "change" ? a.c.urgent : a.t.urgent)))
