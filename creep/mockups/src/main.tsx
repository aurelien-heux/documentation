import { StrictMode, useCallback, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"

import "@/styles/app.css"
import { Shell, type Route } from "@/app/shell"
import { SearchContext } from "@/app/ui"
import { ApplicationScreen } from "@/screens/application"
import { ApplicationsScreen } from "@/screens/applications"
import { NeedsScreen } from "@/screens/needs"
import { PipelineScreen } from "@/screens/pipeline"
import { ReviewScreen } from "@/screens/review"
import { ScreeningScreen } from "@/screens/screening"
import { TalentPoolScreen } from "@/screens/talent-pool"
import { TestsScreen } from "@/screens/tests"
import type { Application } from "@/lib/data"

const ROUTES: Route[] = ["pipeline", "needs", "applications", "screening", "review", "talent-pool", "tests"]
const fromHash = (): Route => { const h = location.hash.slice(1) as Route; return ROUTES.includes(h) ? h : "pipeline" }

function App() {
  const [route, setRoute] = useState<Route>(fromHash)
  const [search, setSearch] = useState("")
  const [stage, setStage] = useState<string>()
  const [application, setApplication] = useState<Application>()
  const [dark, setDark] = useState(() => window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false)

  useEffect(() => { document.documentElement.classList.toggle("dark", dark) }, [dark])
  useEffect(() => {
    const onHash = () => setRoute(fromHash())
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  // Each screen is a plain #name so it can be bookmarked or linked.
  const go = useCallback((next: Route, opts: { search?: string; stage?: string } = {}) => {
    setSearch(opts.search ?? "")
    setStage(opts.stage)
    setRoute(next)
    if (next !== "application") history.replaceState(null, "", `#${next}`)
  }, [])
  const open = useCallback((a: Application) => { setApplication(a); setRoute("application") }, [])

  return (
    <SearchContext.Provider value={search}>
      <Shell route={route} onGo={go} search={search} onSearch={setSearch} dark={dark} onToggleDark={() => setDark((d) => !d)}>
        {route === "pipeline" && <PipelineScreen onOpenStage={(s) => go("applications", { stage: s })} onOpenReview={() => go("review")} />}
        {route === "needs" && <NeedsScreen onOpenNeed={(id) => go("applications", { search: id })} />}
        {route === "applications" && <ApplicationsScreen stage={stage} onOpen={open} />}
        {route === "application" && application && <ApplicationScreen key={application.id} a={application} onBack={() => setRoute("applications")} />}
        {route === "screening" && <ScreeningScreen />}
        {route === "review" && <ReviewScreen onOpen={open} />}
        {route === "talent-pool" && <TalentPoolScreen />}
        {route === "tests" && <TestsScreen />}
      </Shell>
    </SearchContext.Provider>
  )
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>)
