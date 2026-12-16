import * as React from "react"
import { createRoot } from "react-dom/client"
import { CopyIcon, FilterIcon, MoreVerticalIcon, PencilIcon, PlusIcon, RefreshCwIcon, SunMoonIcon, Trash2Icon } from "lucide-react"
import "./app.css"
import {
  AIT_TOKENS_VERSION,
  AiChip,
  Alert,
  AlertDescription,
  AlertTitle,
  AppHeader,
  AppShell,
  Badge,
  Banner,
  BrandLoader,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChatbotMark,
  Checkbox,
  ChipSet,
  ConfirmDialog,
  ConstructorProgress,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DisabledReason,
  Discussion,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  EmptyState,
  FeatureMark,
  FilterChip,
  GuideLine,
  IconButton,
  InputChip,
  Label,
  LogLevel,
  Logo,
  NavigationRail,
  PenOrbit,
  RadioGroup,
  RadioGroupItem,
  ReviewGate,
  RunButton,
  RunStatusChip,
  RunStrip,
  RunTextButton,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  StageCard,
  StateMark,
  StatusChip,
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  Subheader,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextField,
  ThemeProvider,
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
  Toaster,
  TooltipProvider,
  WorkingDots,
  aitColors,
  snackbar,
  useTheme,
  type AitColorRole,
  type DiscussionThread,
  type RunState,
} from "../src"

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 grid grid-cols-[minmax(0,1fr)] gap-4 border-t border-outline-variant py-8">
      <div>
        <h2 className="type-headline-small text-on-surface">{title}</h2>
        {intro && <p className="mt-1 max-w-3xl type-body-medium text-on-surface-variant">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

function Row({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      {label && <p className="type-label-medium text-on-surface-variant">{label}</p>}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

const SWATCHES: [AitColorRole, AitColorRole | null][] = [
  ["primary", "on-primary"],
  ["primary-container", "on-primary-container"],
  ["secondary-container", "on-secondary-container"],
  ["tertiary-container", "on-tertiary-container"],
  ["tertiary", "on-tertiary"],
  ["ai", "on-ai"],
  ["ai-container", "on-ai-container"],
  ["success-container", "on-success-container"],
  ["warning-container", "on-warning-container"],
  ["error-container", "on-error-container"],
  ["surface", "on-surface"],
  ["surface-container-lowest", "on-surface"],
  ["surface-container-low", "on-surface"],
  ["surface-container", "on-surface"],
  ["surface-container-high", "on-surface"],
  ["surface-container-highest", "on-surface"],
  ["nav-container", "on-surface"],
  ["inverse-surface", "inverse-on-surface"],
  ["outline", null],
  ["outline-variant", null],
]

function Swatches() {
  const { resolvedTheme } = useTheme()
  return (
    <div className="grid grid-cols-2 gap-2 medium:grid-cols-4 large:grid-cols-5">
      {SWATCHES.map(([bg, fg]) => (
        <div
          key={bg}
          className="flex h-20 flex-col justify-between rounded-md border border-outline-variant p-2"
          style={{ background: `var(--md-sys-color-${bg})`, color: fg ? `var(--md-sys-color-${fg})` : "var(--md-sys-color-on-surface)" }}
        >
          <span className="type-label-medium">{bg}</span>
          <span className="ait-data text-[11px] opacity-90">{aitColors[resolvedTheme][bg]}</span>
        </div>
      ))}
    </div>
  )
}

// Literal class names so Tailwind generates them.
const TYPE: [string, string][] = [
  ["display-small", "type-display-small"],
  ["headline-medium", "type-headline-medium"],
  ["title-large", "type-title-large"],
  ["title-medium", "type-title-medium"],
  ["label-large", "type-label-large"],
  ["body-large", "type-body-large"],
  ["body-medium", "type-body-medium"],
  ["body-small", "type-body-small"],
  ["code", "type-code"],
]

const RUNS: { id: string; pipeline: string; state: "success" | "warning" | "error" | "info"; word: string; branch: string; time: string }[] = [
  { id: "run-4812", pipeline: "payments-api · deploy", state: "success", word: "Passed", branch: "main", time: "2 min ago" },
  { id: "run-4811", pipeline: "ledger · integration tests", state: "error", word: "Failed", branch: "feat/fx-rates", time: "14 min ago" },
  { id: "run-4810", pipeline: "gateway · canary", state: "warning", word: "Degraded", branch: "main", time: "32 min ago" },
  { id: "run-4809", pipeline: "docs-site · build", state: "info", word: "Queued", branch: "docs/ds-react", time: "1 h ago" },
]

function RunsPage() {
  const [env, setEnv] = React.useState(["prod"])
  const toggle = (e: string) => setEnv((s) => (s.includes(e) ? s.filter((x) => x !== e) : [...s, e]))
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <ChipSet label="Environment">
          {["prod", "staging", "dev"].map((e) => (
            <FilterChip key={e} selected={env.includes(e)} onSelectedChange={() => toggle(e)}>
              {e}
            </FilterChip>
          ))}
        </ChipSet>
        <div className="ml-auto flex gap-2">
          <Button variant="secondary">
            <FilterIcon />
            Filters
          </Button>
          <RunButton>New run</RunButton>
        </div>
      </div>
      <Card className="gap-0 p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Pipeline</TableHead>
              <TableHead className="max-medium:hidden">Run</TableHead>
              <TableHead className="max-expanded:hidden">Branch</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RUNS.map((r) => (
              <TableRow key={r.id}>
                <TableCell>
                  <StatusChip state={r.state}>{r.word}</StatusChip>
                </TableCell>
                <TableCell className="type-body-medium">{r.pipeline}</TableCell>
                <TableCell className="ait-data max-medium:hidden">{r.id}</TableCell>
                <TableCell className="ait-data max-expanded:hidden">{r.branch}</TableCell>
                <TableCell className="text-right">
                  <RunTextButton size="sm">Re-run</RunTextButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}

const THREADS: DiscussionThread[] = [
  {
    id: "t1", author: "Camille Roux", initials: "CR", tone: "primary", date: "2 days ago", role: "author",
    body: "Does the new Run button colour apply to the pipeline row actions too?",
    replies: [
      { id: "t1r1", author: "Platform team", initials: "PT", tone: "ai", role: "platform", date: "2 days ago", body: "Row actions keep the text button in primary, with the play icon in a small lime disc." },
      { id: "t1r2", author: "Hugo Martin", initials: "HM", tone: "warning", role: "champion", date: "1 day ago", body: "Rolled out on the Sweep runs page, looks right in both themes." },
      { id: "t1r3", author: "Camille Roux", initials: "CR", tone: "primary", role: "author", date: "1 h ago", body: "Thanks, clear." },
    ],
  },
  { id: "t2", author: "Inès Petit", initials: "IP", tone: "success", date: "3 days ago", body: "Will the React library ship the brand loader?", replies: [] },
  { id: "t3", author: "Leo Bernard", initials: "LB", tone: "secondary", date: "4 days ago", body: "Is there a dense text field for tables?", replies: [{ id: "t3r1", author: "Platform team", initials: "PT", tone: "ai", role: "platform", date: "4 days ago", body: "Not yet: tables use the 40 px select size." }] },
  { id: "t4", author: "Nora Lambert", initials: "NL", tone: "warning", date: "5 days ago", body: "The Catalog mark is in the rail now: a grid with a magnifier.", replies: [] },
]

function Gallery() {
  const { resolvedTheme, setTheme } = useTheme()
  const [nav, setNav] = React.useState("sweep")
  const [confirm, setConfirm] = React.useState(false)
  const [switchOn, setSwitchOn] = React.useState(true)
  const [stage, setStage] = React.useState(2)
  const [progress, setProgress] = React.useState(64)

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <div className="sticky top-0 z-40 flex items-center gap-3 border-b border-outline-variant bg-surface/95 px-4 py-3 backdrop-blur medium:px-8">
        <Logo variant="horizontal" size={28} />
        <span className="type-title-medium text-on-surface-variant max-medium:hidden">React · tokens {AIT_TOKENS_VERSION}</span>
        <Badge variant="primary-light" className="max-medium:hidden">ReUI · Radix · Nova</Badge>
        <Button variant="outline" size="sm" className="ml-auto" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <SunMoonIcon />
          {resolvedTheme === "dark" ? "Light" : "Dark"}
        </Button>
      </div>

      <div className="mx-auto max-w-[1280px] px-4 pb-24 medium:px-8">
        <header className="py-8">
          <h1 className="type-headline-large text-on-surface">AIToolbox for React</h1>
          <p className="mt-2 max-w-3xl type-body-large text-on-surface-variant">
            The AIToolbox design system on ReUI and shadcn/ui primitives (Radix): the Sweep palette, the type pairing, the 16 px shape
            ceiling, the state layers and the AIToolbox components. Switch the theme to see night.
          </p>
        </header>

        <Section id="shell" title="App shell" intro="Header and rail on nav-container read as one frame; the page area follows its own width.">
          <div className="h-[560px] overflow-hidden rounded-md border border-outline-variant">
            <AppShell
              header={<AppHeader feature="Sweep · Runs" summary="4 pipelines · last deploy 2 min ago" user={{ name: "Aurélien Heux", role: "Platform admin", initials: "AH" }} unread={3} />}
              rail={<NavigationRail active={nav} onSelect={setNav} admin />}
            >
              <RunsPage />
            </AppShell>
          </div>
        </Section>

        <Section id="colour" title="Colour roles" intro="The Sweep purple decides, the pale purple groups, the lime Run executes, teal is AI, green / amber / red are health.">
          <Swatches />
        </Section>

        <Section id="type" title="Type" intro="Toolbox Type for display, titles and labels; Open Sans for body; identifiers in Open Sans 600, never monospace.">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
            {TYPE.map(([t, cls]) => (
              <div key={t} className="flex items-baseline gap-4">
                <span className="w-36 shrink-0 ait-data text-[11px] text-on-surface-variant">{cls}</span>
                <span className={`${cls} min-w-0 truncate`}>{t === "code" ? "deploy/payments-api@4f2c9e1" : "Deploy to staging"}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="buttons" title="Buttons" intro="40 px, radius 16, label-large. One filled primary decision per screen; Run is the lime tertiary container with the Sweep purple label, at most one per screen and never in a dialog.">
          <Row label="Emphasis">
            <Button>Create workspace</Button>
            <Button variant="secondary">Save draft</Button>
            <Button variant="elevated">Duplicate</Button>
            <Button variant="outline">Export</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="destructive">
              <Trash2Icon />
              Delete
            </Button>
            <Button disabled>Disabled</Button>
          </Row>
          <Row label="Run">
            <RunButton>Run pipeline</RunButton>
            <RunTextButton>Re-run</RunTextButton>
            <DisabledReason reason="You need the Deploy right on payments-api. Ask a platform admin.">
              <Button variant="run">Deploy</Button>
            </DisabledReason>
          </Row>
          <Row label="Icon buttons (named, with a plain tooltip)">
            <IconButton label="Edit">
              <PencilIcon />
            </IconButton>
            <IconButton label="Copy link" appearance="tonal">
              <CopyIcon />
            </IconButton>
            <IconButton label="Add" appearance="filled">
              <PlusIcon />
            </IconButton>
            <IconButton label="Refresh" appearance="outlined">
              <RefreshCwIcon />
            </IconButton>
          </Row>
        </Section>

        <Section id="chips" title="Chips and status" intro="Filter chips are toggle buttons; health status is a StatusChip with its tile glyph and a word; AI chips always carry the sparkle.">
          <Row label="Filter · input · AI">
            <ChipSet label="Filters">
              <FilterChip selected>Failed</FilterChip>
              <FilterChip>Passed</FilterChip>
              <FilterChip>Running</FilterChip>
            </ChipSet>
            <InputChip>env:prod</InputChip>
            <AiChip>Suggested fix</AiChip>
          </Row>
          <Row label="Status">
            <StatusChip state="success">Passed</StatusChip>
            <StatusChip state="info">Queued</StatusChip>
            <StatusChip state="warning">Degraded</StatusChip>
            <StatusChip state="error">Failed</StatusChip>
            <StatusChip state="unknown">Unknown</StatusChip>
          </Row>
          <Row label="Log levels">
            <span className="type-body-medium"><LogLevel level="INFO" /> deploy started</span>
            <span className="type-body-medium"><LogLevel level="WARN" /> retrying in 5 s</span>
            <span className="type-body-medium"><LogLevel level="ERR" /> exit code 1</span>
          </Row>
          <Row label="ReUI Badge">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success-light">Success light</Badge>
            <Badge variant="warning-light">Warning light</Badge>
            <Badge variant="destructive-light">Error light</Badge>
            <Badge variant="info-light">Info light</Badge>
            <Badge variant="outline">Outline</Badge>
          </Row>
        </Section>

        <Section id="state-marks" title="State marks" intro="The logo's construction with the state in the badge: alone (24–40), in a circle (56–96), as a tile (18–20); pending is the pen orbit around the plain mark.">
          <Row>
            {(["success", "info", "warning", "error"] as const).map((s) => (
              <span key={s} className="flex items-center gap-3">
                <StateMark state={s} variant="badge" size={32} label={s} />
                <StateMark state={s} variant="circle" size={64} />
                <StateMark state={s} variant="tile" size={20} />
                <StateMark state={s} variant="tinted" size={18} />
              </span>
            ))}
            <StateMark state="pending" size={64} label="Loading" />
          </Row>
        </Section>

        <Section id="fields" title="Fields and selection" intro="Outlined 56 px fields, label on the border, focused 2 px primary, error 2 px error with the message announced.">
          <div className="grid max-w-[600px] gap-6">
            <TextField label="Workspace name" placeholder="payments-platform" helper="Lowercase letters, digits and dashes." />
            <TextField label="Repository URL" data defaultValue="git@github.com:acme/payments-api.git" error="This repository is not reachable from the runner." />
            <div className="grid gap-2">
              <Label htmlFor="env">Environment</Label>
              <Select defaultValue="staging">
                <SelectTrigger id="env">
                  <SelectValue placeholder="Choose an environment" />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="dev">dev</SelectItem>
                  <SelectItem value="staging">staging</SelectItem>
                  <SelectItem value="prod">prod</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <TextField label="Change notes" multiline placeholder="What changes for the people who use it" />
          </div>
          <Row label="Checkbox · radio · switch">
            <Label className="gap-3"><Checkbox defaultChecked /> Notify me</Label>
            <Label className="gap-3"><Checkbox /> Include drafts</Label>
            <RadioGroup defaultValue="m" className="flex gap-6">
              <Label className="gap-3"><RadioGroupItem value="m" /> Main</Label>
              <Label className="gap-3"><RadioGroupItem value="r" /> Release</Label>
            </RadioGroup>
            <Label className="gap-3"><Switch checked={switchOn} onCheckedChange={setSwitchOn} /> Auto-deploy</Label>
            <Label className="gap-3"><Switch /> Dry run</Label>
          </Row>
        </Section>

        <Section id="navigation" title="Tabs, menus and dialogs">
          <Tabs defaultValue="runs">
            <TabsList>
              <TabsTrigger value="runs">Runs</TabsTrigger>
              <TabsTrigger value="schedules">Schedules</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="runs" className="pt-4 type-body-medium text-on-surface-variant">Primary tabs: fixed, equal width, 3 px rounded indicator.</TabsContent>
            <TabsContent value="schedules" className="pt-4 type-body-medium text-on-surface-variant">Schedules show the timezone next to every time.</TabsContent>
            <TabsContent value="settings" className="pt-4 type-body-medium text-on-surface-variant">Settings apply immediately.</TabsContent>
          </Tabs>
          <Tabs defaultValue="logs">
            <TabsList variant="line">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="changes">Changes · 12</TabsTrigger>
              <TabsTrigger value="logs">Log</TabsTrigger>
            </TabsList>
          </Tabs>
          <Row>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <MoreVerticalIcon />
                  Run actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>run-4811</DropdownMenuLabel>
                <DropdownMenuItem>
                  <RefreshCwIcon /> Re-run <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CopyIcon /> Copy link
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <Trash2Icon /> Delete run
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary">Rename workspace</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Rename workspace</DialogTitle>
                  <DialogDescription>People with a link keep access after the rename.</DialogDescription>
                </DialogHeader>
                <TextField label="Name" defaultValue="payments-platform" labelBackground="var(--md-sys-color-surface-container-high)" />
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <Button>Rename</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button variant="destructive" onClick={() => setConfirm(true)}>
              Delete environment
            </Button>
            <ConfirmDialog
              open={confirm}
              onOpenChange={setConfirm}
              state="warning"
              title="Delete staging-eu?"
              confirmLabel="Delete"
              destructive
              onConfirm={() => snackbar("staging-eu deleted", { state: "success", action: { label: "Undo", onClick: () => {} } })}
            >
              Its 3 running jobs stop and its secrets are removed.
            </ConfirmDialog>
          </Row>
          <Subheader
            backLabel="Back to the Catalog"
            onBack={() => {}}
            lead={<FeatureMark feature="architecture" size={32} />}
            title="Knowledge base MCP"
            status={<StatusChip state="success">Published</StatusChip>}
            context="MCP server by Platform team · v2.3"
            actions={
              <>
                <Button variant="outline">Edit</Button>
                <Button>Use in Sweep</Button>
              </>
            }
          />
        </Section>

        <Section id="feedback" title="Feedback">
          <div className="grid gap-3">
            <Banner state="info" title="Maintenance on Sunday" action={<Button variant="ghost" size="sm" className="text-current">Details</Button>}>
              The runners restart between 02:00 and 02:30 CET.
            </Banner>
            <Banner state="warning" title="Quota at 85 %" onDismiss={() => {}}>Ask for more minutes before Friday's release.</Banner>
            <Banner state="error" title="Deploy failed">payments-api did not pass its health check.</Banner>
            <Banner state="success" title="Secrets rotated">All 14 services picked up the new keys.</Banner>
            <Alert>
              <AlertTitle>ReUI Alert, default</AlertTitle>
              <AlertDescription>The neutral inline note on surface-container-low.</AlertDescription>
            </Alert>
          </div>
          <Row>
            <Button variant="outline" onClick={() => snackbar("Pipeline saved", { state: "success" })}>Show snackbar</Button>
            <Button variant="outline" onClick={() => snackbar("Link copied")}>Plain snackbar</Button>
          </Row>
          <div className="grid gap-4 medium:grid-cols-2">
            <Card data-variant="outlined">
              <EmptyState state="info" title="No runs yet" action={<RunButton>New run</RunButton>}>Runs appear here when a pipeline starts.</EmptyState>
            </Card>
            <Card data-variant="outlined">
              <EmptyState state="error" title="Can't load environments" action={<Button variant="outline">Retry</Button>}>The inventory service did not answer in 10 s.</EmptyState>
            </Card>
          </div>
        </Section>

        <Section id="progress" title="Progress and brand" intro="The Constructor family: pen orbit, guide line, working dots, the determinate constructor and the brand loader.">
          <Row>
            <PenOrbit size={48} />
            <PenOrbit size={24} />
            <PenOrbit size={48} value={progress} label="Upload" />
            <ConstructorProgress value={progress} />
            <ConstructorProgress value={100} />
            <BrandLoader size={72} label="Preparing your toolbox…" />
          </Row>
          <div className="grid max-w-xl gap-3">
            <GuideLine />
            <GuideLine value={progress} />
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 type-body-medium">Deploying <WorkingDots /></span>
              <span className="flex items-center gap-2 type-body-medium">Thinking <WorkingDots kind="ai" /></span>
              <Button variant="outline" size="sm" onClick={() => setProgress((p) => (p >= 100 ? 0 : Math.min(100, p + 18)))}>Advance</Button>
            </div>
          </div>
          <Row label="Logo and feature marks">
            <Logo variant="horizontal" />
            <Logo variant="stacked" size={88} />
            <Logo variant="mark" size={40} />
            <Logo variant="mark-plain" size={24} />
            {(["sweep", "environments", "docs", "catalog", "factory", "architecture", "notifications"] as const).map((f) => (
              <FeatureMark key={f} feature={f} size={40} label={f} />
            ))}
            <ChatbotMark size={40} label="Assistant" />
            <FeatureMark feature="sweep" size={40} motion="loop" label="Sweep, working" />
          </Row>
        </Section>

        <Section id="discussion" title="Discussion" intro="One expansion panel at the end of a release or an idea, collapsed by default.">
          <Discussion threads={THREADS} lastMessage="Last message 1 h ago" defaultOpen />
        </Section>

        <Section id="agent-run" title="Agent run" intro="One run, two views: the assistant panel (strip, milestones, gate) and the object page (stage track).">
          <Row label="Run status (8 states)">
            {(["queued", "running", "waiting-you", "waiting-other", "changes", "done", "failed", "cancelled"] as RunState[]).map((s) => (
              <RunStatusChip key={s} state={s} waitingFor="Hugo" />
            ))}
          </Row>
          <RunStrip
            state="running"
            agent="Drafting agent"
            objectLabel="CHG-14"
            steps={[
              { name: "Read the impact analysis", state: "done" },
              { name: "Draft the model changes", state: "done" },
              { name: "Render the views", state: "current" },
              { name: "Open the pull request", state: "todo" },
            ]}
          />
          <div className="grid gap-3 medium:grid-cols-2 large:grid-cols-4">
            <StageCard index={1} name="Analysis" agent="Analysis agent" phase="B" state="done" done={5} total={5} line="Impact analysis · 23 elements" selected={stage === 1} onSelect={() => setStage(1)} />
            <StageCard index={2} name="Draft" agent="Drafting agent" phase="C" state="running" done={2} total={4} line="Next: render the views" selected={stage === 2} onSelect={() => setStage(2)} />
            <StageCard index={3} name="Review" agent="Review agent" phase="E" state="waiting-you" done={3} total={3} line="Review report · 2 checks failing" selected={stage === 3} onSelect={() => setStage(3)} />
            <StageCard index={4} name="Implementation" agent="Implementation agent" phase="G" state="queued" done={0} total={4} selected={stage === 4} onSelect={() => setStage(4)} />
          </div>
          <div className="grid gap-3 medium:grid-cols-2">
            <ReviewGate question="Approve the change CHG-14" approver="you" isApprover onPrimary={() => {}} onRequestChanges={() => {}} onViewOutput={() => {}} />
            <ReviewGate question="Confirm the scope" approver="Hugo Martin" isApprover={false} />
          </div>
        </Section>

        <Section id="reui" title="ReUI primitives" intro="ReUI's own primitives (Stepper, Timeline, Frame…) take the theme as they are.">
          <Stepper defaultValue={2} className="max-w-xl">
            <StepperNav>
              {["Write", "Test", "Submit", "Review", "Published"].map((label, i) => (
                <StepperItem key={label} step={i + 1} className="relative flex-1 items-start">
                  <StepperTrigger className="flex flex-col items-center gap-2">
                    <StepperIndicator>{i + 1}</StepperIndicator>
                    <StepperTitle>{label}</StepperTitle>
                  </StepperTrigger>
                  {i < 4 && <StepperSeparator className="absolute inset-x-0 top-3 left-[calc(50%+16px)] -order-1 m-0 -translate-y-1/2 group-data-[state=completed]/step:bg-primary" />}
                </StepperItem>
              ))}
            </StepperNav>
          </Stepper>
          <Timeline defaultValue={2} className="max-w-md">
            {[
              ["Nov 2026", "Tokens 5.0", "The Sweep palette replaces the 4.x violet."],
              ["Nov 2026", "Tokens 5.0.1", "Discussion panel redesigned, Run label in the Sweep purple."],
              ["Dec 2026", "React library", "ReUI and shadcn primitives with the AIToolbox theme."],
            ].map(([date, title, text], i) => (
              <TimelineItem key={title} step={i + 1}>
                <TimelineHeader>
                  <TimelineDate>{date}</TimelineDate>
                  <TimelineTitle>{title}</TimelineTitle>
                </TimelineHeader>
                <TimelineIndicator />
                <TimelineSeparator />
                <TimelineContent>{text}</TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
          <div className="grid gap-4 medium:grid-cols-3">
            {(["default", "filled", "outlined"] as const).map((v) => (
              <Card key={v} data-variant={v}>
                <CardHeader>
                  <CardTitle>payments-api</CardTitle>
                  <CardDescription>Card · {v}</CardDescription>
                </CardHeader>
                <CardContent className="text-on-surface-variant">Deploys to 3 environments, owned by Payments.</CardContent>
                <CardFooter className="justify-end">
                  <Button variant="ghost">Open</Button>
                  <Button>Deploy</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Section>
      </div>
      <Toaster />
    </div>
  )
}

// Start on the theme the host page asks for (data-theme on <html>), else follow the OS.
const hostTheme = document.documentElement.getAttribute("data-theme")
const initialTheme = hostTheme === "dark" || hostTheme === "light" ? hostTheme : "system"

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme={initialTheme}>
      <TooltipProvider>
        <Gallery />
      </TooltipProvider>
    </ThemeProvider>
  </React.StrictMode>
)
