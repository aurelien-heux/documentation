import { useMemo } from "react"

import { DataGridColumnHeader } from "@/components/reui/data-grid/data-grid-column-header"
import { Data, ServerGrid, StatusChip, statusTone, type Column, type FilterDef } from "@/app/ui"
import { CONTRACTS, NO_NEED, PROFILES, STAGES, fmtDate, queryApplications, type Application } from "@/lib/data"

const FILTERS: FilterDef[] = [
  { id: "stage", label: "Stages", options: [...STAGES, "Closed"] },
  { id: "profile", label: "Profiles", options: PROFILES },
  { id: "contract", label: "Contracts", options: CONTRACTS },
  { id: "linked", label: "Links", options: ["Linked to a need", NO_NEED] },
]

/** Test score against the threshold of the profile; profiles not subject to a test say so. */
export function Score({ a }: { a: Application }) {
  if (a.threshold === 0) return <span className="text-muted-foreground">No test</span>
  if (a.testScore === undefined) return <span className="text-muted-foreground">—</span>
  return <Data>{a.testScore}% <span className="text-muted-foreground font-normal">/ {a.threshold}%</span></Data>
}

/** The full list of applications. Server-side paging, sorting, search and filters: one page in memory. */
export function ApplicationsScreen({ stage, onOpen }: { stage?: string; onOpen: (a: Application) => void }) {
  const columns = useMemo<Column<Application>[]>(() => [
    { accessorKey: "candidate", id: "candidate", header: ({ column }) => <DataGridColumnHeader title="Candidate" column={column} />, size: 200,
      cell: ({ row }) => <div><div className="text-foreground">{row.original.candidate}</div><Data className="text-muted-foreground !text-xs">{row.original.id}</Data></div> },
    { accessorKey: "need", id: "need", header: ({ column }) => <DataGridColumnHeader title="Role and need" column={column} />, size: 240,
      cell: ({ row }) => <div><div className="truncate">{row.original.role}</div>{row.original.need ? <Data className="text-muted-foreground !text-xs">{row.original.need.id}</Data> : <span className="text-muted-foreground text-xs">{NO_NEED}</span>}</div> },
    { accessorKey: "stage", id: "stage", header: ({ column }) => <DataGridColumnHeader title="Stage" column={column} />, size: 140 },
    { accessorKey: "status", id: "status", header: ({ column }) => <DataGridColumnHeader title="Status" column={column} />, size: 190,
      cell: ({ row }) => <StatusChip tone={statusTone(row.original.status)}>{row.original.status}</StatusChip> },
    { accessorKey: "daysInStage", id: "daysInStage", header: ({ column }) => <DataGridColumnHeader title="In stage" column={column} />, size: 100,
      cell: ({ row }) => <Data>{row.original.daysInStage} d</Data> },
    { accessorKey: "testScore", id: "testScore", header: ({ column }) => <DataGridColumnHeader title="Test score" column={column} />, size: 130,
      cell: ({ row }) => <Score a={row.original} /> },
    { accessorKey: "contract", id: "contract", header: ({ column }) => <DataGridColumnHeader title="Contract" column={column} />, size: 120 },
    { accessorKey: "source", id: "source", header: ({ column }) => <DataGridColumnHeader title="Source" column={column} />, size: 140 },
    { accessorKey: "updatedAt", id: "updatedAt", header: ({ column }) => <DataGridColumnHeader title="Updated" column={column} />, size: 120,
      cell: ({ row }) => <Data>{fmtDate(row.original.updatedAt)}</Data> },
  ], [])
  return (
    <ServerGrid key={stage ?? "all"} title="Applications" columns={columns} query={queryApplications} getRowId={(a) => a.id}
      filterDefs={FILTERS} initialFilters={stage ? { stage } : undefined} onRowClick={onOpen} />
  )
}
