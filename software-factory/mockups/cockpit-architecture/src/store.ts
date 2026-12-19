import { useSyncExternalStore } from "react"
import { ITEMS, ROLES, TASKS, decider, type Domain, type Item, type RoleId, type TabId, type Task } from "@/data"

export type Open = { kind: "item" | "task" | "wagon"; id: string } | null
interface State {
  role: RoleId; domain: "all" | Domain; tab: TabId; open: Open
  decided: Record<string, "yes" | "no">
  stops: Record<string, boolean>
  remarks: Record<string, "accepted" | "set aside">
  asked: string[]
}
const initial = (): State => ({ role: "leadba", domain: "all", tab: "actions", open: null, decided: {}, stops: {}, remarks: {}, asked: [] })
let state = initial()
const subs = new Set<() => void>()
const set = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((f) => f()) }
export const useStore = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => state)
export const actions = {
  role: (role: RoleId) => set({ role, tab: ROLES[role].home, open: null }),
  domain: (domain: State["domain"]) => set({ domain }),
  tab: (tab: TabId) => set({ tab, open: null }),
  open: (open: Open, tab?: TabId) => set(tab ? { open, tab } : { open }),
  decide: (id: string, a: "yes" | "no") => set({ decided: { ...state.decided, [id]: a } }),
  undo: (id: string) => { const d = { ...state.decided }; delete d[id]; set({ decided: d }) },
  stop: (id: string, on: boolean) => set({ stops: { ...state.stops, [id]: on } }),
  remark: (id: string, a: "accepted" | "set aside") => set({ remarks: { ...state.remarks, [id]: a } }),
  ask: (text: string) => set({ asked: [text, ...state.asked] }),
  reset: () => set(initial()),
}
export type S = State
const inDomain = (s: State, d: Domain) => s.domain === "all" || s.domain === d
/** The open step of an item once the decisions of the mockup are applied. */
export const stepOf = (s: State, i: Item) => i.at + (i.question && s.decided[i.id] === "yes" ? 1 : 0)
export const gateOpen = (s: State, i: Item) => !!i.question && !s.decided[i.id]
export const visibleItems = (s: State) => ITEMS.filter((i) => inDomain(s, i.domain))
export const myActions = (s: State): ({ kind: "item"; i: Item } | { kind: "task"; t: Task })[] => [
  ...ITEMS.filter((i) => gateOpen(s, i) && decider(i) === s.role && inDomain(s, i.domain)).map((i) => ({ kind: "item" as const, i })),
  ...TASKS.filter((t) => t.role === s.role && !s.decided[t.id] && inDomain(s, t.domain)).map((t) => ({ kind: "task" as const, t })),
].sort((a, b) => Number(!!(b.kind === "item" ? b.i.urgent : b.t.urgent)) - Number(!!(a.kind === "item" ? a.i.urgent : a.t.urgent)))
