// The evidence a person needs at each step and gate: architecture views with what changes, mockups, deliverable
// texts, tables, diffs. Made-up content; the kinds of evidence per gate follow the deliverable chain of the
// architecture document (framing brief and note, ADD, gap list, ADR, design note, detailed design, code, G4 report).
import type { ReactNode } from "react"
import { ChangeMark, StatusChip } from "@aitoolbox/react"
import { CreditFileWaiver, CreditProposalEsg, DecisionPdf, DecisionSummaryWatch, DiffEvidence, MockEvidence, SequenceEvidence, TableEvidence, TextEvidence, ViewEvidence } from "@/evidence/parts"

export interface Pack {
  /** The step or gate, and what it checks, in one line. */
  gate: string
  /** The change put in perspective: one line per angle. */
  glance: [angle: string, what: ReactNode][]
  /** The deliverables this gate checks. */
  deliverables: [name: string, state: "Present" | "Not needed" | "Missing" | "Not checked", note: string][]
  evidence: [tab: string, node: ReactNode][]
}
const A = "Prepared by the agent"
const ok = <StatusChip state="success">Pass</StatusChip>, ko = <StatusChip state="error">Fail</StatusChip>, conform = <StatusChip state="success">Conforms</StatusChip>
const D = { designed: [{ value: "changes", label: "Difference" }, { value: "baseline", label: "Designed" }, { value: "target", label: "Built" }] } as const

const rating: Pack = {
  gate: "G2 · Is the target compliant, and is the gap known?",
  glance: [
    ["Architecture", <>1 interface <ChangeMark change="removed" />, 1 interface and 1 event <ChangeMark change="added" />, 2 components <ChangeMark change="changed" /></>],
    ["Data", <>1 data object <ChangeMark change="added" />: a local copy of the rating in Credit File</>],
    ["Screens", "The proposal shows the date of the rating. No other screen changes"],
    ["Class and gates", "Incremental: G2, G3, G4. One domain, so the domain architect decides"],
    ["Risk", "Events applied out of order would show an older rating"],
  ],
  deliverables: [
    ["ADD, baseline and target", "Present", "Views generated from the knowledge base; target drafted by the agent"],
    ["Gap list", "Present", "6 gaps, each linked to an element"],
    ["ADR", "Present", "ADR-CAD-014: event instead of synchronous call"],
    ["ASD (feasibility study)", "Not needed", "No new technology: the events platform is already used by two domains"],
  ],
  evidence: [
    ["Architecture", <ViewEvidence id="cad-1385-rating-event" title="Rating: a synchronous call replaced by an event" deliverable="ADD, baseline and target" source={`${A} from 5 accepted knowledge elements and the approved need of CAD-1385`}
      note="Today Credit File calls the Rating Service each time a proposal opens. In the target the Rating Service publishes each new rating; Credit File keeps the last one." />],
    ["Behaviour", <SequenceEvidence title="Opening a credit proposal" deliverable="ADD, baseline and target" ids={[{ value: "cad-1385-target", label: "Target" }, { value: "cad-1385-baseline", label: "Today" }]} source={`${A} from INT-CAD-03 and procedure PR-CAD-18, section 4`}
      note="Today the analyst waits up to 40 seconds while a rating is recalculated. In the target the proposal opens at once with the last rating and its date." />],
    ["Gap list", <TableEvidence kind="Gap list" title="What changes, baseline to target" deliverable="Gap list" source={`${A}; each gap cites its element`} head={["Gap", "Element", "Change", "Why"]} rows={[
      ["GAP-1", "INT-CAD-03 Rating API (synchronous call)", <ChangeMark change="removed" />, "Blocks the analyst while a rating is recalculated"],
      ["GAP-2", "INT-CAD-21 Rating events topic", <ChangeMark change="added" />, "Carries each new rating to its consumers"],
      ["GAP-3", "EVT-CAD-01 rating-updated", <ChangeMark change="added" />, "The event itself, with a sequence number"],
      ["GAP-4", "DOB-CAD-22 Rating snapshot", <ChangeMark change="added" />, "Credit File keeps the last rating and its date"],
      ["GAP-5", "CMP-CAD-12 Rating Service", <ChangeMark change="changed" />, "Publishes instead of answering calls"],
      ["GAP-6", "CMP-CAD-07 Credit File", <ChangeMark change="changed" />, "Reads its snapshot; shows the date of the rating"],
    ]} note="One other consumer of INT-CAD-03 exists: Credit Reporting (domain Reporting & Data). It keeps the synchronous call until its own change; INT-CAD-03 is removed for Credit File only." />],
    ["Decision record", <TextEvidence kind="ADR" title="ADR-CAD-014 · Rating by event" deliverable="ADR" source={`${A}; to be signed by the domain architect`}>
      <h4>Context</h4><p>The credit proposal waits for the rating. During a recalculation the call takes up to 40 seconds, about 60 times a day.</p>
      <h4>Decision</h4><p>The Rating Service publishes a rating-updated event on the events topic. Credit File stores the last rating with its date and shows both.</p>
      <h4>Options not kept</h4><ul><li>A cache in front of the synchronous call: hides the wait but can show a rating with no date.</li><li>A longer timeout: the analyst still waits.</li></ul>
      <h4>Consequences</h4><ul><li>The proposal can show a rating that is a few seconds old; its date is always shown.</li><li>Events carry a sequence number and are applied in order.</li><li>Credit Reporting keeps the synchronous call for now.</li></ul>
    </TextEvidence>],
    ["Impact checklist", <TableEvidence title="Impact checklist" deliverable="Gap list" source={A} head={["Category", "Touched", "Detail"]} rows={[
      ["Interfaces between applications", "Yes", "INT-CAD-03 removed for one consumer, INT-CAD-21 added"],
      ["Data ownership", "No", "The Rating Service stays the owner of the rating; Credit File holds a copy"],
      ["Technology", "No", "Events platform already in use"],
      ["Security and access", "No", "Same classification, same readers"],
      ["Other domains", "No", "Credit Reporting is not changed by this item"],
    ]} note="One category touched: no vote of the Architects Community is needed." />],
    ["Screen", <MockEvidence title="Credit proposal with the date of the rating" render={(p) => <div className="type-body-medium text-on-surface">Internal rating: 5+ (stable){p && <> · as of 18 December 2026, 14:02 <ChangeMark change="added" /></>}</div>} source={A} />],
  ],
}

const framing: Pack = {
  gate: "Framing · G1 · Is the scope agreed?",
  glance: [
    ["Outcomes", "3 outcomes with their measures; pricing and retail clients are out of scope"],
    ["Applications", <>1 <ChangeMark change="added" /> (Early-warning feed), 2 <ChangeMark change="changed" /> (Decision Workflow, Portfolio View), 1 unchanged</>],
    ["Domains", "3 of the 9: Credit Analysis & Decision, Client Credit Risk Monitoring, Portfolio"],
    ["Size", "6 epics, 67 to 104 tickets, 2 MVPs (30 April, 30 June)"],
    ["Open", "2 questions in the brief, 1 on EP-04"],
  ],
  deliverables: [
    ["Framing brief", "Present", "One page, each line with its source"],
    ["Framing note", "Present", "Impacts by domain, 6 epics, 2 MVPs"],
    ["Statement of Architecture Work", "Present", "Drafted from the brief and the note"],
  ],
  evidence: [
    ["Brief", <TextEvidence kind="Framing brief" title="Early warning on credit deterioration" deliverable="Framing brief" source={`${A} from the slide deck “Early warning 2027” (slides 3 to 9), the workshop notes of 2 December and the regulatory text, articles 4 and 7`}>
      <h4>Outcomes and measures</h4><ol><li>Deteriorating clients flagged 30 days earlier: median days between the first signal and the flag.</li><li>One watch-list shared by analysis and monitoring: number of clients on two lists at once, target zero.</li><li>Evidence for the regulator on each flag: share of flags with a complete trace.</li></ol>
      <h4>Out of scope</h4><p>Pricing. Retail clients.</p>
      <h4>Open questions</h4><ul><li>Which signals are mandatory for the regulator? (article 7 lists four, the deck lists six)</li><li>Who owns the watch-list after the program?</li></ul>
    </TextEvidence>],
    ["Impacts", <ViewEvidence id="program-early-warning" title="Outcomes, epics and applications" deliverable="Framing note" source={`${A} from the knowledge base of Credit Analysis & Decision; the two other domains were assessed by hand by their lead BA`} note="Each epic realizes one outcome and touches the applications it is linked to. EP-02 comes first: EP-03 and EP-04 depend on it." />],
    ["Epics", <TableEvidence kind="Framing note" title="Draft epics and MVPs" deliverable="Framing note" source={A} head={["Epic", "Domain", "Size", "MVP", "Depends on", "Class"]} rows={[
      ["EP-01 Watch-list flag on decisions", "Credit Analysis & Decision", "8 to 13", "MVP 1", "—", "Feature within target"],
      ["EP-02 Early-warning signals feed", "Client Credit Risk Monitoring", "20 to 30", "MVP 1", "—", "Incremental"],
      ["EP-03 Shared watch-list", "Client Credit Risk Monitoring", "13 to 20", "MVP 1", "EP-02", "Incremental"],
      ["EP-04 Signals on the portfolio view", "Portfolio", "8 to 13", "MVP 2", "EP-02", "Feature within target"],
      ["EP-05 Regulatory evidence file", "Credit Analysis & Decision", "5 to 8", "MVP 2", "EP-01, EP-03", "Feature within target"],
      ["EP-06 Deterioration score in the credit file", "Credit Analysis & Decision", "13 to 20", "MVP 2", "EP-02", "Feature within target"],
    ]} note="Open on EP-04: the lead BA of Portfolio asks whether signals are shown per client or per exposure." />],
    ["Screen", <MockEvidence title="Decision summary with the watch-list flag (EP-01)" render={DecisionSummaryWatch} source={`${A} from the brief; to try with a business user before the design is approved`} />],
  ],
}

const wagon: Pack = {
  gate: "Wagon W-CAD-07 · quality gate, then G4 · Does the code match the design?",
  glance: [
    ["Content", "5 items: 1 feature, 4 stories"],
    ["Checks", "3 of 4 pass; performance tests are not checked yet"],
    ["Compliance", "4 items conform; 1 deviation on CAD-1350"],
    ["UAT", "Signed off by 2 business testers on 17 December"],
  ],
  deliverables: [
    ["Wagon report", "Present", "Checks in integration, run by the wagon agent"],
    ["UAT sign-off", "Present", "One business tester per item, chosen for the function that changes"],
    ["G4 report per item", "Present", "5 comparisons of code and design"],
    ["Performance tests", "Not checked", "Planned by 31 March (SF33)"],
  ],
  evidence: [
    ["Checks", <TableEvidence kind="Wagon report" title="Checks in integration" deliverable="Wagon report" source="Run by the wagon agent on 16 December, 22:40" head={["Check", "Result", "Detail"]} rows={[
      ["Non-regression tests", ok, "212 Playwright tests, 0 failed"], ["Code quality", ok, "SonarQube: no new issue above minor"], ["Vulnerability scan", ok, "No critical or high finding; 1 medium, accepted"], ["Performance tests", <StatusChip state="unknown">Not checked</StatusChip>, "The check does not exist yet"],
    ]} />],
    ["Items", <TableEvidence kind="G4 report" title="Compliance by item" deliverable="G4 report per item" source={A} head={["Item", "Design points", "Result", "UAT"]} rows={[
      ["CAD-1350 Watch-list flag on the decision summary", "6 of 7", <StatusChip state="warning">1 deviation</StatusChip>, "Signed off"],
      ["CAD-1344 Shorter label for the coverage ratio", "2 of 2", conform, "Signed off"],
      ["CAD-1341 Sort conditions by due date", "3 of 3", conform, "Signed off"],
      ["CAD-1338 Tooltip on the rating outlook", "2 of 2", conform, "Signed off"],
      ["CAD-1336 Keep filters when coming back to the list", "4 of 4", conform, "Signed off"],
    ]} />],
    ["Deviation", <ViewEvidence id="cad-1350-watch-list" states={D.designed} title="CAD-1350 · The flag is read through another interface than designed" deliverable="G4 report per item" source={`${A} by comparing merged pull request #2274 with the approved design`} note="The design reads the flag through the Watch-list interface (INT-MON-02). The code calls the internal API of the Monitoring Service (INT-MON-09), which is not offered to other domains." />],
    ["Screen", <MockEvidence title="CAD-1350 · Decision summary" render={DecisionSummaryWatch} source="As accepted in UAT" />],
  ],
}

const autonomy: Pack = {
  gate: "Autonomy · Raise from A1 to A2?",
  glance: [["What changes", "At A2 the need and the design are no longer approved one by one: only the pull request is reviewed before the wagon"], ["What stays", "A person still merges, and decides UAT, G4 and the release"], ["Result", "Four weeks above the 90% threshold, no rollback"]],
  deliverables: [["Agreement over four weeks", "Present", "Computed from the audit log"], ["Rollbacks", "Present", "None in the period"], ["Sample of disagreements", "Present", "Every case where a person changed the agent's output"]],
  evidence: [
    ["Agreement", <TableEvidence title="Agent output accepted without rework" source="Computed from the audit log" head={["Week", "Steps prepared", "Accepted as is", "Agreement"]} rows={[["23 November", "41", "38", "93%"], ["30 November", "37", "36", "97%"], ["7 December", "44", "41", "93%"], ["14 December", "39", "37", "95%"]]} note="Threshold: 90% each week." />],
    ["Disagreements", <TableEvidence title="Where people changed the agent's output" source="From the audit log" head={["Item", "Step", "What the person changed"]} rows={[["CAD-1322", "Design", "Added a test for negative amounts"], ["CAD-1317", "Need", "Removed one acceptance criterion as out of scope"], ["CAD-1309", "Design", "Chose the existing date component instead of a new one"]]} note="9 cases in four weeks; none led to a rollback or a production defect." />],
  ],
}

export const PACKS: Record<string, Pack> = {
  "CAD-1385": { ...rating, gate: "SP03 · Approve gaps and design · structural, so it also needs G2" },
  "T-ARB-G2": rating,
  "T-P-BRIEF": { ...framing, gate: "SP36 · Confirm the brief" }, "T-P-IMP": { ...framing, gate: "SP37 · Assess impacts on your domain" }, "T-P-EPICS": { ...framing, gate: "SP39 · Agree the epics" }, "T-P-G1": framing,
  "T-W-G4": wagon, "T-W-REL": { ...wagon, gate: "Wagon W-CAD-06b · Release" },
  "T-A-PROP": autonomy, "T-A-APP": autonomy,

  "CAD-1420": {
    gate: "SP01 · Confirm triage",
    glance: [["Proposal", "Story · medium priority · Credit Analysis & Decision · lean path"], ["Duplicate", "CAD-1377 looks close but was about peer data in the export, not on the proposal"]],
    deliverables: [["Intake item", "Present", "One item for one Jira ticket"]],
    evidence: [
      ["Ticket", <TextEvidence kind="Jira ticket" title="CAD-1420 · as written" source="Jira, created today 08:36 by a credit analyst"><p>“When I prepare a proposal I compare the client with two or three peers. I do it in Excel and paste a picture. I would like to attach the comparison to the proposal so the committee sees the same numbers as me.”</p></TextEvidence>],
      ["Duplicate", <TableEvidence title="CAD-1420 next to its likely duplicate" source={`${A}: similarity 0.71`} head={["", "CAD-1420 (new)", "CAD-1377 (closed in October)"]} rows={[["Asks for", "Attach a peer comparison to the proposal", "Add peer data to the PDF export"], ["Screen", "Credit proposal", "Decision PDF"], ["Data", "Chosen by the analyst", "Fixed sector medians"], ["Outcome", "—", "Delivered in wagon W-CAD-03"]]} note="The agent proposes: not a duplicate, but link the two." />],
    ],
  },
  "CAD-1398": {
    gate: "SP02 · Approve need and priority",
    glance: [["Screens", <>2 fields <ChangeMark change="added" /> on the credit proposal</>], ["Architecture", <>1 use of a group interface <ChangeMark change="added" />, 1 data object <ChangeMark change="added" />; the target is unchanged</>], ["Class and gates", "Feature within target: G3, G4. Standard path"], ["Priority", "Asked for the January committee cycle"]],
    deliverables: [["Refined need", "Present", "One paragraph, 4 criteria, 2 examples"], ["Change class", "Present", "Proposed with its reason"]],
    evidence: [
      ["Need", <TextEvidence kind="Refined need" title="ESG score on the credit proposal" source={`${A} from Jira CAD-1398, business rule BR-CAD-212 and the group data dictionary`}>
        <p>The analyst and the committee see the group ESG score of the client next to the internal rating, with its date, so that both are read together.</p>
        <h4>Acceptance criteria</h4><ol><li>The score and its date are shown on the proposal, under the internal rating.</li><li>The score is read from the group, never typed.</li><li>If the group has no score, the proposal says “No ESG score”.</li><li>If the group does not answer, the proposal still opens and says “ESG score unavailable”.</li></ol>
        <h4>Not asked</h4><p>The history of the score, and any effect of the score on the decision level.</p>
      </TextEvidence>],
      ["Screen", <MockEvidence title="Credit proposal" render={CreditProposalEsg} source={`${A}; a business user tried it and left 3 remarks`} />],
      ["Architecture", <ViewEvidence id="cad-1398-esg-score" title="What the feature touches" source={`${A} from 4 accepted knowledge elements`} note="Credit File starts using an interface the group already offers. Nothing is added to the target architecture, which is why the class is “feature within target”." />],
      ["Detailed design", <SequenceEvidence title="Reading the ESG score" deliverable="Detailed design (draft, for G3)" ids={[{ value: "cad-1398-esg", label: "Sequence" }]} source={A} />],
      ["Examples", <TableEvidence title="Examples" source={A} head={["Client", "Group answer", "Shown on the proposal"]} rows={[["Acme Industrial SA", "62, 14 November 2026", "62 / 100 · Medium · 14 November 2026"], ["Bolt Logistics", "No score", "No ESG score"], ["Any", "No answer within 2 s", "ESG score unavailable"]]} />],
    ],
  },
  "CAD-1412": {
    gate: "SP03 · Approve gaps and design",
    glance: [["Screens", <>1 field <ChangeMark change="added" /> on the covenants of the credit file</>], ["Architecture", <>1 component <ChangeMark change="changed" />; no interface, no data change</>], ["Tests", "3 tests proposed"], ["Path", "No no-go zone touched (pricing, limits, access rights, interfaces, regulatory reporting)"]],
    deliverables: [["Design note", "Present", "One component, no gap in the target"], ["Tests", "Present", "3 cases from the acceptance criteria"], ["API contract", "Not needed", "The Waiver API already returns the end date"]],
    evidence: [
      ["Screen", <MockEvidence title="Covenants of the credit file" render={CreditFileWaiver} source={`${A} from the approved need`} note="The end date is shown only while a waiver is active." />],
      ["Architecture", <ViewEvidence id="cad-1412-waiver-date" title="What the story touches" deliverable="Design note" source={`${A} from CMP-CAD-07, INT-CAD-11 and DOB-CAD-14 (all accepted)`} note="Only the Credit File component changes. The Waiver API and the Waiver data object already carry the end date, so today and target are the same picture." />],
      ["Design note", <TextEvidence kind="Design note" title="Show the waiver end date" deliverable="Design note" source={A}><p>The covenants panel reads <code>waiver.endDate</code>, already returned by the Waiver API, and shows it under the status when the covenant is waived.</p><ul><li>Component: credit-file-ui, covenants panel.</li><li>Interface: INT-CAD-11, unchanged.</li><li>Data: DOB-CAD-14 Waiver, field endDate, already exposed.</li><li>Format: the bank's long date format.</li></ul></TextEvidence>],
      ["Tests", <TableEvidence title="Tests proposed" deliverable="Tests" source={A} head={["Test", "Given", "Then"]} rows={[["T1", "A covenant with an active waiver", "The end date is shown under the status"], ["T2", "A covenant with no waiver", "No end date line"], ["T3", "A waiver that ended yesterday", "Status is no longer “Waived”; no end date line"]]} />],
    ],
  },
  "CAD-1366": {
    gate: "SP04 · Build and test · three attempts failed",
    glance: [["What fails", "1 unit test of 9: rounding of negative exposures"], ["Why", "The group rule rounds half away from zero; the three attempts round half up"], ["Next", "A developer takes over the branch with the three attempts"]],
    deliverables: [["Code and tests", "Missing", "1 test fails"], ["Sandbox logs", "Present", "Three runs"]],
    evidence: [
      ["Attempts", <TableEvidence title="The three attempts" source="Sandbox runs 1 to 3" head={["Attempt", "Approach", "Tests", "Result"]} rows={[["1", "Round with the language default", "7 of 9", ko], ["2", "Round half up on the absolute value, sign restored after", "8 of 9", ko], ["3", "Decimal type with half-up mode", "8 of 9", ko]]} />],
      ["Failing test", <DiffEvidence kind="Test output" title="test_rounding_negative_exposure" file="exposure/tests/test_rounding.py" source="Sandbox run 3" lines={[[" ", "def test_rounding_negative_exposure():"], [" ", "    assert round_exposure(Decimal('-1250.005')) == Decimal('-1250.01')"], ["-", "E   AssertionError: assert Decimal('-1250.00') == Decimal('-1250.01')"]]} note="Business rule BR-CAD-077 says: round half away from zero. The agent did not find that mode in its three attempts." />],
      ["Rule", <TextEvidence kind="Business rule" title="BR-CAD-077 · Rounding of exposures" source="Knowledge base, accepted on 3 November by the lead BA"><p>Exposure amounts are rounded to the cent, half away from zero, to match the group report. Example: 1250.005 becomes 1250.01 and −1250.005 becomes −1250.01.</p></TextEvidence>],
    ],
  },
  "CAD-1371": {
    gate: "SP05 · Review pull request",
    glance: [["Code", "5 files, 148 lines; 2 files hold tests"], ["Review", "2 remarks by the review agent (another model), none blocking"], ["Design", "The 3 points of the approved design are covered"], ["Screens", <>1 section <ChangeMark change="added" /> in the decision PDF</>]],
    deliverables: [["Pull request", "Present", "#2291, one story"], ["Unit tests", "Present", "11 pass"], ["Independent review", "Present", "Report RV-2291"]],
    evidence: [
      ["Code", <DiffEvidence title="Pull request #2291 · main change" file="decision/export/pdf_builder.py" source="Written by the code agent in a sandbox" lines={[[" ", "def build_decision_pdf(decision):"], [" ", "    doc = Pdf(title=f\"Credit decision · {decision.client.name}\")"], [" ", "    doc.add_table(summary_rows(decision))"], ["+", "    if decision.conditions:"], ["+", "        doc.add_heading(\"Conditions\")"], ["+", "        doc.add_numbered_list(c.text for c in sorted(decision.conditions, key=lambda c: c.order))"], [" ", "    return doc.render()"]]} note="The 4 other files: 1 template, 1 translation file, 2 test files." />],
      ["Review", <TableEvidence kind="Review report" title="Remarks of the review agent" deliverable="Independent review" source="Review agent, self-hosted gpt-oss; the author agent never reviews its own code" head={["Remark", "Where", "Blocking"]} rows={[["A decision with more than 20 conditions spills on a second page without repeating the heading", "pdf_builder.py, line 41", "No"], ["The sort relies on “order” being set; add a default", "pdf_builder.py, line 42", "No"]]} />],
      ["Design", <TableEvidence title="Code against the approved design" source={A} head={["Design point", "In the code", "Result"]} rows={[["Conditions listed after the summary", "pdf_builder.py", conform], ["In the order of the decision", "sorted by order", conform], ["No section when there is no condition", "if decision.conditions", conform]]} />],
      ["Tests", <TableEvidence title="Unit tests" source="Pipeline run #88213" head={["Suite", "Tests", "Result"]} rows={[["test_pdf_builder", "7", ok], ["test_pdf_conditions (new)", "4", ok]]} />],
      ["Screen", <MockEvidence title="Decision PDF" render={DecisionPdf} source="Rendered from the branch with sample data" />],
    ],
  },
  "CAD-1350": {
    gate: "G4 · Does the code match the design?",
    glance: [["Compliance", "6 of 7 design points conform"], ["Deviation", "The flag is read through an internal API of another domain instead of the designed interface"], ["Risk", "Client Credit Risk Monitoring can change its internal API without notice"], ["Options", "Reopen and use the interface, or release with a dispensation (reason, owner, end date)"]],
    deliverables: [["G4 report", "Present", "Comparison of merged code and approved design"], ["Approved design", "Present", "Approved at G3 on 2 December"], ["UAT sign-off", "Present", "17 December"]],
    evidence: [
      ["Deviation", <ViewEvidence id="cad-1350-watch-list" states={D.designed} title="The flag is read through another interface than designed" deliverable="G4 report" source={`${A} by comparing merged pull request #2274 with the approved design`} note="Designed: Decision Workflow reads the flag through the Watch-list interface (INT-MON-02). Built: it calls the internal API of the Monitoring Service (INT-MON-09)." />],
      ["All points", <TableEvidence kind="G4 report" title="Code against the approved design" deliverable="G4 report" source={A} head={["Design point", "Result", "Evidence"]} rows={[
        ["Flag shown on the decision summary", conform, "summary_view.py"], ["Shown only to deciders", conform, "access rule unchanged"], ["Date since when the client is on the list", conform, "summary_view.py"],
        ["Read through INT-MON-02", <StatusChip state="error">Deviation</StatusChip>, "watchlist_client.py calls INT-MON-09"], ["No copy of the flag stored", conform, "no new table"], ["Timeout: summary still opens", conform, "test_watchlist_timeout"], ["Audit record on each read", conform, "audit hook"],
      ]} />],
      ["Code", <DiffEvidence title="Where the deviation is" file="decision/clients/watchlist_client.py" source="Merged pull request #2274" lines={[[" ", "class WatchlistClient:"], ["-", "    BASE = settings.MONITORING_WATCHLIST_API      # INT-MON-02, as designed"], ["+", "    BASE = settings.MONITORING_INTERNAL_API       # INT-MON-09"], [" ", "    def is_on_watchlist(self, client_id): ..."]]} note="The code agent switched during the build because INT-MON-02 was not reachable from the sandbox." />],
      ["Screen", <MockEvidence title="Decision summary" render={DecisionSummaryWatch} source="As accepted in UAT" />],
    ],
  },
  "CAD-1425": {
    gate: "Fast-track G4 · critical incident",
    glance: [["Impact", "41 clients with two ratings: the decision screen does not open"], ["Fix", "1 file, 6 lines; a test that failed now passes"], ["Compliance", "Conforms to the design: no interface, no data change"], ["After", "A reconciliation item is opened; the architect picks its class"]],
    deliverables: [["Failing test", "Present", "Written before the fix"], ["Fix and review", "Present", "Pull request #2295, reviewed and merged by a developer"], ["G4 report", "Present", "No deviation"]],
    evidence: [
      ["Incident", <TextEvidence kind="Incident" title="INC0102233 · Decision screen fails for clients with two ratings" source="ServiceNow, raised by support at 08:10; context added by the agent"><p>Since the rating update of last night, 41 clients have both an internal and a provisional rating. The decision screen expects one and stops with an error. 6 decisions planned today are blocked.</p></TextEvidence>],
      ["Test", <DiffEvidence kind="Test" title="The test written first" file="decision/tests/test_summary_ratings.py" source="Written by the code agent before the fix" lines={[["+", "def test_summary_opens_with_two_ratings():"], ["+", "    client = make_client(ratings=[internal('5+'), provisional('5')])"], ["+", "    assert summary(client).rating == '5+'      # the internal rating wins"]]} note="Failed before the fix, passes after. It stays in the non-regression suite." />],
      ["Fix", <DiffEvidence title="Pull request #2295" file="decision/summary/ratings.py" source="Written by the code agent, approved and merged by a developer" lines={[[" ", "def current_rating(client):"], ["-", "    (rating,) = client.ratings"], ["+", "    internal = [r for r in client.ratings if r.kind == 'internal']"], ["+", "    return (internal or client.ratings)[0]"]]} />],
      ["Compliance", <TableEvidence kind="G4 report" title="Fix against the design" source={A} head={["Point", "Result"]} rows={[["No interface changed", conform], ["No data changed", conform], ["Rule “the internal rating wins” exists in the knowledge base (BR-CAD-041)", conform]]} />],
    ],
  },
  "CAD-1339": {
    gate: "SP08 · Accept knowledge update",
    glance: [["Knowledge", <>1 business rule <ChangeMark change="changed" />, 1 interface <ChangeMark change="added" /></>], ["Shared", "The new interface is used by two domains: a transversal expert gives the final validation"], ["Source", "Merged pull request #2260"]],
    deliverables: [["Knowledge pull request", "Present", "KB-418, 2 elements"], ["Source of each element", "Present", "Code, with the approved design"]],
    evidence: [
      ["Elements", <DiffEvidence kind="Knowledge element" title="BR-CAD-131 · Sector limit before the decision" file="knowledge/credit-analysis/rules/BR-CAD-131.yaml" source="Drafted by the extraction agent from merged pull request #2260" lines={[[" ", "id: BR-CAD-131"], [" ", "type: business-rule"], ["-", "name: The sector limit is checked after the decision"], ["+", "name: A decision cannot be recorded above the sector limit"], [" ", "layer: business"], ["-", "scope: local"], ["+", "scope: shared"], ["+", "source: code decision/limits/sector_check.py@a41f9c2"], [" ", "owners: [lead-ba-cad, delegate-cad]"], ["-", "status: accepted"], ["+", "status: draft"]]} />],
      ["Architecture", <ViewEvidence id="cad-1339-sector-limit" title="The new shared interface" source="Drafted by the extraction agent" note="Portfolio View now offers the sector limit check; Decision Workflow uses it before recording a decision." />],
    ],
  },
  "T-K-CONF": {
    gate: "Knowledge · Code and procedure disagree",
    glance: [["Conflict", "Escalation threshold: €5m in the code, €3m in the procedure"], ["Rule of the factory", "The agent reports the conflict and never picks one"], ["Effect", "Your answer becomes the accepted rule BR-CAD-018, with its source"]],
    deliverables: [["Both sources", "Present", "Quoted with their date"]],
    evidence: [
      ["Code", <DiffEvidence kind="Source: code" title="What the system does today" file="decision/escalation/thresholds.py" source="Code is trusted for what the system does today; it does not say why. Last changed 11 March 2025" lines={[[" ", "# committee escalation"], [" ", "ESCALATION_THRESHOLD_EUR = 5_000_000"]]} />],
      ["Procedure", <TextEvidence kind="Source: procedure" title="PR-CAD-18 · Credit decision levels, section 2.3" source="Procedures are trusted for what the system should do; they may be outdated. Version of June 2024"><p>“Any credit decision above <b>EUR 3 million</b> is escalated to the credit committee.”</p></TextEvidence>],
      ["History", <TextEvidence kind="Source: Jira history" title="CAD-0911 · Raise the escalation threshold" source="Jira history gives reasons for past decisions; it is never a rule on its own"><p>Closed in March 2025: “Threshold raised to 5m following the credit policy update of February 2025.” The procedure was not updated after it.</p></TextEvidence>],
    ],
  },
  "T-K-EXP": {
    gate: "Knowledge · Final validation of shared elements",
    glance: [["Elements", "3 data definitions used by two domains"], ["Accepted by", "The lead BAs of Credit Analysis & Decision and of Portfolio"]],
    deliverables: [["Acceptance by each domain", "Present", "2 of 2"], ["Group data dictionary", "Present", "Definitions compared"]],
    evidence: [["Elements", <TableEvidence title="Shared elements" source="Knowledge base; group data dictionary" head={["Element", "Credit Analysis & Decision", "Portfolio", "Group dictionary", "Same?"]} rows={[["Client identifier", "Group client ID, 10 digits", "Group client ID, 10 digits", "Group client ID", "Yes"], ["Sector code", "NACE rev. 2, 4 digits", "NACE rev. 2, 2 digits", "NACE rev. 2", <StatusChip state="warning">Different depth</StatusChip>], ["Country of risk", "ISO 3166 alpha-2", "ISO 3166 alpha-2", "ISO 3166 alpha-2", "Yes"]]} note="The sector code is the same standard at two depths: Portfolio aggregates on the first two digits." />]],
  },
}
