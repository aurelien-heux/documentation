import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "@/styles/app.css"
import { ThemeProvider, Toaster, TooltipProvider } from "@aitoolbox/react"

import { ModuleShell } from "@/app/shell"
import { AutonomyScreen, BusinessScreen, KnowledgeScreen, KpisScreen } from "@/screens/control"
import { ChangesScreen, ProgramsScreen, WagonScreen, WagonsScreen } from "@/screens/delivery"
import { ActionsScreen, ItemScreen, ItemsScreen, TaskScreen } from "@/screens/items"
import { useStore } from "@/store"

function App() {
  const s = useStore(), o = s.open
  const page = o?.kind === "item" ? <ItemScreen key={o.id} id={o.id} /> : o?.kind === "task" ? <TaskScreen key={o.id} id={o.id} /> : o?.kind === "wagon" ? <WagonScreen key={o.id} id={o.id} />
    : s.tab === "actions" ? <ActionsScreen /> : s.tab === "items" ? <ItemsScreen /> : s.tab === "programs" ? <ProgramsScreen /> : s.tab === "wagons" ? <WagonsScreen />
    : s.tab === "knowledge" ? <KnowledgeScreen /> : s.tab === "changes" ? <ChangesScreen /> : s.tab === "kpis" ? <KpisScreen /> : s.tab === "autonomy" ? <AutonomyScreen /> : <BusinessScreen />
  return <ModuleShell>{page}</ModuleShell>
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system">
      <TooltipProvider><App /><Toaster /></TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
)
