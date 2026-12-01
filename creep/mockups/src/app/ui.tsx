import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useTable, type ColumnDef, type PaginationState, type RowData, type RowSelectionState, type SortingState } from "@tanstack/react-table"

import { Badge, Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, StatusChip as AitStatusChip, type AitState } from "@aitoolbox/react"

import { DataGrid, dataGridFeatures, type DataGridFeatures } from "@/components/reui/data-grid/data-grid"
import { DataGridPagination } from "@/components/reui/data-grid/data-grid-pagination"
import { DataGridScrollArea } from "@/components/reui/data-grid/data-grid-scroll-area"
import { DataGridTable } from "@/components/reui/data-grid/data-grid-table"
import type { Page, PageQuery } from "@/lib/data"

export type Column<T extends RowData> = ColumnDef<DataGridFeatures, T>

/** The header search field is the only search on a page (AIToolbox rule); screens read it from here. */
export const SearchContext = createContext("")
export const useSearch = () => useContext(SearchContext)

// ── Status chip ──────────────────────────────────────────────────────────────────────────────
// A status is the AIToolbox StatusChip (state mark and a word, never colour alone); a plain stage or
// state that is not a feedback state is a tonal badge.
export type Tone = AitState | "neutral"

export function StatusChip({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return tone === "neutral" ? <Badge variant="secondary" size="lg">{children}</Badge> : <AitStatusChip state={tone}>{children}</AitStatusChip>
}

export const statusTone = (status: string): Tone =>
  status === "Response to review" ? "warning" : status === "Hired" || status === "Accepted" ? "success" : "neutral"

/** Ids, dates, scores and counts: Open Sans 600, so data reads apart from prose. */
export const Data = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`ait-data ${className}`}>{children}</span>
)

export const count = (n: number) => n.toLocaleString("en-US")

// ── Filters ──────────────────────────────────────────────────────────────────────────────────
export interface FilterDef { id: string; label: string; options: readonly string[] }

export function FilterSelect({ def, value, onChange }: { def: FilterDef; value: string; onChange: (v: string) => void }) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v ?? "all")}>
      <SelectTrigger className="w-40 shrink-0" aria-label={`Filter by ${def.label.toLowerCase()}`}>
        <SelectValue>{value === "all" ? `All ${def.label.toLowerCase()}` : value}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All {def.label.toLowerCase()}</SelectItem>
        {def.options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  )
}

// ── Server-driven grid ───────────────────────────────────────────────────────────────────────
// Built for volume: the grid holds one page; paging, sorting, search and filters are sent to
// the server (here a stand-in). The header stays in view while the page of rows scrolls.
export interface ServerGridProps<T extends RowData> {
  title: string
  columns: Column<T>[]
  query: (q: PageQuery) => Promise<Page<T>>
  getRowId: (row: T) => string
  filterDefs?: FilterDef[]
  /** Filters fixed by the screen (a tab, a stage passed from another screen). */
  fixedFilters?: Record<string, string>
  initialFilters?: Record<string, string>
  actions?: (selected: string[]) => ReactNode
  selectable?: boolean
  onRowClick?: (row: T) => void
}

export function ServerGrid<T extends RowData>({ title, columns, query, getRowId, filterDefs = [], fixedFilters, initialFilters, actions, selectable, onRowClick }: ServerGridProps<T>) {
  const searchInput = useSearch()
  const [search, setSearch] = useState(searchInput)
  const [filters, setFilters] = useState<Record<string, string>>(() => ({ ...Object.fromEntries(filterDefs.map((f) => [f.id, "all"])), ...initialFilters }))
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 25 })
  const [sorting, setSorting] = useState<SortingState>([])
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [data, setData] = useState<T[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  const firstPage = () => setPagination((p) => (p.pageIndex === 0 ? p : { ...p, pageIndex: 0 }))
  // Typing is debounced into one query; a new result set always starts on its first page.
  useEffect(() => {
    const id = window.setTimeout(() => { setSearch(searchInput); firstPage() }, 300)
    return () => window.clearTimeout(id)
  }, [searchInput])
  const fixedKey = JSON.stringify(fixedFilters ?? {})
  useEffect(firstPage, [fixedKey])

  // One request per settled query; a late response never overwrites a newer one.
  const requestId = useRef(0)
  useEffect(() => {
    const id = ++requestId.current
    setIsLoading(true)
    query({ pageIndex: pagination.pageIndex, pageSize: pagination.pageSize, sorting, search, filters: { ...filters, ...JSON.parse(fixedKey) } }).then((res) => {
      if (id !== requestId.current) return
      setData(res.rows)
      setTotal(res.total)
      setIsLoading(false)
    })
  }, [query, pagination.pageIndex, pagination.pageSize, sorting, search, filters, fixedKey])

  const table = useTable({
    features: dataGridFeatures,
    columns,
    data,
    manualPagination: true,
    manualSorting: true,
    rowCount: total,
    getRowId,
    enableRowSelection: !!selectable,
    state: { pagination, sorting, rowSelection },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
  })
  const selected = useMemo(() => Object.keys(rowSelection).filter((k) => rowSelection[k]), [rowSelection])

  return (
    <DataGrid table={table} recordCount={total} isLoading={isLoading} onRowClick={onRowClick} tableLayout={{ dense: true, headerSticky: true, headerBackground: true }}>
      <Card className="w-full gap-0 py-0">
        <CardHeader className="items-center gap-3 px-4 py-3">
          <CardTitle className="flex items-center gap-2">
            {title}
            <Badge variant="secondary" size="lg" className="ait-data">{count(total)}</Badge>
          </CardTitle>
          <CardAction className="flex flex-wrap items-center justify-end gap-2 max-medium:col-span-2 max-medium:col-start-1 max-medium:row-span-1 max-medium:row-start-2 max-medium:w-full max-medium:flex-nowrap max-medium:justify-start max-medium:justify-self-stretch max-medium:overflow-x-auto max-medium:pb-1">
            {filterDefs.map((def) => (
              <FilterSelect key={def.id} def={def} value={filters[def.id]} onChange={(v) => { setFilters((f) => ({ ...f, [def.id]: v })); firstPage() }} />
            ))}
            {actions?.(selected)}
          </CardAction>
        </CardHeader>
        <CardContent className="border-t p-0">
          <DataGridScrollArea className="h-[max(18rem,calc(100dvh-296px))] max-medium:h-[max(18rem,calc(100dvh-420px))]">
            <DataGridTable />
          </DataGridScrollArea>
        </CardContent>
        <CardFooter className="border-t bg-transparent px-4 py-2.5">
          <DataGridPagination sizes={[25, 50, 100]} />
        </CardFooter>
      </Card>
    </DataGrid>
  )
}

/** A panel with a title, used by the detail and settings screens. */
export function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <Card className="gap-3">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent className="flex flex-col gap-3">{children}</CardContent>
    </Card>
  )
}
