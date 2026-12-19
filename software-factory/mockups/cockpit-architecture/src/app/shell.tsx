import type { ReactNode } from "react"
import {
  AIT_DESTINATIONS, AppHeader, AppShell, Badge, Button, NavigationRail, Select, SelectContent, SelectGroup, SelectItem, SelectLabel,
  SelectTrigger, SelectValue, Tabs, TabsList, TabsTrigger, snackbar, type NavDestination,
} from "@aitoolbox/react"
import { DOMAINS, ROLE_GROUPS, ROLES, TABS, type RoleId, type TabId } from "@/data"
import { actions, myActions, useStore } from "@/store"

const DESTINATIONS: NavDestination[] = [...AIT_DESTINATIONS, { id: "factory", label: "Factory", feature: "factory" }]
const initials = (name: string) => name.split(/[ /]+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()

/** The role and domain switch of the mockup: it stands for signing in as someone else. */
function ViewAs() {
  const s = useStore()
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <Select value={s.domain} onValueChange={(v) => actions.domain(v as never)}>
        <SelectTrigger className="w-56" aria-label="Domain"><SelectValue>{s.domain === "all" ? "All domains" : s.domain}</SelectValue></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All domains</SelectItem>
          {DOMAINS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
        </SelectContent>
      </Select>
      <Select value={s.role} onValueChange={(v) => actions.role(v as RoleId)}>
        <SelectTrigger className="w-56" aria-label="View as"><SelectValue>{ROLES[s.role].name}</SelectValue></SelectTrigger>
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
  const s = useStore(), role = ROLES[s.role], tab = TABS.find((t) => t[0] === s.tab)!, count = myActions(s).length
  const later = () => snackbar("The assistant is not part of this proposal.")
  return (
    <div className="h-dvh">
      <AppShell
        header={<AppHeader feature={`Software Factory · ${tab[1]}`} summary={tab[2]} user={{ name: role.name, role: role.job, initials: initials(role.name) }} onAsk={later} onAssistant={later} onSearch={() => snackbar("Search is not part of this proposal.")} />}
        rail={<NavigationRail active="factory" onSelect={() => {}} destinations={DESTINATIONS} />}
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-4">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
            <div className="flex justify-end"><ViewAs /></div>
            <Tabs value={s.tab} onValueChange={(t) => actions.tab(t as TabId)} className="min-w-0">
              <TabsList variant="line" aria-label="Cockpit sections">
                {TABS.map(([id, label]) => (
                  <TabsTrigger key={id} value={id}>
                    {label}
                    {id === "actions" && count > 0 && <Badge size="sm" aria-label={`${count} waiting`}>{count}</Badge>}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            
          </div>
          {children}
          <p className="type-body-small text-on-surface-variant">
            Mockup with made-up data, designed from the software factory TOGAF architecture document (draft of 16 December 2026). Nothing is sent to Jira, Bitbucket or the knowledge base.{" "}
            {(Object.keys(s.decided).length > 0 || Object.values(s.stops).some(Boolean) || s.asked.length > 0 || Object.keys(s.remarks).length > 0) && <Button variant="link" size="sm" onClick={() => actions.reset()}>Reset the mockup</Button>}
          </p>
        </div>
      </AppShell>
    </div>
  )
}
