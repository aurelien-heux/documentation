import type { ReactNode } from "react"
import {
  AIT_DESTINATIONS, AppHeader, AppShell, Badge, Button, NavigationRail, Select, SelectContent, SelectGroup, SelectItem, SelectLabel,
  SelectTrigger, SelectValue, Tabs, TabsList, TabsTrigger, snackbar, type NavDestination,
} from "@aitoolbox/react"
import { DOMAINS, ROLE_GROUPS, ROLES, TABS, type RoleId, type TabId } from "@/data"
import { actions, myWork, useStore } from "@/store"

const DESTINATIONS: NavDestination[] = [...AIT_DESTINATIONS, { id: "factory", label: "Factory", feature: "factory" }]
const initials = (name: string) => name.split(/[ /]+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()

/** The role and domain switch of the mockup: it stands for signing in as someone else. */
function ViewAs() {
  const s = useStore()
  return (
    <div className="flex flex-none items-center gap-2 pb-1">
      <Select value={s.domain} onValueChange={(v) => actions.domain(v as never)}>
        <SelectTrigger className="w-40" aria-label="Domain"><SelectValue>{s.domain === "all" ? "All domains" : s.domain}</SelectValue></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All domains</SelectItem>
          {DOMAINS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
        </SelectContent>
      </Select>
      <Select value={s.role} onValueChange={(v) => actions.role(v as RoleId)}>
        <SelectTrigger className="w-48" aria-label="View as"><SelectValue>{ROLES[s.role].name}</SelectValue></SelectTrigger>
        <SelectContent>
          {ROLE_GROUPS.map(([group, roles]) => (
            <SelectGroup key={group}>
              <SelectLabel>{group}</SelectLabel>
              {roles.map((r) => <SelectItem key={r} value={r}>{ROLES[r].name}</SelectItem>)}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export function ModuleShell({ children }: { children: ReactNode }) {
  const s = useStore(), role = ROLES[s.role], tab = TABS.find((t) => t[0] === s.tab)!, count = myWork(s).length
  const later = () => snackbar("The assistant is not part of this proposal.")
  return (
    <div className="h-dvh">
      <AppShell
        header={<AppHeader feature={`Software Factory · ${tab[1]}`} summary={tab[2]} user={{ name: role.name, role: role.job, initials: initials(role.name) }} onAsk={later} onAssistant={later} onSearch={() => snackbar("Search is not part of this proposal.")} />}
        rail={<NavigationRail active="factory" onSelect={() => {}} destinations={DESTINATIONS} />}
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-4">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <Tabs value={s.tab} onValueChange={(t) => actions.tab(t as TabId)} className="min-w-0 flex-1">
              <TabsList variant="line" aria-label="Cockpit sections">
                {TABS.map(([id, label]) => (
                  <TabsTrigger key={id} value={id}>
                    {label}
                    {id === "work" && count > 0 && <Badge size="sm" aria-label={`${count} waiting`}>{count}</Badge>}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <ViewAs />
          </div>
          {children}
          <p className="type-body-small text-on-surface-variant">
            Mockup with made-up data, designed from the Product Strategy &amp; Architecture Blueprint. Nothing is sent to Jira, ServiceNow or the knowledge base.{" "}
            {(Object.keys(s.decided).length > 0 || Object.values(s.stops).some(Boolean)) && <Button variant="link" size="sm" onClick={() => actions.reset()}>Reset the mockup</Button>}
          </p>
        </div>
      </AppShell>
    </div>
  )
}
