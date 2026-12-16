import type { ReactNode } from "react"
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Badge, Banner, Button, Card, CardContent, CardFooter, CardHeader, CardTitle, DataList,
  List, ListItem, RunButton, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, StatusChip, StepTile, StepTrack, Subheader, Table, TableBody,
  TableCell, TableHead, TableHeader, TableRow, Tabs, TabsList, TabsTrigger, TextField,
} from "@aitoolbox/react"

import { E, run, useEngine, values } from "@/engine"
import { Data, FormActions, FormError, P1, Sec, SourceLink, trackSteps } from "@/app/ui"

const text = (v: unknown) => String(v ?? "").replace(/<[^>]+>/g, "")
const ix = (x: any): number => (x.i == null ? 7 : x.i)
const submit = (action: string, extra: Record<string, unknown> = {}) => (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); run(action, { ...values(e.currentTarget), ...extra }) }
const open = (u: Record<string, unknown>) => { E.S.u = u; E.draw() }
const Add = ({ children, onClick }: { children: ReactNode; onClick: () => void }) => <div><Button variant="ghost" size="sm" onClick={onClick}>{children}</Button></div>
const VERDICT: Record<string, "success" | "warning" | "info" | "error"> = { Exists: "success", "To amend": "warning", New: "info", Question: "error" }

/** A select that travels with its form. */
function FormSelect({ name, label, options, value }: { name: string; label: string; options: string[]; value?: string }) {
  return (
    <label className="grid gap-1 type-body-small text-on-surface-variant">
      {label}
      <Select name={name} defaultValue={value ?? options[0]}>
        <SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
    </label>
  )
}

// ── Decision ─────────────────────────────────────────────────────────────────────────────────
function Decision({ x }: { x: any }) {
  const S = E.S, u = S.u, d = E.mineOf(x), other = E.decOf(x), act = E.canAct(x)
  if (!d) {
    const where = other ? `Waiting for ${E.nm(E.ME[other.role] || E.ROLE[other.role])} to ${E.lc(other.ask)}.`
      : ix(x) > 6 && x.stage !== "KB" ? `${E.nowText(x)}.`
      : x.who === "Agent" ? `${E.cap(E.haltText(x, x.i))}.`
      : x.wait ? `Waiting on ${E.nm(x.wait)}.` : x.who ? `With ${E.nm(x.who)}.` : "Nobody is assigned."
    const delegate = S.role === "del" && act && x.stage !== "KB"
    return (
      <Card>
        <CardContent className="grid grid-cols-[minmax(0,1fr)] gap-3">
          <p className="type-body-medium text-on-surface">{where}{E.scope().includes(x.dom) ? "" : ` It belongs to ${E.DOM[x.dom].n}, so you can only read it.`}</p>
          {delegate && (u.unb ? (
            <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("unok")}>
              <TextField label="What unblocked it? (required)" name="ub" autoFocus />
              <FormError />
              <FormActions label="Unblock" />
            </form>
          ) : (
            <div className="flex flex-wrap gap-2">
              {E.isStuck(x) && <Button onClick={() => E.X("unb")}>Unblock</Button>}
              <Button variant="outline" onClick={() => run("remind")}>Send reminder</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }
  const q = E.ask1(x)
  const why = d.st === "gap" ? "Read each line. Correct what is wrong, then approve." : d.st === "design" && !d.why ? "" : d.why
  const facts: [string, unknown][] = (q ? x.ev.filter((e: any) => !/^(Question from|Why it asks)/.test(e[0])) : (d.cat === "mine" && x.i > 0) || d.st === "gap" || d.st === "design" ? [] : E.facts(x, d))
    .filter((e: any) => e[0] !== "Criteria")
  const editing = u.ed || u.gp != null || u.add || u.unrel != null
  const chosen = u.mode != null ? d.a[u.mode] : null
  return (
    <Card className="border-2 border-primary">
      <CardHeader><CardTitle>{q && ["ask", "help"].includes(d.cat) ? q[1] : d.ask}</CardTitle></CardHeader>
      <CardContent className="grid grid-cols-[minmax(0,1fr)] gap-3">
        <p className="type-body-medium text-on-surface">
          {d.conf && !d.st && <>The agent suggests <strong className="font-semibold">{E.lc(d.rec)}</strong>. </>}
          {why}{" "}
          {d.conf && d.conf < 75 && <StatusChip state="warning">Not sure, {d.conf}%</StatusChip>}
        </p>
        {facts.length > 0 && <DataList items={facts.map(([label, value]) => ({ label, value: text(value) }))} />}
        {d.st && x.i < 6 && <p className="type-body-small text-on-surface-variant">If you approve, {E.haltText(x, x.i + 1)}.</p>}
      </CardContent>
      {!editing && (
        <CardFooter className="grid grid-cols-[minmax(0,1fr)] gap-3">
          {!chosen ? (
            <>
              {u.err && <FormError />}
              <div className="flex flex-wrap gap-2">
                {d.a.map((a: any, i: number) => <Button key={a[0]} variant={i ? "outline" : "default"} onClick={() => E.act(() => E.choose(x, i))}>{a[0]}</Button>)}
              </div>
            </>
          ) : (
            <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("ok")}>
              {chosen[1].pick
                ? <FormSelect name="v" label={chosen[1].label || "Application"} options={chosen[1].pick === 1 ? E.DOM[x.dom].apps.filter((n: string) => n !== d.rec) : chosen[1].pick} />
                : <TextField label={`${chosen[1].label || "Reason"} (required)`} name="v" multiline autoFocus labelBackground="var(--md-sys-color-surface-container-low)" />}
              <FormError />
              <FormActions label={chosen[0]} />
            </form>
          )}
        </CardFooter>
      )}
    </Card>
  )
}

/** A project asks the domain to deliver the item earlier. */
function Request({ x }: { x: any }) {
  const S = E.S, q = x.req
  if (!q || q.no || !["lead", "del"].includes(S.role) || !E.canAct(x)) return null
  const w = x.w && E.wgt(x.w), earlier: any[] = E.targets(x.dom, x.w).filter((t: any) => t.date <= q.d)
  const move = (t: any) => E.act(() => { const e = E.moveW([x], t.id); x.req = null; E.log(`${x.id}: moved to ${E.wname(t)}, asked by the project`); S.msg = `${x.id} moved to ${t.n}.${e}`; S.u = {}; E.draw() })
  return (
    <Card>
      <CardHeader><CardTitle>{q.p} needs it by {E.fdate(q.d)}</CardTitle></CardHeader>
      <CardContent className="grid grid-cols-[minmax(0,1fr)] gap-3">
        <p className="type-body-medium">It is {w ? `in ${w.n}, ${E.fdate(w.date)}` : "not in a wagon"}. {earlier.length ? "You can move it to an earlier wagon." : "No open wagon leaves by then."}</p>
        {S.u.reqn ? (
          <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("reqno")}><TextField label="Your answer (required)" name="rq" autoFocus /><FormError /><FormActions label="Send" /></form>
        ) : (
          <div className="flex flex-wrap gap-2">
            {earlier.map((t) => <Button key={t.id} variant="outline" onClick={() => move(t)}>Move to {t.n}, {E.fdate(t.date)}</Button>)}
            <Button variant="ghost" onClick={() => E.X("reqn")}>Keep the date and explain</Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ── Ticket ───────────────────────────────────────────────────────────────────────────────────
function Sources({ x }: { x: any }) {
  const u = E.S.u, act = E.canAct(x)
  return (
    <Sec title="Links to the sources">
      <List>
        {x.src.map((a: any, n: number) => (
          <div key={n} className="grid gap-1 px-2 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="type-body-medium text-on-surface">{E.sname(a)} <span className="text-on-surface-variant">· {a.off ? "Not related" : a.tag}</span></span>
              {a.st && <Badge variant="secondary">{a.st}</Badge>}
            </div>
            <span className="type-body-small text-on-surface-variant">{a.t}</span>
            <SourceLink href={E.url(a)} />
            {a.x && <p className="rounded-sm bg-surface-container-high px-3 py-2 ait-data">Saved extract: {a.x}</p>}
            {a.off && <p className="type-body-small text-on-surface-variant">Reason: {a.off}</p>}
            {u.unrel === n ? (
              <form className="grid gap-3 pt-2" onSubmit={submit("unrelok")}><TextField label="Reason (required)" name="ur" autoFocus /><FormError /><FormActions label="Mark not related" /></form>
            ) : act && !a.off && a.tag !== "Origin" && a.id !== x.id && <Add onClick={() => open({ unrel: n })}>Not related</Add>}
          </div>
        ))}
      </List>
      {act && (u.add ? (
        <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("addok")}><TextField label="Source URL" name="nu" inputMode="url" data autoFocus /><FormError /><FormActions label="Add source" /></form>
      ) : <Add onClick={() => E.X("add")}>+ Add a source</Add>)}
    </Sec>
  )
}

function Ticket({ x }: { x: any }) {
  const c = E.ct(x), u = E.S.u, can = E.edT(x), k = E.ak(x), kb = x.stage === "KB", l: string[] = E.crits(x)
  const past: string[][] = (E.RELX[x.id] || k[5].split("|").map((r: string) => r.split(";")[0])).map((i: string) => E.PASTS[i])
  const own: string[][] = x.kb ? [[x.kb[0], x.kb[2], x.kb[1]]] : []
  const rules = own.concat(kb ? [] : k[4].split("|").map((r: string) => r.split(";")).filter((r: string[]) => !own.some((q) => q[0] === r[0])).map((r: string[]) => [r[0], r[1], "Local"]))
  const project = x.pj && E.pjOf(x.pj), mvp = project && project.m.find((m: any) => m.n === x.mvp)
  const needs: any[] = E.S.dep.filter((d: any) => d.a === x.id && E.unit(d.b)), neededBy: any[] = E.S.dep.filter((d: any) => d.b === x.id && E.unit(d.a))
  const removeCriterion = (i: number) => E.act(() => { const n = l.slice(); n.splice(i, 1); x.crit = n.join("\n"); E.S.u = {}; E.S.msg = ""; E.log(`${x.id}: deleted an acceptance criterion`); E.draw() })
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {u.ed === "desc" ? (
        <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("edsave")}>
          <TextField label="What is needed" name="e1" multiline defaultValue={c.need} autoFocus />
          <TextField label="How it works today" name="e2" multiline defaultValue={c.now} />
          <TextField label="What is expected" name="e3" multiline defaultValue={c.want} />
          <FormError />
          <FormActions label="Save to Jira" />
        </form>
      ) : (
        <>
          <Sec title={kb ? "Today" : "How it works today"}><p className="type-body-medium">{c.now}</p></Sec>
          <Sec title={kb ? "Proposed" : "What is expected"}><p className="type-body-medium">{c.want}</p></Sec>
          <Sec title="Impact">
            <p className="type-body-medium">{c.imp}</p>
            {c.edb && <p className="type-body-small text-on-surface-variant">Edited by {E.nm(c.edb)}</p>}
            {can && <Add onClick={() => E.X("eddesc")}>Edit the description</Add>}
          </Sec>
        </>
      )}
      {x.id === "COV-172" && x.dec && (
        <Sec title="What the agent changed">
          <DataList items={[["Title, before", "Report change"], ["Title, now", x.t], ["Application, before", "Empty"], ["Application, now", E.DOM[x.dom].apps[x.app]], ["Criteria, before", "Empty"], ["Criteria, now", "1 added"]].map(([label, value]) => ({ label, value }))} />
        </Sec>
      )}
      {!kb && (
        <>
          <Sec title="Acceptance criteria">
            {l.length ? (
              <ol className="grid">
                {l.map((t, i) => u.ed === `c${i}` ? (
                  <li key={i}><form className="grid gap-3 py-2" onSubmit={submit("crsave")}><TextField label={`Criterion ${i + 1}`} name="e1" multiline defaultValue={t} autoFocus /><FormError /><FormActions label="Save" /></form></li>
                ) : (
                  <li key={i} className="flex items-start gap-3 border-t border-outline-variant py-2 first:border-t-0">
                    <Badge variant="secondary" className="mt-0.5 flex-none">{i + 1}</Badge>
                    <span className="min-w-0 flex-1 type-body-medium [overflow-wrap:anywhere]">{t}</span>
                    {can && (
                      <span className="flex flex-none gap-1">
                        <Button variant="ghost" size="sm" onClick={() => open({ ed: `c${i}` })}>Edit</Button>
                        {l.length > 1 && <Button variant="ghost" size="sm" aria-label={`Delete criterion ${i + 1}`} onClick={() => removeCriterion(i)}>Delete</Button>}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            ) : <p className="type-body-medium text-on-surface-variant">None yet.{x.draft && can ? " The agent has a draft." : ""}</p>}
            {can && (u.ed === "cnew" ? (
              <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("crsave")}><TextField label="New criterion" name="e1" multiline placeholder="Given…, when…, then…" autoFocus /><FormError /><FormActions label="Add" /></form>
            ) : (
              <div className="flex flex-wrap gap-2">
                <Button variant="ghost" size="sm" onClick={() => E.X("cradd")}>+ Add a criterion</Button>
                {!l.length && x.draft && <Button variant="ghost" size="sm" onClick={() => run("crdraft")}>Use the agent’s draft</Button>}
              </div>
            ))}
          </Sec>
          <Sec title="Examples">
            {c.ex.length ? (
              <Table>
                <TableHeader><TableRow><TableHead>Situation</TableHead><TableHead>Expected result</TableHead></TableRow></TableHeader>
                <TableBody>{c.ex.map((r: string[], i: number) => <TableRow key={i}><TableCell>{r[0]}</TableCell><TableCell>{r[1]}</TableCell></TableRow>)}</TableBody>
              </Table>
            ) : <p className="type-body-medium text-on-surface-variant">No example yet. Agents turn each example into a test.</p>}
            {can && (u.ed === "ex" ? (
              <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("exsave")}><TextField label="Situation" name="e1" autoFocus /><TextField label="Expected result" name="e2" /><FormError /><FormActions label="Add" /></form>
            ) : <Add onClick={() => E.X("exadd")}>+ Add an example</Add>)}
          </Sec>
          <Sec title="Similar work done before">
            <List>{past.map((r) => <ListItem key={r[0]} title={r[1]} supporting={r[4]} meta={<><Data>{r[0]}</Data> · {r[2]} · {r[3]}</>} />)}</List>
          </Sec>
        </>
      )}
      <Sec title="Rules that apply">
        <List>
          {rules.map((r) => (
            <div key={r[0]} className="grid gap-0.5 px-2 py-3">
              <span className="type-body-medium">{r[1]}</span>
              <span className="type-body-small text-on-surface-variant">{r[2]} rule</span>
              <SourceLink href={E.KS.kb[1] + r[0]} />
            </div>
          ))}
        </List>
      </Sec>
      {!kb && (project || needs.length > 0 || neededBy.length > 0) && (
        <Sec title="Project and dependencies">
          <List>
            {project && <ListItem onClick={() => E.go({ tab: "proj", pj: project.id, pt: "slice", item: null, a3: null, wag: null, rule: null })} title={project.n} meta={`MVP ${x.mvp} · ${mvp.name}, target ${E.fdate(mvp.date)}`} />}
            {needs.map((d) => <ListItem key={`n${d.b}`} title={`Needs first: ${E.unit(d.b).t}`} meta={<>{E.DOM[E.unit(d.b).dom].n} · <Data>{d.b}</Data> · {E.depSt(d).t}</>} />)}
            {neededBy.map((d) => <ListItem key={`b${d.a}`} title={`Needed by: ${E.unit(d.a).t}`} meta={<>{E.DOM[E.unit(d.a).dom].n} · <Data>{d.a}</Data></>} />)}
          </List>
        </Sec>
      )}
      {E.ATT[x.id] && (
        <Sec title="Attachment">
          <Accordion type="single" collapsible>
            <AccordionItem value="a">
              <AccordionTrigger><span className="ait-data">{E.ATT[x.id][0]}</span></AccordionTrigger>
              <AccordionContent><pre className="rounded-sm bg-surface-container-high px-3 py-2 whitespace-pre-wrap ait-data">{E.ATT[x.id][1]}</pre></AccordionContent>
            </AccordionItem>
          </Accordion>
        </Sec>
      )}
      <Sources x={x} />
    </div>
  )
}

// ── Work ─────────────────────────────────────────────────────────────────────────────────────
function Work({ x }: { x: any }) {
  const S = E.S, u = S.u, z: any[] = E.steps(x), now = z.findIndex((a) => a.s === "now"), d = E.decOf(x), c = E.ct(x)
  const k = u.tl && u.tl[0] === x.id ? +u.tl[1] : now < 0 ? 6 : now, a = z[k], st: string = a.st
  const select = (id: string) => { S.u = { tl: [x.id, E.ST7.indexOf(id)] }; E.R().itab = "work"; E.draw() }
  const lines = (s: string) => s.split(/; ?/)
  const track = (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      <StepTrack steps={trackSteps(x)} label={`Progress of ${x.id}`} selected={st} onSelect={select} />
      <p role="status" className="type-body-medium text-on-surface">
        {E.stepText(x, a)} {x.loop && <StatusChip state="warning">Sent back {x.loop === 1 ? "once" : `${x.loop} times`}</StatusChip>}
      </p>
    </div>
  )
  if (k > ix(x)) return <div className="grid grid-cols-[minmax(0,1fr)] gap-6">{track}<p className="type-body-medium text-on-surface-variant">Not started yet.</p></div>
  const draft = a.s === "now" && x.who === "Agent" && !x.dec && <Banner state="info">An agent is working on this step. This is its draft.</Banner>
  let body: ReactNode = null
  if (st === "refine") {
    body = (
      <>
        <DataList items={[["Application", x.app == null ? "To confirm" : E.DOM[x.dom].apps[x.app]], ["Type of work", x.work == null ? "" : E.WORK[x.work]], ["Priority", `P${x.p}`], ["Requester", c.by]].map(([label, value]) => ({ label, value }))} />
        <Sec title="Acceptance criteria">
          {E.crits(x).length ? <ol className="grid list-decimal gap-1 pl-5 type-body-medium">{E.crits(x).map((t: string, i: number) => <li key={i}>{t}</li>)}</ol> : <p className="type-body-medium text-on-surface-variant">None yet.</p>}
          <Add onClick={() => { S.u = {}; E.R().itab = "ticket"; E.draw() }}>Open the ticket</Add>
        </Sec>
      </>
    )
  } else if (st === "gap") {
    const can = E.edG(x) && x.i <= 2, g = E.gapN(x)
    const summary = E.list([[g("Exists"), "already there"], [g("To amend"), "to amend"], [g("New"), "new"], [g("Question"), "to clarify"]].filter((q) => q[0]).map((q) => `${q[0]} ${q[1]}`))
    body = (
      <>
        <p className="type-body-medium">{summary}.</p>
        <List>
          {c.gap.map((r: any, i: number) => (
            <div key={i} className="grid gap-1 px-2 py-3">
              <div className="flex items-start justify-between gap-3">
                <span className="font-ui type-title-small">{r.n}</span>
                <StatusChip state={VERDICT[r.v]}>{r.v === "Question" ? "To clarify" : r.v}</StatusChip>
              </div>
              <span className="type-body-medium">{r.e}</span>
              <span className="type-body-small text-on-surface-variant">Source: {r.s}{r.by ? ` · corrected by ${E.nm(r.by)}` : r.ok && x.i === 1 ? " · checked" : ""}</span>
              {u.gp === i ? (
                <form className="grid gap-3 pt-2" onSubmit={submit("gpsave")}>
                  <FormSelect name="gv" label="Result" options={E.VD} value={r.v} />
                  <TextField label="What exists, or the answer" name="e1" multiline defaultValue={r.e} autoFocus />
                  <FormError />
                  <FormActions label="Save" />
                </form>
              ) : can && (
                <div className="flex flex-wrap gap-1">
                  {!r.ok && r.v !== "Question" && x.i === 1 && d && d.cat === "mine" && <Button variant="ghost" size="sm" onClick={() => { r.ok = 1; E.draw() }}>Looks right</Button>}
                  <Button variant="ghost" size="sm" onClick={() => open({ gp: i, tl: u.tl })}>{r.v === "Question" ? "Answer" : "Correct"}</Button>
                </div>
              )}
            </div>
          ))}
        </List>
        {can && (u.ed === "gnew" ? (
          <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("gnsave")}>
            <TextField label="Need" name="e1" autoFocus />
            <FormSelect name="gv" label="Result" options={E.VD} value="New" />
            <TextField label="What exists today" name="e2" />
            <FormError />
            <FormActions label="Add" />
          </form>
        ) : <Add onClick={() => E.X("gnadd")}>+ Add a need</Add>)}
      </>
    )
  } else if (st === "design") {
    const s = c.sol, can = E.edS(x)
    const parts: [string, string][] = [["how", "How it works"], ["comp", "Components changed"], ["ifc", "Interfaces"], ["data", "Data"], ["test", "Tests planned"], ["risk", "Risks"]]
    body = (
      <>
        {parts.map(([key, title]) => (
          <Sec key={key} title={title}>
            {u.ed === `s-${key}` ? (
              <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("slsave")}>
                <TextField label={title} name="e1" multiline defaultValue={s[key].replace(/; ?/g, "\n")} helper={["comp", "test"].includes(key) ? "One per line." : undefined} autoFocus />
                <FormError />
                <FormActions label="Save" />
              </form>
            ) : (
              <>
                {["comp", "test"].includes(key) ? <ul className="grid list-disc gap-1 pl-5 type-body-medium">{lines(s[key]).map((t) => <li key={t}>{t}</li>)}</ul> : <p className="type-body-medium">{s[key]}</p>}
                {can && <Add onClick={() => open({ ed: `s-${key}`, tl: u.tl })}>Edit</Add>}
              </>
            )}
          </Sec>
        ))}
        {c.solb && <p className="type-body-small text-on-surface-variant">Edited by {E.nm(c.solb)}</p>}
      </>
    )
  } else if (x.id === "COV-174" && a.s === "now") {
    body = <><Banner state="info">{E.CODENOTE[x.id]}</Banner><Sec title="Design to follow"><p className="type-body-medium">{c.sol.how}</p></Sec></>
  } else {
    const diff: string[] | undefined = E.DIFF[x.id], pr = x.src.find((q: any) => q.k === "code"), running = a.s === "now" && st === "dev"
    body = (
      <>
        {E.CODENOTE[x.id] && a.s === "now" && <Banner state="info">{E.CODENOTE[x.id]}</Banner>}
        {st === "merge" && <DataList items={[{ label: "Target", value: "Wagon branch" }, { label: "Conflicts", value: "None" }]} />}
        {st === "pr" && <p className="type-body-medium">{c.want}</p>}
        {st === "review" && (
          <Sec title="Remarks">
            {c.rem.length ? <List>{c.rem.map((r: string[], i: number) => <ListItem key={i} title={r[0]} meta={r[1]} />)}</List> : <p className="type-body-medium text-on-surface-variant">No remark.</p>}
            {E.edP(x) && (u.ed === "rem" ? (
              <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("rmsave")}><TextField label="Your remark" name="e1" multiline autoFocus /><FormError /><FormActions label="Add to the PR" /></form>
            ) : <Add onClick={() => E.X("rmadd")}>+ Add a remark to the PR</Add>)}
          </Sec>
        )}
        <Sec title={running && !x.dec ? "Files concerned" : "Files changed"}>
          <DataList items={c.files.map((f: any[]) => ({ label: <span className="ait-data">{f[0]}</span>, value: f[1] + f[2] ? <><span className="text-success">+{f[1]}</span> <span className="text-error">−{f[2]}</span></> : "Not changed yet" }))} />
          {diff && (
            <pre tabIndex={0} aria-label="Code change" className="overflow-x-auto rounded-sm bg-surface-container-high py-2 ait-data">
              {diff.slice(1).map((line, i) => (
                <span key={i} className={`block min-w-max px-3 ${line[0] === "+" ? "bg-success-container text-on-success-container" : line[0] === "-" ? "bg-error-container text-on-error-container" : ""}`}>{line}</span>
              ))}
            </pre>
          )}
        </Sec>
        <Sec title="Tests">
          <List>{lines(c.sol.test).map((t) => <ListItem key={t} title={<span className="font-body type-body-medium">{t}</span>} trailing={!running && <StatusChip state="success">Passed</StatusChip>} />)}</List>
          {pr && <SourceLink href={E.url(pr)} />}
        </Sec>
      </>
    )
  }
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-6">{track}{draft}{body}</div>
}

// ── Activity ─────────────────────────────────────────────────────────────────────────────────
function Activity({ x }: { x: any }) {
  const c = E.ct(x), u = E.S.u
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {E.canAct(x) && (
        <form key={c.act.length} className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={submit("cmsend")}>
          <TextField label="Write a message" name="cm" multiline placeholder="Ask a question, or leave a note" />
          <FormSelect name="ct" label="To" options={["The team", "The requester", "The agent"]} value={u.ct} />
          {u.ce && <p role="alert" className="type-body-small text-error">{u.ce}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" variant="outline">Send</Button>
            {c.wq && <Demo><Button variant="ghost" size="sm" type="button" onClick={() => run("cmans")}>Simulate the requester’s answer</Button></Demo>}
          </div>
        </form>
      )}
      <Sec title="Everything so far">
        <List>
          {c.act.map((a: any, i: number) => (
            <ListItem
              key={i}
              lead={<StepTile step={{ state: "done", actor: a.who === "Agent" ? "agent" : "person" }} size={24} />}
              title={<>{E.who1(a.who)} <span className="font-body type-body-medium">{a.k === "c" ? (a.to ? `to ${E.lc(a.to)}` : "") : a.t}</span></>}
              supporting={a.k === "c" && <span className="block rounded-sm bg-surface-container-high px-3 py-2 [overflow-wrap:anywhere]">{a.t}</span>}
              meta={E.ago(a.d)}
              trailing={a.st && x.stage !== "KB" && <Button variant="ghost" size="sm" onClick={() => { E.R().itab = "work"; E.S.u = { tl: [x.id, E.ST7.indexOf(a.st)] }; E.draw() }}>See it</Button>}
            />
          ))}
        </List>
      </Sec>
    </div>
  )
}

// ── Settings ─────────────────────────────────────────────────────────────────────────────────
function Pick({ label, value, options, onChange }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <label className="grid gap-1 type-body-small text-on-surface-variant">
      {label}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label}><SelectValue>{options.find((o) => o[0] === value)?.[1]}</SelectValue></SelectTrigger>
        <SelectContent>{options.map(([id, n]) => <SelectItem key={id} value={id}>{n}</SelectItem>)}</SelectContent>
      </Select>
    </label>
  )
}

function Settings({ x }: { x: any }) {
  const S = E.S, act = E.canAct(x), kb = x.stage === "KB", lead = act && ["lead", "del"].includes(S.role), assign = act && (lead || S.role === "arch")
  const people: string[] = E.PEOPLE.includes(x.who) || !x.who ? E.PEOPLE : [x.who, ...E.PEOPLE]
  const wagons: any[] = E.WG(x.dom).concat(S.sw.filter((w: any) => w.doms.includes(x.dom))).filter((w: any) => !w.gone || w.id === x.w)
  const set = (k: string, v: unknown) => E.act(() => E.setItem(x, k, v))
  const can = E.canR(x)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid gap-4 @2xl:grid-cols-3">
        {lead && <Pick label="Priority" value={`P${x.p}`} options={["P1", "P2", "P3"].map((p) => [p, p])} onChange={(v) => set("pri", v)} />}
        {assign && !kb && x.i < 7 && <Pick label="Assigned to" value={x.who || "Nobody"} options={["Nobody", ...people].map((p) => [p, p])} onChange={(v) => set("who", v)} />}
        {lead && !kb && !E.locked(x) && <Pick label="Wagon" value={x.w || "none"} options={[["none", "No wagon"], ...wagons.map((w): [string, string] => [w.id, w.n + (w.doms ? " (shared)" : "")])]} onChange={(v) => set("wg", v === "none" ? "" : v)} />}
      </div>
      {!kb && x.i < 7 && (
        <Sec title="Where the agent stops">
          {!E.canAgent(x) ? <p className="type-body-medium">Only people work on this type of item. The domain delegate can change it in Configuration.</p> : (
            <>
              <p className="type-body-medium">Choose how each step is done. The agent chains the steps and stops only where you ask.</p>
              {can && (
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={() => set("pre", "all")}>Stop at every step</Button>
                  <Button variant="outline" size="sm" onClick={() => set("pre", "key")}>Design and review</Button>
                  <Button variant="outline" size="sm" onClick={() => set("pre", "min")}>Only required stops</Button>
                </div>
              )}
              <List>
                {E.ST7.map((st: string, i: number) => {
                  const past = i < ix(x), m: string = E.mode(x, st), required = E.must(x, st)
                  return (
                    <div key={st} className="flex min-h-14 items-center justify-between gap-3 px-2 py-2">
                      <span className="grid">
                        <span className="font-ui type-title-small">{E.L7[st]}</span>
                        {m === "stop" && !past && <span className="type-body-small text-on-surface-variant">{E.cap(E.nm(E.ME[E.val7(x, st)]))} approves{required ? " (required)" : ""}</span>}
                      </span>
                      {past ? <span className="type-body-small text-on-surface-variant">Done</span> : can ? (
                        <Select value={m} onValueChange={(v) => set("rt", [st, v])}>
                          <SelectTrigger className="w-52" aria-label={E.L7[st]}><SelectValue>{E.OPT[m]}</SelectValue></SelectTrigger>
                          <SelectContent>{Object.keys(E.OPT).filter((o) => o !== "auto" || !required).map((o) => <SelectItem key={o} value={o}>{E.OPT[o]}</SelectItem>)}</SelectContent>
                        </Select>
                      ) : <span className="type-body-small text-on-surface-variant">{E.OPT[m]}</span>}
                    </div>
                  )
                })}
              </List>
              <p className="type-body-small text-on-surface-variant">Required stops come from the autonomy level ({E.LNX[E.level(x)]}). After the merge, the wagon takes over.</p>
            </>
          )}
        </Sec>
      )}
    </div>
  )
}

/** What exists only to show the mockup moving: it stands for time passing. */
const Demo = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-outline px-2 py-1 type-body-small text-on-surface-variant">Demo only {children}</span>
)

// ── Page ─────────────────────────────────────────────────────────────────────────────────────
export function ItemScreen({ id }: { id: string }) {
  useEngine()
  const S = E.S, r = E.R(), x = E.get(id)
  if (!x) return null
  const c = E.ct(x), kb = x.stage === "KB", q: any[] | null = E.qmode() ? E.dayq() : null, i = q ? q.findIndex((z) => z.k === x.id) : -1
  const w = x.w && E.wgt(x.w), tabs: [string, string][] = E.ITABS(x)
  let tab: string = r.itab && tabs.some((t) => t[0] === r.itab) ? r.itab : E.defTab(x)
  if (S.u.tl && !kb) tab = "work"
  const back = r.tab === "wag" ? (r.wag ? E.wgt(r.wag).n : "Wagons") : r.tab === "kb" && r.rule ? "the rule" : r.tab === "proj" && r.pj ? E.pjOf(r.pj).n : E.TITLE(r.tab)
  const created = c.act.length ? c.act[c.act.length - 1].d : x.age, messages = c.act.filter((a: any) => a.k === "c").length
  const context = [E.scope().length > 1 || !E.scope().includes(x.dom) ? E.DOM[x.dom].n : "", x.app != null ? E.DOM[x.dom].apps[x.app] : "", w ? w.n : "", `${kb ? "proposed" : "asked"} by ${c.by}, ${E.lc(E.ago(created))}`].filter(Boolean).join(" · ")
  const runnable = E.canAct(x) && x.who === "Agent" && !x.dec && ix(x) <= 6
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <Subheader
        backLabel={`Back to ${back}`}
        onBack={() => E.go({ item: null, a3: null })}
        title={x.t}
        status={<P1 p={x.p} />}
        context={context}
        actions={i >= 0 ? <span className="type-body-small text-on-surface-variant">{i + 1} of {q!.length}</span> : undefined}
      />
      <p className="type-body-large text-on-surface"><Data>{x.id}</Data> · {c.need}</p>
      <Request x={x} />
      <Decision x={x} />
      <Tabs value={tab} onValueChange={(t) => { S.u = {}; S.msg = ""; r.itab = t; E.draw() }}>
        <TabsList aria-label="Item sections">
          {tabs.map(([tid, label]) => <TabsTrigger key={tid} value={tid}>{label}{tid === "act" && messages ? ` (${messages})` : ""}</TabsTrigger>)}
        </TabsList>
      </Tabs>
      {tab === "work" ? <Work x={x} /> : tab === "act" ? <Activity x={x} /> : tab === "set" ? <Settings x={x} /> : <Ticket x={x} />}
      {runnable && <div><Demo><RunButton size="sm" onClick={() => run("sim")}>Let the agent run</RunButton></Demo></div>}
    </div>
  )
}

/** The architect decides whether agents may run alone up to the merge on one type of work. */
export function AutonomyRequestScreen({ k }: { k: string }) {
  useEngine()
  const c = E.cell(k), u = E.S.u
  const proof = [["Agreement with people", `${c.ag}% (needs 90%)`], ["Weeks at threshold", `${c.wk} (needs 4)`], ["Corrections, last 4 weeks", c.co], ["Rollbacks, last 4 weeks", c.rb], ["Highest level allowed", c.cap]]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <Subheader backLabel="Back to My actions" onBack={() => E.go({ item: null, a3: null })} title={E.cname(k)} context="Autonomy request" />
      <Card className="border-2 border-primary">
        <CardHeader><CardTitle>Let agents run alone up to the merge?</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-[minmax(0,1fr)] gap-3">
          <p className="type-body-medium">Today a person reviews each PR. With this level (A3), the agent runs up to the merge without a stop, unless someone adds one. People still approve the wagon report before UAT.</p>
          <DataList items={proof.map(([label, value]) => ({ label, value }))} />
        </CardContent>
        <CardFooter>
          {u.mode == null ? (
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => run("a3ok")}>Approve A3</Button>
              <Button variant="outline" onClick={() => E.X("a3no")}>Refuse</Button>
            </div>
          ) : (
            <form className="grid w-full gap-3" onSubmit={submit("a3ref")}><TextField label="Reason (required)" name="v" multiline autoFocus /><FormError /><FormActions label="Refuse" /></form>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
