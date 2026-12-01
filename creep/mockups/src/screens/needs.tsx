import { useCallback, useMemo } from "react"
import { Plus } from "lucide-react"

import { DataGridColumnHeader } from "@/components/reui/data-grid/data-grid-column-header"
import { Button } from "@/components/ui/button"
import { Data, ServerGrid, StatusChip, count, type Column, type FilterDef, type Tone } from "@/app/ui"
import { NEEDS, PROFILES, fmtDate, needCounts, type Need, type PageQuery } from "@/lib/data"

type Row = Need & { applications: number; qualifying: number }
const FILTERS: FilterDef[] = [
  { id: "status", label: "Statuses", options: ["Open", "On hold", "Filled"] },
  { id: "profile", label: "Profiles", options: PROFILES },
]
const TONE: Record<Need["status"], Tone> = { Open: "info", "On hold": "warning", Filled: "success" }

/** Define Need: the needs raised by requesting managers, with the load each one carries. */
export function NeedsScreen({ onOpenNeed }: { onOpenNeed: (needId: string) => void }) {
  const rows = useMemo<Row[]>(() => NEEDS.map((n) => { const c = needCounts(n); return { ...n, applications: c.total, qualifying: c.qualifying } }), [])
  const query = useCallback(async (q: PageQuery) => {
    const s = q.search.trim().toLowerCase()
    let out = rows.filter((n) => (!s || `${n.id} ${n.title} ${n.requester}`.toLowerCase().includes(s))
      && Object.entries(q.filters).every(([k, v]) => v === "all" || String(n[k as keyof Row]) === v))
    const sort = q.sorting[0]
    if (sort) out = [...out].sort((a, b) => { const x = a[sort.id as keyof Row], y = b[sort.id as keyof Row]; return (x < y ? -1 : x > y ? 1 : 0) * (sort.desc ? -1 : 1) })
    return { rows: out.slice(q.pageIndex * q.pageSize, (q.pageIndex + 1) * q.pageSize), total: out.length }
  }, [rows])
  const columns = useMemo<Column<Row>[]>(() => [
    { accessorKey: "title", id: "title", header: ({ column }) => <DataGridColumnHeader title="Need" column={column} />, size: 260,
      cell: ({ row }) => <div><div className="text-foreground">{row.original.title}</div><Data className="text-muted-foreground !text-xs">{row.original.id}</Data></div> },
    { accessorKey: "profile", id: "profile", header: ({ column }) => <DataGridColumnHeader title="Profile" column={column} />, size: 130 },
    { accessorKey: "requester", id: "requester", header: ({ column }) => <DataGridColumnHeader title="Requester" column={column} />, size: 160 },
    { accessorKey: "openedAt", id: "openedAt", header: ({ column }) => <DataGridColumnHeader title="Opened" column={column} />, size: 120,
      cell: ({ row }) => <Data>{fmtDate(row.original.openedAt)}</Data> },
    { accessorKey: "applications", id: "applications", header: ({ column }) => <DataGridColumnHeader title="Applications" column={column} />, size: 130,
      cell: ({ row }) => <Data>{count(row.original.applications)}</Data> },
    { accessorKey: "qualifying", id: "qualifying", header: ({ column }) => <DataGridColumnHeader title="In qualification" column={column} />, size: 140,
      cell: ({ row }) => <Data>{count(row.original.qualifying)}</Data> },
    { accessorKey: "status", id: "status", header: ({ column }) => <DataGridColumnHeader title="Status" column={column} />, size: 120,
      cell: ({ row }) => <StatusChip tone={TONE[row.original.status]}>{row.original.status}</StatusChip> },
  ], [])
  return <ServerGrid title="Needs" columns={columns} query={query} getRowId={(n) => n.id} filterDefs={FILTERS}
    onRowClick={(n) => onOpenNeed(n.id)} actions={() => <Button><Plus aria-hidden="true" />New need</Button>} />
}
