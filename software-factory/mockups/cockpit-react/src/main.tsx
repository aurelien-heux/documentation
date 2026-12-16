import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"

import "@/styles/app.css"
import { EmptyState, FeatureMark, ThemeProvider, Toaster, TooltipProvider } from "@aitoolbox/react"

import { Flash, ModuleShell } from "@/app/shell"
import { E, useEngine } from "@/engine"
import { AutonomyRequestScreen, ItemScreen } from "@/screens/item"
import { DecisionRail, MyActionsScreen } from "@/screens/my-actions"

/** The sections that are not rebuilt yet: they exist in the HTML version of the cockpit. */
function Later({ name }: { name: string }) {
  return (
    <EmptyState media={<FeatureMark feature="factory" size={64} />} title={`${name} is not rebuilt yet`}>
      This section arrives in a later slice. Until then it is in the HTML version of the cockpit, in software-factory/mockups/cockpit.
    </EmptyState>
  )
}

const useWide = () => {
  const [wide, setWide] = useState(() => window.innerWidth >= 1240)
  useEffect(() => {
    const on = () => setWide(window.innerWidth >= 1240)
    window.addEventListener("resize", on)
    return () => window.removeEventListener("resize", on)
  }, [])
  return wide
}

function App() {
  useEngine()
  const r = E.R(), wide = useWide()
  const item = r.item && E.get(r.item) && E.canSee(E.get(r.item)) ? (r.item as string) : null
  const page = item ? <ItemScreen key={item} id={item} /> : r.a3 ? <AutonomyRequestScreen k={r.a3} /> : r.tab === "todo" ? <MyActionsScreen /> : <Later name={E.TITLE(r.tab)} />
  // On wide screens an item opened from My actions keeps the list beside it, so the next decision is one click away.
  const beside = wide && item && r.tab === "todo" && !E.ro()
  return (
    <ModuleShell>
      <Flash />
      {beside ? (
        <div className="grid grid-cols-[320px_minmax(0,1fr)] items-start gap-8">
          <DecisionRail />
          <div className="min-w-0">{page}</div>
        </div>
      ) : page}
    </ModuleShell>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system">
      <TooltipProvider><App /><Toaster /></TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
)
