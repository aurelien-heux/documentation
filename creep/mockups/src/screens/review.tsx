import { useMemo, useState } from "react"
import { Send } from "lucide-react"

import { DataGridColumnHeader } from "@/components/reui/data-grid/data-grid-column-header"
import { DataGridTableRowSelect, DataGridTableRowSelectAll } from "@/components/reui/data-grid/data-grid-table"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Data, ServerGrid, StatusChip, type Column } from "@/app/ui"
import { proposal, queryReviewQueue, type Application } from "@/lib/data"

/** Responses proposed by the platform. Nothing leaves without the Recruitment Cell reviewing and sending it. */
export function ReviewScreen({ onOpen }: { onOpen: (a: Application) => void }) {
  const [trigger, setTrigger] = useState("all")
  const columns = useMemo<Column<Application>[]>(() => [
    { id: "select", header: () => <DataGridTableRowSelectAll />, cell: ({ row }) => <DataGridTableRowSelect row={row} />, enableSorting: false, size: 44 },
    { accessorKey: "candidate", id: "candidate", header: ({ column }) => <DataGridColumnHeader title="Candidate" column={column} />, size: 200,
      cell: ({ row }) => <div><div className="text-foreground">{row.original.candidate}</div><Data className="text-muted-foreground !text-xs">{row.original.id}</Data></div> },
    { accessorKey: "need", id: "need", header: ({ column }) => <DataGridColumnHeader title="Need" column={column} />, size: 230,
      cell: ({ row }) => <div className="truncate">{row.original.need.title}</div> },
    { accessorKey: "stage", id: "stage", header: "After", size: 130 },
    { id: "basis", header: "Basis", size: 240, enableSorting: false, cell: ({ row }) => <Data>{proposal(row.original).basis}</Data> },
    { id: "response", header: "Proposed response", size: 220, enableSorting: false,
      cell: ({ row }) => { const p = proposal(row.original); return <StatusChip tone={p.tone}>{p.response}</StatusChip> } },
    { accessorKey: "daysInStage", id: "daysInStage", header: ({ column }) => <DataGridColumnHeader title="Waiting" column={column} />, size: 100,
      cell: ({ row }) => <Data>{row.original.daysInStage} d</Data> },
    { id: "open", header: "", size: 100, enableSorting: false,
      cell: ({ row }) => <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); onOpen(row.original) }}>Review</Button> },
  ], [onOpen])
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={trigger} onValueChange={setTrigger}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="CV screening">After screening</TabsTrigger>
            <TabsTrigger value="Technical test">After test</TabsTrigger>
          </TabsList>
        </Tabs>
        <p className="text-muted-foreground m-0 text-sm">Nothing is sent automatically. Each response is reviewed and sent by the Recruitment Cell.</p>
      </div>
      <ServerGrid title="Responses to review" columns={columns} query={queryReviewQueue} getRowId={(a) => a.id} selectable
        fixedFilters={{ stage: trigger }}
        actions={(selected) => (
          <Button disabled={selected.length === 0}><Send aria-hidden="true" />{selected.length ? `Send ${selected.length} selected` : "Send selected"}</Button>
        )} />
    </>
  )
}
