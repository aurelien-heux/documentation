import { useMemo } from "react"

import { Badge } from "@/components/reui/badge"
import { DataGridColumnHeader } from "@/components/reui/data-grid/data-grid-column-header"
import { Data, ServerGrid, StatusChip, type Column, type FilterDef, type Tone } from "@/app/ui"
import { PROFILES, fmtDate, queryTalents, type Talent } from "@/lib/data"

const FILTERS: FilterDef[] = [
  { id: "profile", label: "Profiles", options: PROFILES },
  { id: "availability", label: "Availability", options: ["Available", "In 1–3 months", "Not looking"] },
  { id: "consent", label: "Consents", options: ["Valid", "Expiring", "Expired"] },
]
const CONSENT_TONE: Record<Talent["consent"], Tone> = { Valid: "success", Expiring: "warning", Expired: "error" }

/** Engage Talent Pool: talent followed over time. Consent and its expiry are first-class columns. */
export function TalentPoolScreen() {
  const columns = useMemo<Column<Talent>[]>(() => [
    { accessorKey: "name", id: "name", header: ({ column }) => <DataGridColumnHeader title="Talent" column={column} />, size: 200,
      cell: ({ row }) => <div><div className="text-foreground">{row.original.name}</div><Data className="text-muted-foreground !text-xs">{row.original.id}</Data></div> },
    { accessorKey: "profile", id: "profile", header: ({ column }) => <DataGridColumnHeader title="Profile" column={column} />, size: 160,
      cell: ({ row }) => <span>{row.original.profile} · {row.original.seniority}</span> },
    { id: "competencies", header: "Competencies", size: 260, enableSorting: false,
      cell: ({ row }) => <div className="flex flex-wrap gap-1">{row.original.competencies.map((c) => <Badge key={c} variant="outline" size="lg">{c}</Badge>)}</div> },
    { accessorKey: "contract", id: "contract", header: ({ column }) => <DataGridColumnHeader title="Contract" column={column} />, size: 120 },
    { accessorKey: "availability", id: "availability", header: ({ column }) => <DataGridColumnHeader title="Availability" column={column} />, size: 150 },
    { accessorKey: "lastInteraction", id: "lastInteraction", header: ({ column }) => <DataGridColumnHeader title="Last interaction" column={column} />, size: 150,
      cell: ({ row }) => <Data>{fmtDate(row.original.lastInteraction)}</Data> },
    { accessorKey: "consentExpiry", id: "consentExpiry", header: ({ column }) => <DataGridColumnHeader title="Consent" column={column} />, size: 220,
      cell: ({ row }) => <div className="flex items-center gap-2"><StatusChip tone={CONSENT_TONE[row.original.consent]}>{row.original.consent}</StatusChip><Data className="text-muted-foreground">{fmtDate(row.original.consentExpiry)}</Data></div> },
  ], [])
  return <ServerGrid title="Talent pool" columns={columns} query={queryTalents} getRowId={(t) => t.id} filterDefs={FILTERS} />
}
