import * as React from "react"
import { BlocksIcon, ChevronDownIcon, CircleHelpIcon, CookieIcon, MenuIcon, SearchIcon, ShieldIcon, UsersIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Kbd } from "@/components/ui/kbd"
import { ChatbotMark, FeatureMark, Logo, type FeatureName } from "./brand/brand"
import { IconButton } from "./buttons"

export interface NavDestination {
  id: string
  label: string
  feature?: FeatureName
  icon?: React.ReactNode
  href?: string
}

/** The rail destinations, in order: Sweep · Envs · Docs · Catalog · Community. */
export const AIT_DESTINATIONS: NavDestination[] = [
  { id: "sweep", label: "Sweep", feature: "sweep" },
  { id: "environments", label: "Envs", feature: "environments" },
  { id: "docs", label: "Docs", feature: "docs" },
  // Catalog and Community have no feature mark yet: outlined icons in on-surface-variant until they do.
  { id: "catalog", label: "Catalog", icon: <BlocksIcon className="size-6 text-on-surface-variant" /> },
  { id: "community", label: "Community", icon: <UsersIcon className="size-6 text-on-surface-variant" /> },
]

function NavItem({ item, active, onSelect }: { item: NavDestination; active: boolean; onSelect: (id: string) => void }) {
  const Tag = item.href ? "a" : "button"
  return (
    <Tag
      {...(item.href ? { href: item.href } : { type: "button" as const })}
      aria-current={active ? "page" : undefined}
      onClick={(e: React.MouseEvent) => {
        if (!item.href) e.preventDefault()
        onSelect(item.id)
      }}
      className="ait-focus group/nav flex w-full flex-col items-center gap-1 rounded-lg py-1 text-on-surface outline-offset-0"
    >
      <span
        className={cn(
          "ait-state relative flex h-8 w-14 items-center justify-center rounded-lg [--ait-layer:var(--primary)]",
          active && "bg-secondary-container [--ait-layer:var(--md-sys-color-on-secondary-container)] before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:rounded-full before:bg-primary"
        )}
      >
        {item.feature ? <FeatureMark feature={item.feature} size={24} /> : item.icon}
      </span>
      <span className={cn("type-label-medium", active ? "text-on-surface" : "text-on-surface-variant")}>{item.label}</span>
    </Tag>
  )
}

/**
 * NavigationRail — the default navigation from 600 px: 80 px on nav-container (the violet band in light), menu button,
 * the destinations with their feature marks at 24 px and label-medium labels, Admin (admins only) and Cookies at the
 * bottom. Active: the 56 × 32 secondary-container pill with a 3 px primary leading bar, aria-current="page".
 */
export function NavigationRail({
  active,
  onSelect,
  destinations = AIT_DESTINATIONS,
  admin,
  onMenu,
  className,
}: {
  active: string
  onSelect: (id: string) => void
  destinations?: NavDestination[]
  /** Show the Administration entry (people with at least one admin right). */
  admin?: boolean
  onMenu?: () => void
  className?: string
}) {
  return (
    <nav aria-label="Main" className={cn("flex h-full w-20 flex-none flex-col items-center gap-3 bg-nav-container py-3", className)}>
      <IconButton label="Open navigation menu" onClick={onMenu} className="mb-1">
        <MenuIcon />
      </IconButton>
      {destinations.map((d) => (
        <NavItem key={d.id} item={d} active={active === d.id} onSelect={onSelect} />
      ))}
      <div className="mt-auto flex w-full flex-col items-center gap-3">
        {admin && <NavItem item={{ id: "admin", label: "Admin", icon: <ShieldIcon className="size-6 text-on-surface-variant" /> }} active={active === "admin"} onSelect={onSelect} />}
        <NavItem item={{ id: "cookies", label: "Cookies", icon: <CookieIcon className="size-6 text-on-surface-variant" /> }} active={false} onSelect={onSelect} />
      </div>
    </nav>
  )
}

/**
 * SearchAsk — the header's search-or-ask field, the only search field on a page: 440 × 44, radius 16; ⌘K focuses it,
 * Enter searches, the Ask chip (ai-container, Chatbot mark) sends the text to the assistant.
 */
export function SearchAsk({
  placeholder = "Search or ask",
  onSearch,
  onAsk,
  className,
}: {
  placeholder?: string
  onSearch?: (q: string) => void
  onAsk?: (q: string) => void
  className?: string
}) {
  const ref = React.useRef<HTMLInputElement>(null)
  const [q, setQ] = React.useState("")
  React.useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        ref.current?.focus()
      }
    }
    window.addEventListener("keydown", on)
    return () => window.removeEventListener("keydown", on)
  }, [])
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(q)
      }}
      className={cn(
        "flex h-11 w-full max-w-[440px] items-center gap-2 rounded-lg bg-surface-container-lowest pr-1.5 pl-3 dark:bg-surface-container-high",
        "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
        className
      )}
    >
      <SearchIcon aria-hidden className="size-5 text-on-surface-variant" />
      <input
        ref={ref}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="min-w-0 flex-1 bg-transparent type-body-medium text-on-surface outline-none placeholder:text-on-surface-variant"
      />
      <Kbd className="max-expanded:hidden">⌘K</Kbd>
      <button
        type="button"
        onClick={() => onAsk?.(q)}
        className="ait-focus ait-state inline-flex h-8 items-center gap-1.5 rounded-sm bg-ai-container pr-3 pl-1.5 font-ui type-label-large text-on-ai-container max-large:pr-1.5"
        aria-label="Ask the assistant"
      >
        <ChatbotMark size={24} />
        <span className="max-large:sr-only">Ask</span>
      </button>
    </form>
  )
}

/**
 * AppHeader — 64 px on nav-container: logo · page context (feature name over a one-line summary, behind a divider) ·
 * search-or-ask centred · assistant · notifications (bell mark, error count badge) · help · user chip. No page title,
 * no breadcrumb. Under 1200 px the user chip keeps the avatar only; under 600 px 56 px with the logo mark.
 */
export function AppHeader({
  feature,
  summary,
  user,
  unread = 0,
  onAssistant,
  onNotifications,
  onUser,
  onSearch,
  onAsk,
  className,
}: {
  feature: string
  summary?: string
  user: { name: string; role?: string; initials: string }
  unread?: number
  onAssistant?: () => void
  onNotifications?: () => void
  onUser?: () => void
  onSearch?: (q: string) => void
  onAsk?: (q: string) => void
  className?: string
}) {
  const count = unread > 99 ? "99+" : unread > 9 ? "9+" : String(unread)
  return (
    <header className={cn("flex h-14 items-center gap-3 bg-nav-container px-4 medium:h-16", className)}>
      <Logo variant="horizontal" size={32} className="max-medium:hidden" />
      <Logo variant="mark" size={28} className="medium:hidden" />
      <div className="hidden min-w-0 items-center gap-3 medium:flex">
        <span aria-hidden className="h-8 w-px bg-outline-variant" />
        <div className="min-w-0">
          <p className="truncate font-ui type-label-large text-on-surface">{feature}</p>
          {summary && <p className="truncate type-body-small text-on-surface-variant max-large:hidden">{summary}</p>}
        </div>
      </div>
      <div className="flex flex-1 justify-center max-medium:hidden">
        <SearchAsk onSearch={onSearch} onAsk={onAsk} />
      </div>
      <div className="ml-auto flex items-center gap-1 medium:ml-0">
        <IconButton label="Search" className="medium:hidden">
          <SearchIcon />
        </IconButton>
        <IconButton label="Assistant" onClick={onAssistant} className="max-medium:hidden">
          <ChatbotMark size={24} />
        </IconButton>
        <span className="relative">
          <IconButton label={unread ? `Notifications, ${unread} unread` : "Notifications"} onClick={onNotifications}>
            <FeatureMark feature="notifications" size={24} />
          </IconButton>
          {unread > 0 && (
            <span aria-hidden className="pointer-events-none absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 font-ui text-[11px] leading-none text-on-error">
              {count}
            </span>
          )}
        </span>
        <IconButton label="Help" className="max-expanded:hidden">
          <CircleHelpIcon />
        </IconButton>
        <span aria-hidden className="mx-1 h-8 w-px bg-outline-variant max-medium:hidden" />
        <button
          type="button"
          onClick={onUser}
          aria-haspopup="menu"
          aria-label={`${user.name}${user.role ? `, ${user.role}` : ""}, account menu`}
          className="ait-focus ait-state flex h-12 items-center gap-2 rounded-lg pr-2 pl-1 [--ait-layer:var(--primary)]"
        >
          <Avatar className="size-8">
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
          <span className="hidden text-left large:block">
            <span className="block type-title-small text-on-surface">{user.name}</span>
            {user.role && <span className="block type-body-small text-on-surface-variant">{user.role}</span>}
          </span>
          <ChevronDownIcon aria-hidden className="hidden size-5 text-on-surface-variant large:block" />
        </button>
      </div>
    </header>
  )
}

/**
 * AppShell — header and rail on nav-container read as one frame (2 px page gap between them, no outline); the page area
 * is a size container (`@container`) so page content follows the page area, not the window.
 */
export function AppShell({
  header,
  rail,
  children,
  className,
}: {
  header: React.ReactNode
  rail: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex h-full min-h-0 flex-col bg-surface", className)}>
      {header}
      <div className="flex min-h-0 flex-1 gap-0.5 bg-surface">
        <div className="max-medium:hidden">{rail}</div>
        <main className="@container min-w-0 flex-1 overflow-auto px-4 py-6 medium:px-6 large:px-8">{children}</main>
      </div>
    </div>
  )
}

