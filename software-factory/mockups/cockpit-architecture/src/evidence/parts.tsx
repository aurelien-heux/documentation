import { useState, type ReactNode } from "react"
import { ChangeLegend, ChangeMark, CodeDiff, Compare, DataList, DiagramImage, EvidenceFrame, StatusChip, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, type Change, type DiffLine } from "@aitoolbox/react"
import { SVG } from "@/evidence/svg"

type Frame = { title: string; deliverable?: string; source?: string }
const STATES = [{ value: "changes", label: "What changes" }, { value: "baseline", label: "Today" }, { value: "target", label: "Target" }] as const

/** An ArchiMate view of the change, generated from its YAML view: what changes, today, and the target. */
export function ViewEvidence({ id, states = STATES, note, ...f }: Frame & { id: string; states?: readonly { value: string; label: string }[]; note?: ReactNode }) {
  const [st, setSt] = useState<string>(states[0].value), svg = SVG[`${id}.${st}`]
  return (
    <EvidenceFrame kind="Architecture view" {...f} toolbar={<Compare label="State of the view" value={st} onChange={setSt} options={states} />} footer={<>{note && <p className="type-body-medium text-on-surface">{note}</p>}<ChangeLegend /></>}>
      <DiagramImage light={svg.light} dark={svg.dark} alt={`${f.title}: ${states.find((x) => x.value === st)!.label}`} />
    </EvidenceFrame>
  )
}

export function SequenceEvidence({ ids, note, ...f }: Frame & { ids: { value: string; label: string }[]; note?: ReactNode }) {
  const [st, setSt] = useState(ids[0].value), svg = SVG[st]
  return (
    <EvidenceFrame kind="Sequence diagram" {...f} toolbar={ids.length > 1 ? <Compare label="State of the sequence" value={st} onChange={setSt} options={ids} /> : undefined} footer={note && <p className="type-body-medium text-on-surface">{note}</p>}>
      <DiagramImage light={svg.light} dark={svg.dark} alt={f.title} />
    </EvidenceFrame>
  )
}

export function TextEvidence({ kind = "Text", children, ...f }: Frame & { kind?: string; children: ReactNode }) {
  return <EvidenceFrame kind={kind} {...f}><div className="grid max-w-[80ch] gap-3 p-4 type-body-medium text-on-surface [&_h4]:font-ui [&_h4]:type-label-large [&_li]:ml-5 [&_li]:list-disc [&_ol>li]:list-decimal">{children}</div></EvidenceFrame>
}

export type Cell = ReactNode
export function TableEvidence({ kind = "Table", head, rows, note, ...f }: Frame & { kind?: string; head: string[]; rows: Cell[][]; note?: ReactNode }) {
  return (
    <EvidenceFrame kind={kind} {...f} footer={note && <p className="type-body-medium text-on-surface">{note}</p>}>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader><TableRow>{head.map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader>
          <TableBody>{rows.map((r, i) => <TableRow key={i}>{r.map((c, j) => <TableCell key={j} className="align-top whitespace-normal">{c}</TableCell>)}</TableRow>)}</TableBody>
        </Table>
      </div>
    </EvidenceFrame>
  )
}

export function DiffEvidence({ kind = "Code", file, lines, note, ...f }: Frame & { kind?: string; file: string; lines: DiffLine[]; note?: ReactNode }) {
  return <EvidenceFrame kind={kind} {...f} footer={note && <p className="type-body-medium text-on-surface">{note}</p>}><CodeDiff file={file} lines={lines} /></EvidenceFrame>
}

/** A screen of the product as it is today and as proposed, drawn with sample data. */
export function MockEvidence({ render, note, ...f }: Frame & { render: (proposed: boolean) => ReactNode; note?: ReactNode }) {
  const [st, setSt] = useState<"proposed" | "today">("proposed")
  return (
    <EvidenceFrame kind="Mockup" {...f} toolbar={<Compare label="State of the screen" value={st} onChange={setSt} options={[{ value: "proposed", label: "Proposed" }, { value: "today", label: "Today" }]} />} footer={<>{note && <p className="type-body-medium text-on-surface">{note}</p>}<span className="type-body-small text-on-surface-variant">Sample data. The marks show what the change adds or modifies; they are not part of the screen.</span></>}>
      <div className="bg-surface-container p-4"><div className="mx-auto max-w-[560px] rounded-lg border border-outline-variant bg-surface p-4 shadow-sm">{render(st === "proposed")}</div></div>
    </EvidenceFrame>
  )
}

const Mark = ({ on, change }: { on: boolean; change: Change }) => (on ? <ChangeMark change={change} className="ml-2" /> : null)
const Screen = ({ app, client, children }: { app: string; client: string; children: ReactNode }) => (
  <div className="grid gap-3">
    <div className="flex items-baseline justify-between gap-2 border-b border-outline-variant pb-2"><span className="font-ui type-title-small text-on-surface">{client}</span><span className="type-body-small text-on-surface-variant">{app}</span></div>
    {children}
  </div>
)

export const CreditFileWaiver = (p: boolean) => (
  <Screen app="Credit File · Covenants" client="Acme Industrial SA">
    <DataList items={[
      { label: "Covenant", value: "Net debt / EBITDA ≤ 3.5" },
      { label: "Last test", value: "3.8 on 30 September 2026" },
      { label: "Status", value: <StatusChip state="warning">Waived</StatusChip> },
      ...(p ? [{ label: "Waiver ends", value: <>31 March 2027<Mark on change="added" /></> }] : []),
      { label: "Next test", value: "31 December 2026" },
    ]} />
  </Screen>
)
export const CreditProposalEsg = (p: boolean) => (
  <Screen app="Credit File · Proposal" client="Acme Industrial SA">
    <DataList items={[
      { label: "Internal rating", value: "5+ (stable)" },
      ...(p ? [{ label: "ESG score", value: <>62 / 100 · Medium<Mark on change="added" /></> }, { label: "ESG score date", value: <>14 November 2026<Mark on change="added" /></> }] : []),
      { label: "Requested amount", value: "€12.0m" },
      { label: "Sector", value: "Industrial machinery" },
    ]} />
    {p && <p className="type-body-small text-on-surface-variant">When the group has no score: “No ESG score”. When the group API does not answer: “ESG score unavailable”.</p>}
  </Screen>
)
export const DecisionSummaryWatch = (p: boolean) => (
  <Screen app="Decision Workflow · Summary" client="Acme Industrial SA">
    <DataList items={[
      { label: "Proposal", value: "Renewal, €12.0m, 5 years" },
      { label: "Internal rating", value: "5+ (stable)" },
      ...(p ? [{ label: "Watch list", value: <><StatusChip state="warning">On the watch list since 2 November</StatusChip><Mark on change="added" /></> }] : []),
      { label: "Decision level", value: "Credit committee" },
    ]} />
  </Screen>
)
export const DecisionPdf = (p: boolean) => (
  <Screen app="Decision Workflow · PDF export" client="Credit decision · Acme Industrial SA">
    <DataList items={[{ label: "Decision", value: "Approved with conditions" }, { label: "Amount", value: "€12.0m" }, { label: "Decided by", value: "Credit committee, 9 December 2026" }]} />
    {p && <div className="grid gap-1"><p className="font-ui type-label-large text-on-surface">Conditions<Mark on change="added" /></p><ol className="ml-5 grid list-decimal gap-0.5 type-body-medium text-on-surface"><li>Quarterly covenant test for 12 months</li><li>Pledge on the Lyon plant registered before drawdown</li></ol></div>}
  </Screen>
)
export { ChangeMark, StatusChip }
