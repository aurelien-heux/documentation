import { useState } from "react"
import { ArrowLeft, Check, Send } from "lucide-react"

import { Stepper, StepperIndicator, StepperItem, StepperNav, StepperSeparator, StepperTitle, StepperTrigger } from "@/components/reui/stepper"
import { Timeline, TimelineContent, TimelineDate, TimelineHeader, TimelineIndicator, TimelineItem, TimelineSeparator, TimelineTitle } from "@/components/reui/timeline"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Data, Panel, StatusChip, statusTone } from "@/app/ui"
import { STAGES, SUBJECT_TO_TEST, fmtDate, proposal, submittedBy, type Application } from "@/lib/data"

const STEPS = ["CV screening", "Technical test", "Interview", "Selection", "Offer"] as const
const MESSAGES: Record<string, string> = {
  "Invite to interview": "Thank you for completing the technical test. We would like to continue with an interview and will contact you to agree on a date.",
  "Invite to interview (no test)": "Thank you for your application. We would like to continue with an interview and will contact you to agree on a date.",
  "Send technical test": "Thank you for your application. The next step is a short technical test; you will receive the link separately.",
  "Decline after test": "Thank you for the time you gave to the technical test. We will not continue with your application for this position, and we would like to keep in touch for future opportunities.",
  "Decline after screening": "Thank you for your application. We will not continue for this position, and we would like to keep your profile for future opportunities, with your consent.",
}

function Feedback({ role, verdict, note }: { role: string; verdict: "Advance" | "Decline"; note: string }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2 border-t pt-3 first:border-t-0 first:pt-0">
      <div className="min-w-0"><div style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}>{role}</div><div className="text-muted-foreground">{note}</div></div>
      <StatusChip tone={verdict === "Advance" ? "success" : "error"}>{verdict}</StatusChip>
    </div>
  )
}

/** One application: where it stands in Qualify Competencies, what was recorded, and the response awaiting review. */
export function ApplicationScreen({ a, onBack }: { a: Application; onBack: () => void }) {
  const [sent, setSent] = useState(false)
  const reachedIdx = STAGES.indexOf(a.reached)
  const step = Math.min(Math.max(reachedIdx, 1), 5) // Sourced shows the first step as upcoming
  const tested = SUBJECT_TO_TEST(a.profile)
  const toReview = a.status === "Response to review"
  const p = toReview ? proposal(a) : undefined
  const advance = Number(a.id.slice(-1)) % 3 !== 0
  const screened = reachedIdx > 1 || (a.reached === "CV screening" && a.status !== "Awaiting feedback")
  const canSkipTest = a.stage === "CV screening" || (a.stage === "Technical test" && a.testScore === undefined)

  return (
    <>
      {/* Subheader: back, title, context and actions in one row */}
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="ghost" size="icon" aria-label="Back to applications" onClick={onBack}><ArrowLeft /></Button>
        <div className="min-w-48 flex-1">
          <h1 className="m-0 truncate text-[22px] leading-7">{a.candidate}</h1>
          <div className="text-muted-foreground truncate">{a.need.title} · <Data>{a.need.id}</Data> · {a.contract} · <Data>{a.id}</Data></div>
        </div>
        <StatusChip tone={statusTone(a.status)}>{a.stage === "Closed" ? a.status : `${a.stage} · ${a.status}`}</StatusChip>
        {canSkipTest && tested && <Button variant="outline">Move to interview directly</Button>}
      </div>

      <div className="bg-card overflow-x-auto rounded-xl border p-4">
        <Stepper value={step} className="min-w-[560px]">
          <StepperNav>
            {STEPS.map((label, i) => (
              <StepperItem key={label} step={i + 1} className="relative flex-1 items-start">
                <StepperTrigger className="flex flex-col gap-2" tabIndex={-1}>
                  <StepperIndicator>{i + 1 < step ? <Check aria-hidden="true" className="size-3.5" /> : i + 1}</StepperIndicator>
                  <StepperTitle className="text-xs">{label === "Technical test" && !tested ? "No test for this profile" : label}</StepperTitle>
                </StepperTrigger>
                {i < STEPS.length - 1 && <StepperSeparator className="absolute inset-x-0 top-3 left-[calc(50%+16px)] m-0 group-data-[orientation=horizontal]/stepper-nav:w-[calc(100%-32px)] group-data-[orientation=horizontal]/stepper-nav:flex-none group-data-[state=completed]/step:bg-primary" />}
              </StepperItem>
            ))}
          </StepperNav>
        </Stepper>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-4">
          <Panel title="CV screening">
            {screened ? (
              <>
                <Feedback role="Engineer" verdict={advance ? "Advance" : "Decline"} note="Assessed against the standardized criteria for this profile." />
                <Feedback role="Portfolio member" verdict={advance ? "Advance" : "Decline"} note="Assessed against the standardized criteria for this profile." />
              </>
            ) : <p className="text-muted-foreground m-0">Waiting for feedback from an engineer and a portfolio member.</p>}
          </Panel>

          <Panel title="Technical test">
            {!tested ? <p className="text-muted-foreground m-0">This profile is not subject to a technical test: once screening is validated, the candidate goes straight to interview.</p>
              : a.testScore === undefined ? <p className="text-muted-foreground m-0">{reachedIdx >= 2 ? "Test triggered automatically after screening was validated; HackerRank sent the invitation. The score will be retrieved automatically." : "The matching test is triggered automatically once screening is validated; HackerRank sends the invitation."}</p>
              : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div><Data className="!text-[22px] !leading-7">{a.testScore}%</Data> <span className="text-muted-foreground">pass threshold <Data>{a.threshold}%</Data></span></div>
                    <StatusChip tone={a.testScore >= a.threshold ? "success" : "error"}>{a.testScore >= a.threshold ? "Passed" : "Below threshold"}</StatusChip>
                  </div>
                  <div className="bg-muted relative h-2.5 rounded-full" role="img" aria-label={`Score ${a.testScore}% against a pass threshold of ${a.threshold}%`}>
                    <div className="bg-secondary-foreground/70 h-full rounded-full" style={{ width: `${a.testScore}%` }} />
                    <div className="bg-primary absolute -top-1 h-[18px] w-0.5" style={{ left: `${a.threshold}%` }} />
                  </div>
                  <p className="text-muted-foreground m-0">{a.profile} assessment on HackerRank, which sent the invitation and scored the test; the score was retrieved by the platform.</p>
                </>
              )}
          </Panel>

          <Panel title="Interview">
            <p className="text-muted-foreground m-0">{reachedIdx >= 3 ? "Held by an engineer and a portfolio member; their opinion concludes the competency qualification." : "Not reached yet."}</p>
          </Panel>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <Panel title="Proposed response">
            {p && !sent ? (
              <>
                <div className="flex flex-wrap items-center gap-2"><StatusChip tone={p.tone}>{p.response}</StatusChip><Data className="text-muted-foreground">{p.basis}</Data></div>
                <Textarea aria-label="Response to the candidate" defaultValue={MESSAGES[a.stage === "CV screening" && p.response === "Invite to interview" ? "Invite to interview (no test)" : p.response]} rows={6} />
                <p className="text-muted-foreground m-0 text-xs">Pre-generated by the platform. It is sent only when you send it.</p>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => setSent(true)}><Send aria-hidden="true" />Send response</Button>
                  <Button variant="ghost">Change outcome</Button>
                </div>
              </>
            ) : sent ? <div className="flex items-center gap-2"><StatusChip tone="success">Marked as sent</StatusChip><span className="text-muted-foreground">Mockup only: nothing was sent.</span></div>
              : <p className="text-muted-foreground m-0">No response is waiting for review.</p>}
          </Panel>

          <Panel title="History">
            <Timeline defaultValue={5} className="w-full">
              {[
                ["Application received", `Recorded by the scan of the recruitment mailbox · source: ${submittedBy(a) ?? a.source}`, true],
                ["Screening completed", "Candidate information entered, duplicates checked, feedback recorded", screened],
                ["Technical test triggered", "Automatic, after screening was validated; invitation sent by HackerRank", tested && reachedIdx >= 2],
                ["Score retrieved", "Automatic, from HackerRank", a.testScore !== undefined],
                ["Response proposed", "Waiting for the Recruitment Cell", toReview],
              ].filter(([, , shown]) => shown).map(([title, text], i) => (
                <TimelineItem key={String(title)} step={i + 1}>
                  <TimelineHeader>
                    <TimelineDate><Data className="!text-xs">{fmtDate(new Date(a.updatedAt.getTime() - (4 - i) * 2 * 864e5))}</Data></TimelineDate>
                    <TimelineTitle>{title}</TimelineTitle>
                  </TimelineHeader>
                  <TimelineIndicator />
                  <TimelineSeparator />
                  <TimelineContent>{text}</TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </Panel>
        </div>
      </div>
    </>
  )
}
