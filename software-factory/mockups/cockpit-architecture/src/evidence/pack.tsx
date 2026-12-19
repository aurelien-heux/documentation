import { useState } from "react"
import { DataList, StatusChip, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsList, TabsTrigger } from "@aitoolbox/react"
import { Sec, Wide } from "@/app/ui"
import { PACKS } from "@/evidence/packs"

const STATE = { Present: "success", "Not needed": "info", Missing: "error", "Not checked": "unknown" } as const

/** Everything a person needs to decide at a step or gate: the change in perspective, the evidence, the deliverables checked. */
export function EvidencePack({ id }: { id: string }) {
  const p = PACKS[id], [tab, setTab] = useState(p?.evidence[0][0])
  if (!p) return null
  return (
    <>
      <Sec title="What changes" note={p.gate}>
        <DataList items={p.glance.map(([label, value]) => ({ label, value }))} />
      </Sec>
      <Sec title="Evidence" note={`${p.evidence.length} ${p.evidence.length === 1 ? "piece" : "pieces"}. Each one names the deliverable it belongs to and where it comes from.`}>
        {p.evidence.length > 1 && (
          <div className="overflow-x-auto">
            <Tabs value={tab} onValueChange={setTab}><TabsList variant="line" className="w-max">{p.evidence.map(([t]) => <TabsTrigger key={t} value={t}>{t}</TabsTrigger>)}</TabsList></Tabs>
          </div>
        )}
        <div key={tab}>{p.evidence.find(([t]) => t === tab)![1]}</div>
      </Sec>
      <Sec title="Deliverables this decision checks">
        <Wide>
          <Table>
            <TableHeader><TableRow><TableHead>Deliverable</TableHead><TableHead>State</TableHead><TableHead>Note</TableHead></TableRow></TableHeader>
            <TableBody>{p.deliverables.map(([n, s, note]) => <TableRow key={n}><TableCell className="whitespace-normal">{n}</TableCell><TableCell><StatusChip state={STATE[s]}>{s}</StatusChip></TableCell><TableCell className="whitespace-normal">{note}</TableCell></TableRow>)}</TableBody>
          </Table>
        </Wide>
      </Sec>
    </>
  )
}
