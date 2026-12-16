import type { ReactNode } from "react"
import {
  AIT_DESTINATIONS, AppHeader, AppShell, Badge, Banner, Button, NavigationRail, Select, SelectContent, SelectGroup, SelectItem, SelectLabel,
  SelectTrigger, SelectValue, Tabs, TabsList, TabsTrigger, snackbar, type NavDestination,
} from "@aitoolbox/react"

import { E, run, useEngine } from "@/engine"

// The Software Factory is one more module of the toolbox: a destination on the AIToolbox rail, with its feature mark.
const DESTINATIONS: NavDestination[] = [...AIT_DESTINATIONS, { id: "factory", label: "Factory", feature: "factory" }]

const SUMMARY: Record<string, string> = {
  todo: "What waits for you, most urgent first",
  proj: "Needs sliced into tickets, MVPs, planning and risks",
  items: "Every item of the domain, step by step",
  wag: "Release wagons: what leaves, when, and its checks",
  kpi: "Delivery, agents and people, on the same measures",
  kb: "Rules, capabilities and technical documentation",
  conf: "Levels of autonomy, default stops and limits",
}

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()

/** The message of the last action, with Undo and "Turn this into a rule" when they apply. */
export function Flash() {
  useEngine()
  const f = E.flash()
  if (!f) return null
  return (
    <Banner
      state={f.warn ? "warning" : "success"}
      action={(f.undo || f.teach) && (
        <>
          {f.undo && <Button variant="ghost" size="sm" onClick={() => E.X("undo")}>Undo</Button>}
          {f.teach && <Button variant="ghost" size="sm" onClick={() => run("teach")}>Turn this into a rule</Button>}
        </>
      )}
    >
      {f.text}
    </Banner>
  )
}

/** The role and domain switch of the mockup: it stands for signing in as someone else. */
function ViewAs() {
  const S = E.S
  const wide = E.WIDE[S.role] as string[] | undefined
  const domains: [string, string][] = wide
    ? [["all", S.role === "hod" ? "Your domains" : "All domains"], ...wide.map((d): [string, string] => [d, E.DOM[d].n])]
    : E.DK.map((d: string): [string, string] => [d, E.DOM[d].n])
  const domain = wide ? S.wide : S.dom
  return (
    <div className="flex flex-none items-center gap-2 pb-1">
      <Select value={domain} onValueChange={(v) => E.setDomain(v)}>
        <SelectTrigger className="w-40" aria-label="Domain"><SelectValue>{domains.find((d) => d[0] === domain)?.[1]}</SelectValue></SelectTrigger>
        <SelectContent>{domains.map(([id, n]) => <SelectItem key={id} value={id}>{n}</SelectItem>)}</SelectContent>
      </Select>
      <Select value={S.role} onValueChange={(v) => E.setRole(v)}>
        <SelectTrigger className="w-48" aria-label="View as"><SelectValue>{E.ROLE[S.role]}</SelectValue></SelectTrigger>
        <SelectContent>
          {E.GROUPS.map(([group, roles]: [string, string[]]) => (
            <SelectGroup key={group}>
              <SelectLabel>{group}</SelectLabel>
              {roles.map((r) => <SelectItem key={r} value={r}>{E.ROLE[r]}</SelectItem>)}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

/**
 * The cockpit inside the AIToolbox shell: the toolbox header and rail frame it, the page context names the section,
 * and the sections of the cockpit are tabs at the top of the page area.
 */
export function ModuleShell({ children }: { children: ReactNode }) {
  useEngine()
  const S = E.S, r = E.R(), role = E.ROLE[S.role] as string, count = E.badge()
  const later = () => snackbar("The assistant arrives in a later slice of this rebuild.")
  return (
    <div className="h-dvh">
      <AppShell
        header={<AppHeader feature={`Software Factory · ${E.TITLE(r.tab)}`} summary={SUMMARY[r.tab]} user={{ name: role, role: E.scopeName(), initials: initials(role) }} onAsk={later} onAssistant={later} onSearch={() => snackbar("Search arrives in a later slice of this rebuild.")} />}
        rail={<NavigationRail active="factory" onSelect={() => {}} destinations={DESTINATIONS} />}
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-4">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <Tabs value={r.tab} onValueChange={(t) => E.openTab(t)} className="min-w-0 flex-1">
              <TabsList variant="line" aria-label="Cockpit sections">
                {E.NAV.map(([id, label]: [string, string]) => (
                  <TabsTrigger key={id} value={id}>
                    {label}
                    {id === "todo" && count > 0 && <Badge size="sm" aria-label={`${count} waiting`}>{count}</Badge>}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <ViewAs />
          </div>
          {children}
          <p className="type-body-small text-on-surface-variant">
            Mockup with made-up data. Nothing is sent to Jira, ServiceNow or the knowledge base.{" "}
            {S.log.length > 0 && <Button variant="link" size="sm" onClick={() => E.resetAll()}>Reset the mockup</Button>}
          </p>
        </div>
      </AppShell>
    </div>
  )
}
