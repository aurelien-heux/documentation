import type { ReactNode } from "react"
import { UserSearchIcon } from "lucide-react"
import { AIT_DESTINATIONS, AppHeader, AppShell, NavigationRail, Tabs, TabsList, TabsTrigger, type NavDestination } from "@aitoolbox/react"

export type Route = "pipeline" | "needs" | "applications" | "application" | "screening" | "review" | "talent-pool" | "tests"

/** The sections of the Recruitment module; the summary is the page context shown in the top app bar. */
export const SECTIONS: { route: Route; label: string; summary: string }[] = [
  { route: "pipeline", label: "Pipeline", summary: "Volumes, time and conversion at each stage" },
  { route: "needs", label: "Needs", summary: "Recruitment needs raised by the entity's teams" },
  { route: "applications", label: "Applications", summary: "Every application, from sourcing to onboarding" },
  { route: "screening", label: "Screening", summary: "Applications waiting for your screening" },
  { route: "review", label: "Review", summary: "Proposed responses to review and send" },
  { route: "talent-pool", label: "Talent pool", summary: "Talent followed over time, with consent" },
  { route: "tests", label: "Tests", summary: "Technical tests and pass thresholds, by profile" },
]

// Recruitment is one more module of the toolbox: a destination on the AIToolbox rail, after the existing ones.
// It has no feature mark yet, so it takes an outlined icon like Catalog and Community.
const DESTINATIONS: NavDestination[] = [
  ...AIT_DESTINATIONS,
  { id: "recruitment", label: "Recruitment", icon: <UserSearchIcon className="size-6 text-on-surface-variant" /> },
]

/**
 * The Recruitment module inside the AIToolbox shell: the toolbox header and rail frame it, the page context names
 * the section, and the module's own sections are tabs at the top of the page area.
 */
export function ModuleShell({ route, onGo, onSearch, children }: {
  route: Route; onGo: (r: Route) => void; onSearch: (q: string) => void; children: ReactNode
}) {
  const section = SECTIONS.find((s) => s.route === (route === "application" ? "applications" : route))!
  return (
    <div className="h-dvh">
      <AppShell
        header={<AppHeader feature={`Recruitment · ${section.label}`} summary={section.summary} user={{ name: "Sample user", role: "Recruitment Cell", initials: "SU" }} onSearch={onSearch} />}
        rail={<NavigationRail active="recruitment" onSelect={() => {}} destinations={DESTINATIONS} />}
      >
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4">
          {route !== "application" && (
            <Tabs value={route} onValueChange={(r) => onGo(r as Route)}>
              <TabsList variant="line" aria-label="Recruitment sections">
                {SECTIONS.map((s) => <TabsTrigger key={s.route} value={s.route}>{s.label}</TabsTrigger>)}
              </TabsList>
            </Tabs>
          )}
          {children}
        </div>
      </AppShell>
    </div>
  )
}
