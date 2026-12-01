import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export type DiscussionRole = "platform" | "champion" | "author"
type Tone = "ai" | "primary" | "warning" | "success" | "secondary"

export interface DiscussionMessage {
  id: string
  author: string
  initials: string
  /** Avatar container pair. */
  tone?: Tone
  role?: DiscussionRole
  date: string
  body: React.ReactNode
}

export interface DiscussionThread extends DiscussionMessage {
  replies: DiscussionMessage[]
}

const TONE: Record<Tone, string> = {
  ai: "bg-ai-container text-on-ai-container",
  primary: "bg-primary-container text-on-primary-container",
  warning: "bg-warning-container text-on-warning-container",
  success: "bg-success-container text-on-success-container",
  secondary: "bg-secondary-container text-on-secondary-container",
}

const ROLE: Record<DiscussionRole, { label: string; cls: string }> = {
  platform: { label: "Platform team", cls: "bg-surface-container-high text-on-surface" },
  champion: { label: "Champion", cls: "bg-primary-container text-on-primary-container" },
  author: { label: "Author", cls: "bg-surface-container-high text-on-surface" },
}

function Person({ m, size }: { m: DiscussionMessage; size: 24 | 32 }) {
  return (
    <Avatar className={size === 32 ? "size-8" : "size-6"}>
      <AvatarFallback className={cn(TONE[m.tone ?? "secondary"], size === 24 ? "type-label-small" : "type-label-medium")}>{m.initials}</AvatarFallback>
    </Avatar>
  )
}

function Message({ m, size }: { m: DiscussionMessage; size: 24 | 32 }) {
  return (
    <article tabIndex={-1} data-message={m.id} className="flex gap-3 outline-none focus-visible:outline-2 focus-visible:outline-primary">
      <Person m={m} size={size} />
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="type-title-small text-on-surface">{m.author}</span>
          {m.role && <span className={cn("rounded-xs px-1.5 py-0.5 type-label-small", ROLE[m.role].cls)}>{ROLE[m.role].label}</span>}
          <span className="type-body-small text-on-surface-variant">{m.date}</span>
        </p>
        <div className="mt-1 type-body-medium text-on-surface">{m.body}</div>
      </div>
    </article>
  )
}

function Thread({ t, onReply }: { t: DiscussionThread; onReply?: (threadId: string, text: string) => void }) {
  const [showAll, setShowAll] = React.useState(false)
  const [replying, setReplying] = React.useState(false)
  const [text, setText] = React.useState("")
  const formId = React.useId()
  const ref = React.useRef<HTMLDivElement>(null)
  const hidden = showAll ? 0 : Math.max(0, t.replies.length - 2)
  const shown = t.replies.slice(hidden)
  return (
    <div data-thread={t.id} className="grid gap-3">
      <Message m={t} size={32} />
      {t.replies.length > 0 && (
        <div ref={ref} className="ml-[14px] grid gap-3 border-l-2 border-primary-container pl-[14px] max-medium:pl-2.5">
          {hidden > 0 && (
            <button
              type="button"
              className="ait-focus w-fit type-label-large text-primary underline-offset-4 hover:underline"
              onClick={() => {
                setShowAll(true)
                requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>("[data-message]")?.focus())
              }}
            >
              Show {hidden} earlier {hidden === 1 ? "reply" : "replies"}
            </button>
          )}
          {shown.map((r) => (
            <Message key={r.id} m={r} size={24} />
          ))}
        </div>
      )}
      <div className="ml-11 flex items-center gap-3">
        <Button variant="ghost" size="sm" aria-expanded={replying} aria-controls={formId} onClick={() => setReplying((v) => !v)}>
          Reply
        </Button>
        <span className="type-body-small text-on-surface-variant">
          {t.replies.length ? `${t.replies.length} ${t.replies.length === 1 ? "reply" : "replies"}` : "No reply yet"}
        </span>
      </div>
      {replying && (
        <form
          id={formId}
          className="ml-11 flex items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (!text.trim()) return
            onReply?.(t.id, text.trim())
            setText("")
            setReplying(false)
          }}
        >
          <Textarea aria-label={`Reply to ${t.author}`} placeholder={`Reply to ${t.author}`} value={text} onChange={(e) => setText(e.target.value)} className="min-h-14 py-3" />
          <Button type="submit">Send</Button>
        </form>
      )}
    </div>
  )
}

/**
 * Discussion — one expansion panel at the end of a release or an idea, collapsed by default. Panel: 1 px outline-variant,
 * radius 12, surface-container-lowest, no shadow, open or closed. The header is the summary bar and the only control
 * (≥ 48 px, primary 6 % hover, chevron · Discussion · avatars · counts · "Platform team replied" · last message ·
 * Show / Hide). Open: threads three at a time with "Show 3 more threads", replies one level (last two shown), Reply
 * inline, New message last (tonal Post).
 */
export function Discussion({
  threads,
  lastMessage,
  defaultOpen = false,
  onPost,
  onReply,
  className,
}: {
  threads: DiscussionThread[]
  /** "Last message 1 h ago". */
  lastMessage?: string
  defaultOpen?: boolean
  onPost?: (text: string) => void
  onReply?: (threadId: string, text: string) => void
  className?: string
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [pages, setPages] = React.useState(1)
  const [text, setText] = React.useState("")
  const [live, setLive] = React.useState("")
  const bodyId = React.useId()
  const listRef = React.useRef<HTMLDivElement>(null)
  const messages = threads.reduce((n, t) => n + 1 + t.replies.length, 0)
  const people = Array.from(new Map(threads.flatMap((t) => [t, ...t.replies]).map((m) => [m.author, m])).values())
  const teamReplied = threads.some((t) => t.replies.some((r) => r.role === "platform"))
  const visible = threads.slice(0, pages * 3)
  const summary = `${threads.length} ${threads.length === 1 ? "thread" : "threads"} · ${messages} ${messages === 1 ? "message" : "messages"}`

  return (
    <section data-slot="discussion" className={cn("overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        aria-label={`Discussion · ${summary.replace(" · ", ", ")}${teamReplied ? ", platform team replied" : ""}${lastMessage ? `, ${lastMessage.toLowerCase()}` : ""}`}
        onClick={() => {
          setOpen((o) => !o)
          setPages(1)
        }}
        className="ait-state flex min-h-12 w-full flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 text-left outline-none [--ait-layer:var(--primary)] focus-visible:outline-2 focus-visible:-outline-offset-[3px] focus-visible:outline-primary"
      >
        <ChevronDownIcon aria-hidden className={cn("size-5 text-on-surface-variant transition-transform duration-200", open && "rotate-180")} />
        <span className="font-ui type-title-small text-on-surface">Discussion</span>
        <span aria-hidden className="flex -space-x-1.5">
          {people.slice(0, 3).map((p) => (
            <span key={p.author} className="rounded-full ring-2 ring-surface-container-lowest">
              <Person m={p} size={24} />
            </span>
          ))}
        </span>
        <span className="type-body-small text-on-surface-variant">{summary}</span>
        {teamReplied && <span className="rounded-xs bg-surface-container-high px-1.5 py-0.5 type-label-small text-on-surface">Platform team replied</span>}
        {lastMessage && <span className="type-body-small text-on-surface-variant max-medium:hidden">{lastMessage}</span>}
        <span className="ml-auto type-label-large text-primary max-medium:order-first max-medium:ml-0 max-medium:basis-full max-medium:text-right">{open ? "Hide" : "Show"}</span>
      </button>
      {open && (
        <div id={bodyId} role="region" aria-label="Discussion" className="ait-fade-up border-t border-outline-variant">
          <div ref={listRef} className="grid gap-6 px-4 py-4">
            {visible.map((t) => (
              <Thread key={t.id} t={t} onReply={onReply} />
            ))}
          </div>
          {visible.length < threads.length && (
            <div className="flex items-center gap-3 px-4 pb-4">
              <button
                type="button"
                className="ait-focus type-label-large text-primary underline-offset-4 hover:underline"
                onClick={() => {
                  const first = pages * 3
                  setPages((p) => p + 1)
                  setLive(`${Math.min(threads.length, first + 3)} of ${threads.length} threads shown`)
                  requestAnimationFrame(() =>
                    listRef.current?.querySelectorAll<HTMLElement>("[data-thread]")[first]?.querySelector<HTMLElement>("[data-message]")?.focus()
                  )
                }}
              >
                Show {Math.min(3, threads.length - visible.length)} more threads
              </button>
              <span className="type-body-small text-on-surface-variant">
                {visible.length} of {threads.length} threads shown
              </span>
            </div>
          )}
          <span aria-live="polite" className="sr-only">
            {live}
          </span>
          <form
            className="flex items-end gap-2 border-t border-outline-variant px-4 py-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (!text.trim()) return
              onPost?.(text.trim())
              setText("")
              setLive("Message posted")
            }}
          >
            <Textarea aria-label="New message" placeholder="New message" value={text} onChange={(e) => setText(e.target.value)} className="min-h-14 py-3" />
            <Button type="submit" variant="secondary">
              Post
            </Button>
          </form>
        </div>
      )}
    </section>
  )
}
