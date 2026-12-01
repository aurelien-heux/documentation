import { useState } from "react"

import { Badge } from "@/components/reui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Panel } from "@/app/ui"
import { PROFILES, THRESHOLDS, type Profile } from "@/lib/data"

/** Owned by Engineering: which profiles take a test, which test, and the pass threshold. */
export function TestsScreen() {
  const [rows, setRows] = useState(() => PROFILES.map((profile) => ({ profile, tested: THRESHOLDS[profile] > 0, threshold: THRESHOLDS[profile] || 70 })))
  const [dirty, setDirty] = useState(false)
  const update = (profile: Profile, patch: Partial<(typeof rows)[number]>) => { setRows((rs) => rs.map((r) => (r.profile === profile ? { ...r, ...patch } : r))); setDirty(true) }
  return (
    <>
      <Card className="gap-0 py-0">
        <CardHeader className="items-center gap-1 px-4 py-3">
          <CardTitle>Technical tests</CardTitle>
          <CardDescription>After screening is validated, the matching test is triggered automatically and HackerRank sends the invitation. Profiles without a test go straight to interview.</CardDescription>
          <CardAction><Button disabled={!dirty} onClick={() => setDirty(false)}>Save changes</Button></CardAction>
        </CardHeader>
        <CardContent className="overflow-x-auto border-t p-0">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="bg-muted text-muted-foreground text-xs">
                <th scope="col" className="px-4 py-2.5">Profile</th>
                <th scope="col" className="px-4 py-2.5">Subject to test</th>
                <th scope="col" className="px-4 py-2.5">Test on HackerRank</th>
                <th scope="col" className="px-4 py-2.5">Pass threshold</th>
                <th scope="col" className="px-4 py-2.5">Seniority adjustment</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.profile} className="border-t">
                  <th scope="row" className="px-4 py-2 text-sm">{r.profile}</th>
                  <td className="px-4 py-2"><Switch checked={r.tested} onCheckedChange={(tested) => update(r.profile, { tested })} aria-label={`${r.profile} is subject to a test`} /></td>
                  <td className="px-4 py-2">{r.tested ? `${r.profile} assessment` : <span className="text-muted-foreground">Straight to interview</span>}</td>
                  <td className="px-4 py-2">
                    {r.tested ? (
                      <div className="flex items-center gap-2">
                        <Input type="number" min={0} max={100} value={r.threshold} onChange={(e) => update(r.profile, { threshold: Number(e.target.value) })} aria-label={`Pass threshold for ${r.profile}, in percent`} className="ait-data w-20" />
                        <span className="text-muted-foreground">%</span>
                      </div>
                    ) : <span className="text-muted-foreground">—</span>}
                  </td>
                  <td className="px-4 py-2"><Badge variant="outline" size="lg">Not defined</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
      <Panel title="Who decides">
        <p className="text-muted-foreground m-0">Thresholds are set by Engineering, in discussion with the portfolios and the Recruitment Cell. Whether they vary with seniority is still open. The Recruitment Cell can move a candidate from screening to interview directly, without the test.</p>
      </Panel>
    </>
  )
}
