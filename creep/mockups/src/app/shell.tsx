import type { ReactNode } from "react"
import { ChartNoAxesColumn, ClipboardList, Contact, Ellipsis, FileSearch, FlaskConical, MailCheck, Moon, Search, Sun, Users, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/reui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

export type Route = "pipeline" | "needs" | "applications" | "application" | "screening" | "review" | "talent-pool" | "tests"

interface Destination { route: Route; label: string; summary: string; icon: LucideIcon; search?: string }
/** One destination per screen; the summary is the page context shown in the top app bar. */
export const DESTINATIONS: Destination[] = [
  { route: "pipeline", label: "Pipeline", summary: "Volumes, time and conversion at each stage", icon: ChartNoAxesColumn },
  { route: "needs", label: "Needs", summary: "Recruitment needs raised by the entity's teams", icon: ClipboardList, search: "Search needs" },
  { route: "applications", label: "Applications", summary: "Every application, from sourcing to onboarding", icon: Users, search: "Search applications, candidates, needs" },
  { route: "screening", label: "Screening", summary: "Applications waiting for your screening", icon: FileSearch },
  { route: "review", label: "Review", summary: "Proposed responses to review and send", icon: MailCheck, search: "Search responses" },
  { route: "talent-pool", label: "Talent pool", summary: "Talent followed over time, with consent", icon: Contact, search: "Search talent, competencies" },
  { route: "tests", label: "Tests", summary: "Technical tests and pass thresholds, by profile", icon: FlaskConical },
]
const COMPACT: Route[] = ["pipeline", "applications", "screening", "review"]

function NavItem({ d, active, onGo }: { d: Destination; active: boolean; onGo: (r: Route) => void }) {
  return (
    <a
      href={`#${d.route}`}
      onClick={(e) => { e.preventDefault(); onGo(d.route) }}
      aria-current={active ? "page" : undefined}
      className="group flex min-w-16 flex-col items-center gap-1 rounded-2xl px-1 py-1 text-xs tracking-[0.5px] no-underline"
      style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
    >
      {/* Active item: the pale-purple pill plus a 3 px primary bar, since the pill alone is too close to the band */}
      <span className={`relative flex h-8 w-14 items-center justify-center rounded-2xl ${active ? "bg-secondary text-secondary-foreground" : "text-muted-foreground group-hover:bg-primary/10"}`}>
        {active && <span className="bg-primary absolute top-2 left-1.5 h-4 w-[3px] rounded-full max-sm:-top-1.5 max-sm:left-5 max-sm:h-[3px] max-sm:w-4" />}
        <d.icon aria-hidden="true" className="size-6" strokeWidth={2} />
      </span>
      <span className={active ? "text-foreground" : "text-muted-foreground"}>{d.label}</span>
    </a>
  )
}

export function Shell({ route, onGo, search, onSearch, dark, onToggleDark, children }: {
  route: Route; onGo: (r: Route) => void; search: string; onSearch: (s: string) => void; dark: boolean; onToggleDark: () => void; children: ReactNode
}) {
  const current = DESTINATIONS.find((d) => d.route === (route === "application" ? "applications" : route))!
  const rest = DESTINATIONS.filter((d) => !COMPACT.includes(d.route))
  return (
    <div className="style-nova bg-background text-foreground flex h-dvh flex-col">
      {/* Top app bar and rail share the nav-container band, so they read as one frame */}
      <header className="bg-nav flex min-h-14 shrink-0 flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 sm:min-h-16 sm:px-6">
        <div className="min-w-0 flex-1 sm:flex-none">
          <div className="truncate text-sm" style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}>Recruitment · {current.label}</div>
          <div className="text-muted-foreground truncate text-xs">{current.summary}</div>
        </div>
        {current.search && (
          <div className="relative order-last w-full sm:order-none sm:mx-auto sm:w-full sm:max-w-[440px]">
            <Search aria-hidden="true" className="text-muted-foreground absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2" />
            <Input value={search} onChange={(e) => onSearch(e.target.value)} aria-label={current.search} placeholder={current.search} className="bg-card !rounded-2xl pl-10" />
          </div>
        )}
        <div className="ml-auto flex items-center gap-2">
          <Badge variant="outline" size="lg" className="max-sm:hidden">Sample data</Badge>
          <Button variant="ghost" size="icon" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={onToggleDark}>
            {dark ? <Sun /> : <Moon />}
          </Button>
          <Badge variant="secondary" size="xl" className="max-md:hidden">Recruitment Cell</Badge>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <nav aria-label="Main" className="bg-nav hidden w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto py-3 sm:flex">
          {DESTINATIONS.map((d) => <NavItem key={d.route} d={d} active={d === current} onGo={onGo} />)}
        </nav>
        <main className="min-w-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 xl:px-8">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-4">{children}</div>
        </main>
      </div>

      {/* Compact windows: a bottom navigation bar with four destinations, the rest behind More */}
      <nav aria-label="Main" className="bg-nav flex h-20 shrink-0 items-center justify-around px-2 sm:hidden">
        {DESTINATIONS.filter((d) => COMPACT.includes(d.route)).map((d) => <NavItem key={d.route} d={d} active={d === current} onGo={onGo} />)}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" className="text-muted-foreground flex min-w-16 flex-col items-center gap-1 text-xs tracking-[0.5px]">
              <span className={`flex h-8 w-14 items-center justify-center rounded-2xl ${rest.includes(current) ? "bg-secondary text-secondary-foreground" : ""}`}><Ellipsis aria-hidden="true" className="size-6" /></span>
              More
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top">
            {rest.map((d) => <DropdownMenuItem key={d.route} onSelect={() => onGo(d.route)}><d.icon aria-hidden="true" />{d.label}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </div>
  )
}
