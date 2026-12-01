import { useMemo } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Data, StatusChip, count } from "@/app/ui"
import { pipeline, type Stage } from "@/lib/data"

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <Card size="sm" className="gap-1">
      <CardHeader><CardDescription>{label}</CardDescription></CardHeader>
      <CardContent>
        <div className="text-[28px] leading-9" style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}>{value}</div>
        <div className="text-muted-foreground text-xs">{hint}</div>
      </CardContent>
    </Card>
  )
}

/** Pipeline overview: the three KPI families expected by the scoping — volumes, time per stage, conversion. */
export function PipelineScreen({ onOpenStage, onOpenReview }: { onOpenStage: (stage: Stage) => void; onOpenReview: () => void }) {
  const p = useMemo(pipeline, [])
  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Kpi label="Open needs" value={count(p.openNeeds)} hint="Raised by the entity's teams" />
        <Kpi label="Active applications" value={count(p.active)} hint="Across all stages" />
        <Kpi label="Responses to review" value={count(p.toReview)} hint="Proposed, waiting for the Recruitment Cell" />
        <Kpi label="Hires from the talent pool" value={`${p.fromPool}%`} hint="Share of hires sourced from the pool" />
      </div>

      <Card className="gap-0 py-0">
        <CardHeader className="gap-1 px-4 py-3">
          <CardTitle>Acquire IT Talent · stage by stage</CardTitle>
          <CardDescription>Select a stage to open its applications.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto border-t p-0">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-muted text-muted-foreground text-xs">
                <th scope="col" className="px-4 py-2.5">Stage</th>
                <th scope="col" className="w-[38%] px-4 py-2.5">In stage now</th>
                <th scope="col" className="px-4 py-2.5 text-right">Median time in stage</th>
                <th scope="col" className="px-4 py-2.5 text-right">Conversion to next stage</th>
              </tr>
            </thead>
            <tbody>
              {p.rows.map((row) => (
                <tr key={row.stage} className="hover:bg-primary/[0.06] border-t">
                  <th scope="row" className="px-4 py-2.5">
                    <button type="button" onClick={() => onOpenStage(row.stage)} className="text-primary text-left text-sm underline-offset-2 hover:underline">{row.stage}</button>
                    <div className="text-muted-foreground text-xs font-normal" style={{ fontFamily: "var(--font-sans)" }}>{row.valueStreamStage}</div>
                  </th>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className="bg-muted h-2.5 flex-1 overflow-hidden rounded-full" aria-hidden="true">
                        <div className="bg-secondary-foreground/70 h-full rounded-full" style={{ width: `${(row.volume / p.maxVolume) * 100}%` }} />
                      </div>
                      <Data className="w-14 text-right">{count(row.volume)}</Data>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right"><Data>{row.medianDays} d</Data></td>
                  <td className="px-4 py-2.5 text-right">{row.conversion === undefined ? <span className="text-muted-foreground">—</span> : <Data>{row.conversion}%</Data>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        <StatusChip tone="info">KPIs to be defined</StatusChip>
        <span className="text-muted-foreground">These are the expected families: volumes, time in each stage, conversion rates. The final list and targets are open.</span>
        <button type="button" onClick={onOpenReview} className="text-primary underline-offset-2 hover:underline" style={{ fontFamily: "var(--font-ui)" }}>Open the review queue</button>
      </div>
    </>
  )
}
