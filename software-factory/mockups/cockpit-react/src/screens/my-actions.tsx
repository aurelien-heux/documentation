import { XIcon } from "lucide-react"
import { Badge, Banner, Button, Card, CardContent, CardHeader, CardTitle, EmptyState, IconButton, List, ListItem, StatusChip, TextField } from "@aitoolbox/react"

import { E, run, useEngine, values } from "@/engine"
import { Data, DecisionRow, FormActions, FormError, P1, Sec } from "@/app/ui"

const STOP = ["ask", "help", "fail"]

/** What waits for an operational role: agents that are stopped first, then decisions, then its own work. */
function Decisions() {
  const S = E.S, q: any[] = E.dayq()
  const stuck: any[] = S.role === "del" ? E.stuck().filter((x: any) => !q.some((z) => z.x === x)) : []
  const asks: any[] = S.role === "del" ? S.asks.filter((a: any) => a.dom === S.dom && !a.a) : []
  const wagons: any[] = E.wTodo(), requests: any[] = E.reqs()
  const groups: [string, any[]][] = [
    ["Agents are waiting for your answer", q.filter((z) => STOP.includes(z.cat))],
    ["To decide", q.filter((z) => !STOP.includes(z.cat) && z.cat !== "mine")],
    ["Your own work", q.filter((z) => z.cat === "mine")],
  ]
  const wagonTitle = (w: any) => ({ go: `Read the report of ${w.n}`, fail: `A test failed in ${w.n}`, ask: `Approve the checks of ${w.n}`, ok: `Promote ${w.n} to staging`, sta: `Request the release of ${w.n}` } as Record<string, string>)[w.st]

  return (
    <>
      {asks.map((a) => {
        const i = S.asks.indexOf(a)
        return (
          <Card key={i}>
            <CardHeader><CardTitle>{a.by} asks: {a.t}</CardTitle></CardHeader>
            <CardContent>
              <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={(e) => { e.preventDefault(); Object.assign(E.FORM, { [`ans${i}`]: values(e.currentTarget).answer }); E.reply(i) }}>
                <TextField label="Your answer" name="answer" />
                <FormError />
                <div><Button type="submit">Reply</Button></div>
              </form>
            </CardContent>
          </Card>
        )
      })}
      {!q.length && !stuck.length && !asks.length && !wagons.length && !requests.length && (
        <EmptyState state="success" title="Nothing to decide">Agents continue on their own.</EmptyState>
      )}
      {groups.filter((g) => g[1].length).map(([title, rows]) => (
        <Sec key={title} title={`${title} (${rows.length})`}>
          <List>{rows.map((z) => <DecisionRow key={z.k} z={z} />)}</List>
        </Sec>
      ))}
      {wagons.length > 0 && (
        <Sec title={`Wagons (${wagons.length})`}>
          <List>
            {wagons.map((w) => (
              <ListItem key={w.id} onClick={() => E.go({ tab: "wag", wag: w.id, wm: null, item: null })} title={wagonTitle(w)}
                meta={`${E.pl(E.inW(w).length, "item")}, leaves on ${E.fdate(w.date)}`} trailing={w.st === "fail" && <StatusChip state="error">Failed</StatusChip>} />
            ))}
          </List>
        </Sec>
      )}
      {requests.length > 0 && (
        <Sec title={`Asked by projects (${requests.length})`}>
          <List>
            {requests.map((x) => {
              const w = x.w && E.wgt(x.w)
              return <ListItem key={x.id} onClick={() => E.go({ item: x.id, a3: null })} title={x.t} supporting={`Can it leave by ${E.fdate(x.req.d)}?`}
                meta={<><Data>{x.id}</Data> · {x.req.p} · {w ? `now in ${w.n}, ${E.fdate(w.date)}` : "no wagon"}</>} />
            })}
          </List>
        </Sec>
      )}
      {stuck.length > 0 && (
        <Sec title={`Stuck in your domain (${stuck.length})`}>
          <List>
            {stuck.map((x) => (
              <ListItem key={x.id} onClick={() => E.go({ item: x.id, a3: null })} title={x.t}
                meta={<>{E.days(x.age)}, waiting on {E.nm(E.waitOn(x))} · <Data>{x.id}</Data></>} trailing={<P1 p={x.p} />} />
            ))}
          </List>
        </Sec>
      )}
    </>
  )
}

/** What Head of IT and Head of Domains read: the points that need attention, by domain, and their steering agenda. */
function Steering() {
  const S = E.S, sc: string[] = E.scope(), signals: any[] = E.signals()
  const sum = (k: "a" | "p") => sc.reduce((n, d) => n + E.DOM[d][k].slice(4).reduce((x: number, y: number) => x + y, 0), 0)
  const a = sum("a"), p = sum("p")
  const byDomain = sc.map((d): [string, any[]] => [d, signals.filter((z) => z[1] === d)]).filter((z) => z[1].length)
    .sort((x, y) => x[1][0][0] - y[1][0][0] || y[1].length - x[1].length)
  return (
    <>
      <p className="type-body-large text-on-surface">{a + p} items delivered in 4 weeks, {Math.round((a / (a + p)) * 100)}% by agents. {E.pl(E.stuck().length, "item")} stuck now.</p>
      {S.agenda.length > 0 && (
        <Sec title={`Steering agenda (${S.agenda.length})`}>
          <List>
            {S.agenda.map((t: string, i: number) => (
              <ListItem key={t} title={t} trailing={<IconButton label={`Remove: ${t}`} size="icon-sm" onClick={() => { S.agenda.splice(i, 1); E.draw() }}><XIcon /></IconButton>} />
            ))}
          </List>
        </Sec>
      )}
      <div className="grid gap-4 @4xl:grid-cols-2">
        {byDomain.map(([d, l]) => {
          const name: string = E.DOM[d].n, more = S.u.more === d, shown = l.slice(0, more ? 99 : 2)
          const asked = S.asks.filter((q: any) => q.dom === d && q.by === E.ROLE[S.role]).pop()
          const onAgenda = l.every((y) => S.agenda.includes(y[2]))
          const strip = (t: string) => { const s = t.slice(name.length + 2); return s.charAt(0).toUpperCase() + s.slice(1) }
          const level = l[0][0]
          return (
            <Card key={d}>
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle>{name}</CardTitle>
                {level === 1 ? <StatusChip state="error">Now</StatusChip> : level === 2 ? <StatusChip state="warning">This week</StatusChip> : <Badge variant="secondary">Plan</Badge>}
              </CardHeader>
              <CardContent className="grid grid-cols-[minmax(0,1fr)] gap-3">
                <ul className="grid list-disc gap-1 pl-5 type-body-medium text-on-surface">{shown.map((y) => <li key={y[2]}>{strip(y[2])}</li>)}</ul>
                {l.length > 2 && !more && <div><Button variant="ghost" size="sm" onClick={() => { S.u.more = d; E.draw() }}>{l.length - 2} more</Button></div>}
                {asked && <Banner state={asked.a ? "success" : "info"} title={`You asked: ${asked.t}`}>{asked.a ? `Answer: ${asked.a}` : "Waiting for the domain delegate."}</Banner>}
                {S.u.askd === d ? (
                  <form className="grid grid-cols-[minmax(0,1fr)] gap-3" onSubmit={(e) => { e.preventDefault(); Object.assign(E.FORM, { aq: values(e.currentTarget).question }); E.heads("asks", d) }}>
                    <TextField label="Your question" name="question" multiline defaultValue={S.u.draft} autoFocus />
                    <FormError />
                    <FormActions label="Send" />
                  </form>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    {!(asked && !asked.a) && <Button variant="outline" onClick={() => E.heads("askd", d)}>Ask the delegate</Button>}
                    {onAgenda ? <StatusChip state="success">On the agenda</StatusChip> : <Button variant="outline" onClick={() => E.heads("ag", d)}>Add to steering</Button>}
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  )
}

/** What waits for the project manager, by project. */
function ProjectManager() {
  const l: any[] = E.pmTodo()
  if (!l.length) return <EmptyState state="success" title="Nothing waits for you" />
  return (
    <>
      {E.S.pj.filter((p: any) => l.some((z) => z[1] === p)).map((p: any) => (
        <Sec key={p.id} title={p.n}>
          <List>
            {l.filter((z) => z[1] === p).map((z) => (
              <ListItem key={z[2] + z[3]} onClick={() => E.go({ tab: "proj", pj: p.id, pt: z[2], item: null, a3: null, wag: null, rule: null })} title={z[3]} meta={E.PT.find((t: any) => t[0] === z[2])[1]} />
            ))}
          </List>
        </Sec>
      ))}
    </>
  )
}

/** My actions: the first page of every role. */
export function MyActionsScreen() {
  useEngine()
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-6">{E.S.role === "pm" ? <ProjectManager /> : E.ro() ? <Steering /> : <Decisions />}</div>
}

/** The list of decisions kept beside an open item on wide screens, so that the next one is one click away. */
export function DecisionRail() {
  useEngine()
  const q: any[] = E.dayq(), current = E.R().item
  return (
    <aside aria-label={`My actions (${q.length})`} className="grid content-start gap-2">
      <h2 className="font-ui type-title-small text-on-surface">My actions ({q.length})</h2>
      <List>{q.map((z) => <DecisionRow key={z.k} z={z} current={current === z.k} />)}</List>
    </aside>
  )
}

export { run }
