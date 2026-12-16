import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "@/styles/app.css"
import { ThemeProvider, Toaster, TooltipProvider } from "@aitoolbox/react"

import { ModuleShell } from "@/app/shell"
import { ChangeScreen, ChangesScreen } from "@/screens/changes"
import { AgentsScreen, EvidenceScreen, ValueScreen } from "@/screens/control"
import { AppScreen, AppsScreen, KnowledgeScreen, MaturityScreen } from "@/screens/estate"
import { TaskScreen, WorkScreen } from "@/screens/work"
import { useStore } from "@/store"

function App() {
  const s = useStore(), o = s.open
  const page = o?.kind === "change" ? <ChangeScreen key={o.id} id={o.id} /> : o?.kind === "task" ? <TaskScreen key={o.id} id={o.id} /> : o?.kind === "app" ? <AppScreen key={o.id} name={o.id} />
    : s.tab === "work" ? <WorkScreen /> : s.tab === "changes" ? <ChangesScreen /> : s.tab === "knowledge" ? <KnowledgeScreen /> : s.tab === "apps" ? <AppsScreen />
    : s.tab === "maturity" ? <MaturityScreen /> : s.tab === "value" ? <ValueScreen /> : s.tab === "agents" ? <AgentsScreen /> : <EvidenceScreen />
  return <ModuleShell>{page}</ModuleShell>
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system">
      <TooltipProvider><App /><Toaster /></TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
)
