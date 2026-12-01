"""Apply the AIToolbox component rules to the vendored ReUI / shadcn primitives (run after tools/vendor-reui.py).
Button, Input and Textarea are edited in place by hand (see src/components/README.md); everything else is here."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from restyle import restyle as R

ANIM = ("data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 "
        "data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 "
        "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 duration-150")
# Menus, select panels, autocomplete: surface-container, radius-xs, elevation-2, 8 px vertical padding.
MENU = "bg-surface-container text-on-surface rounded-xs shadow-elevation-2 py-2 min-w-36 z-50 overflow-x-hidden overflow-y-auto " + ANIM
# 48 px rows, body-large; hover / keyboard highlight = primary 6 %; disabled 38 %.
ITEM = ("relative flex h-12 w-full cursor-default select-none items-center gap-3 px-3 type-body-large text-on-surface outline-hidden "
        "data-highlighted:bg-accent focus:bg-accent data-disabled:pointer-events-none data-disabled:opacity-38 "
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 [&_svg]:text-on-surface-variant")
TRIGGER = ("flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-xs border border-input bg-transparent px-4 "
           "type-body-large text-on-surface outline-none transition-[border-color,box-shadow] duration-150 select-none "
           "data-[size=default]:h-14 data-[size=sm]:h-10 hover:border-on-surface data-placeholder:text-on-surface-variant "
           "focus-visible:border-primary focus-visible:shadow-[inset_0_0_0_1px_var(--primary)] aria-expanded:border-primary "
           "aria-expanded:shadow-[inset_0_0_0_1px_var(--primary)] aria-invalid:border-error disabled:cursor-not-allowed "
           "disabled:border-on-surface/12 disabled:text-on-surface/38 *:data-[slot=select-value]:line-clamp-1 "
           "*:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 "
           "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5")

# Select
R('ui/select.tsx', 'SelectTrigger', TRIGGER)
R('ui/select.tsx', 'SelectTrigger', 'text-on-surface-variant size-5 pointer-events-none', attr=True)
R('ui/select.tsx', 'SelectContent', "relative max-h-(--radix-select-content-available-height) origin-(--radix-select-content-transform-origin) " + MENU)
R('ui/select.tsx', 'SelectItem', ITEM + " pr-10 data-[state=checked]:bg-secondary-container data-[state=checked]:text-on-secondary-container")
R('ui/select.tsx', 'SelectLabel', "px-3 pt-2 pb-1 type-label-medium text-on-surface-variant")
R('ui/select.tsx', 'SelectSeparator', "my-2 h-px bg-outline-variant pointer-events-none")

# Dropdown menu
for f in ['DropdownMenuContent', 'DropdownMenuSubContent']:
    R('ui/dropdown-menu.tsx', f, "max-h-(--radix-dropdown-menu-content-available-height) origin-(--radix-dropdown-menu-content-transform-origin) " + MENU)
for f in ['DropdownMenuItem', 'DropdownMenuSubTrigger']:
    R('ui/dropdown-menu.tsx', f, ITEM + " data-inset:pl-11 data-[variant=destructive]:text-error data-[variant=destructive]:[&_svg]:text-error data-open:bg-accent")
for f in ['DropdownMenuCheckboxItem', 'DropdownMenuRadioItem']:
    R('ui/dropdown-menu.tsx', f, ITEM + " pl-11")
R('ui/dropdown-menu.tsx', 'DropdownMenuLabel', "px-3 pt-2 pb-1 type-label-medium text-on-surface-variant data-inset:pl-11")
R('ui/dropdown-menu.tsx', 'DropdownMenuSeparator', "my-2 h-px bg-outline-variant")
R('ui/dropdown-menu.tsx', 'DropdownMenuShortcut', "ml-auto ait-data text-[11px] text-on-surface-variant")

# Popover: rich surface (container-high, radius-md, elevation-2)
R('ui/popover.tsx', 'PopoverContent', "z-50 w-72 rounded-md bg-surface-container-high p-4 text-on-surface shadow-elevation-2 outline-hidden origin-(--radix-popover-content-transform-origin) " + ANIM)

# Tooltip: plain = inverse surface, label-medium, radius-xs, 4 x 8, max 240, no caret.
R('ui/tooltip.tsx', 'TooltipContent', "z-50 w-fit max-w-60 rounded-xs bg-inverse-surface px-2 py-1 min-h-6 type-label-medium text-inverse-on-surface origin-(--radix-tooltip-content-transform-origin) text-balance " + ANIM)

# Dialog / AlertDialog: container-high, radius-lg, 24 px padding, elevation-3, scrim 32 %, 280–560 px.
OVERLAY = "fixed inset-0 z-50 bg-scrim/32 data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 duration-150"
DIALOG = ("fixed top-1/2 left-1/2 z-50 grid w-full min-w-70 max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 "
          "rounded-lg bg-surface-container-high p-6 text-on-surface shadow-elevation-3 outline-none sm:max-w-140 "
          "data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 duration-150")
for f, pre in [('ui/dialog.tsx', 'Dialog'), ('ui/alert-dialog.tsx', 'AlertDialog')]:
    R(f, pre + 'Overlay', OVERLAY)
    R(f, pre + 'Content', DIALOG)
    R(f, pre + 'Header', "flex flex-col gap-2 text-left")
    R(f, pre + 'Footer', "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end")
    R(f, pre + 'Title', "type-headline-small text-on-surface")
    R(f, pre + 'Description', "type-body-medium text-on-surface-variant")

# Sheet: side sheets on surface-container-low, bottom sheets radius-lg on top.
R('ui/sheet.tsx', 'SheetOverlay', OVERLAY)
R('ui/sheet.tsx', 'SheetTitle', "type-title-large text-on-surface")
R('ui/sheet.tsx', 'SheetDescription', "type-body-medium text-on-surface-variant")

# Card: radius-md, 16 px padding; elevated by default (surface-container-lowest + elevation-1).
R('ui/card.tsx', 'Card', "group/card flex flex-col gap-4 overflow-hidden rounded-md bg-card p-4 text-card-foreground shadow-elevation-1 data-[variant=filled]:bg-surface-container-high data-[variant=filled]:shadow-none data-[variant=outlined]:bg-surface data-[variant=outlined]:border data-[variant=outlined]:border-outline-variant data-[variant=outlined]:shadow-none")
R('ui/card.tsx', 'CardHeader', "grid auto-rows-min items-start gap-1 has-data-[slot=card-action]:grid-cols-[1fr_auto]")
R('ui/card.tsx', 'CardTitle', "type-title-medium text-on-surface")
R('ui/card.tsx', 'CardDescription', "type-body-medium text-on-surface-variant")
R('ui/card.tsx', 'CardContent', "type-body-medium")
R('ui/card.tsx', 'CardFooter', "flex items-center gap-2")

# Checkbox: 18 px box, radius 2 px, 2 px on-surface-variant border; checked = primary.
R('ui/checkbox.tsx', 'Checkbox', ("ait-focus peer relative flex size-[18px] shrink-0 items-center justify-center rounded-[2px] border-2 border-on-surface-variant "
   "text-on-primary transition-colors after:absolute after:-inset-3 data-checked:border-primary data-checked:bg-primary "
   "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary aria-invalid:border-error "
   "aria-invalid:data-checked:bg-error aria-invalid:data-checked:border-error disabled:cursor-not-allowed disabled:opacity-38"))
R('ui/checkbox.tsx', 'Checkbox', "grid place-content-center text-current [&>svg]:size-3.5 [&>svg]:stroke-[3]", attr=True)

# Radio: 20 px ring, 10 px dot, 2 px border.
R('ui/radio-group.tsx', 'RadioGroupItem', ("ait-focus peer relative flex aspect-square size-5 shrink-0 items-center justify-center rounded-full border-2 border-on-surface-variant "
   "after:absolute after:-inset-3 data-checked:border-primary aria-invalid:border-error disabled:cursor-not-allowed disabled:opacity-38"))
R('ui/radio-group.tsx', 'RadioGroupItem', "flex size-full items-center justify-center", attr=True)
R('ui/radio-group.tsx', 'RadioGroupItem', "bg-primary absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full", attr=True, nth=1)

# Switch: 52 x 32 track; on = primary + 24 px on-primary handle; off = container-highest, 2 px outline, 16 px outline handle.
R('ui/switch.tsx', 'Switch', ("ait-focus peer group/switch relative inline-flex h-8 w-[52px] shrink-0 items-center rounded-full border-2 transition-colors duration-150 "
   "data-checked:border-primary data-checked:bg-primary data-unchecked:border-outline data-unchecked:bg-surface-container-highest "
   "after:absolute after:-inset-x-2 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-38"))
R('ui/switch.tsx', 'Switch', ("pointer-events-none block rounded-full transition-all duration-150 ease-emphasized "
   "data-unchecked:ml-[6px] data-unchecked:size-4 data-unchecked:bg-outline data-checked:ml-[22px] data-checked:size-6 data-checked:bg-on-primary"), attr=True)

# Tabs: primary tabs 48 px, label-large, inactive on-surface-variant, active primary with a 3 px rounded indicator.
R('ui/tabs.tsx', 'TabsTrigger', ("ait-focus ait-state [--ait-layer:var(--primary)] relative inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap px-4 "
   "font-ui type-label-large text-on-surface-variant transition-colors focus-visible:outline-offset-[-2px] disabled:pointer-events-none disabled:opacity-38 "
   "data-active:text-primary group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5"))
R('ui/tabs.tsx', 'TabsTrigger', ("after:absolute after:bg-primary after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-4 "
   "group-data-horizontal/tabs:after:bottom-0 group-data-horizontal/tabs:after:h-[3px] group-data-horizontal/tabs:after:rounded-t-[3px] "
   "group-data-[variant=line]/tabs-list:group-data-horizontal/tabs:after:inset-x-0 group-data-[variant=line]/tabs-list:group-data-horizontal/tabs:after:h-0.5 "
   "group-data-vertical/tabs:after:inset-y-2 group-data-vertical/tabs:after:left-0 group-data-vertical/tabs:after:w-[3px] data-active:after:opacity-100"), nth=1, lit=True)
R('ui/tabs.tsx', 'TabsTrigger', "", nth=2, lit=True)
R('ui/tabs.tsx', 'TabsTrigger', "", nth=2, lit=True)

# Avatar: fallback on secondary-container (label-large).
R('ui/avatar.tsx', 'AvatarFallback', "flex size-full items-center justify-center rounded-full bg-secondary-container font-ui type-label-large text-on-secondary-container")

# Separator, Label, Kbd, Skeleton
R('ui/separator.tsx', 'Separator', "shrink-0 bg-outline-variant data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch")
R('ui/label.tsx', 'Label', "flex items-center gap-2 select-none font-ui type-label-large text-on-surface group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-38 peer-disabled:cursor-not-allowed peer-disabled:opacity-38")
R('ui/kbd.tsx', 'Kbd', "pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center gap-1 rounded-xs border border-outline-variant bg-surface-container-high px-1 ait-data text-[11px] text-on-surface-variant [&_svg:not([class*='size-'])]:size-3")
R('ui/skeleton.tsx', 'Skeleton', "animate-pulse rounded-sm bg-surface-container-highest")
print('skin applied')

# ReUI Alert: the inline alert / banner. State containers with their on-container text (never a faint tint), radius-md.
import pathlib as _p
a = _p.Path(__file__).resolve().parent.parent / 'src/components/reui/alert.tsx'
s = a.read_text()
for old, new in [
    ('"relative w-full text-sm border', '"relative w-full type-body-medium border'),
    ('"rounded-lg",\n    "px-3",\n    "py-2.5",\n    "has-[>svg]:gap-x-2.5",', '"rounded-md",\n    "px-4",\n    "py-3",\n    "has-[>svg]:gap-x-3",'),
    ('grid-cols-[calc(var(--spacing)*3)_1fr]', 'grid-cols-[auto_1fr]'),
    ('[&>svg:not([class*=size-])]:size-4', '[&>svg:not([class*=size-])]:size-5'),
    ('default: "bg-card text-card-foreground"', 'default: "border-outline-variant bg-surface-container-low text-on-surface"'),
    ('"border-destructive/30 bg-destructive/4 [&>svg]:text-destructive"', '"border-transparent bg-error-container text-on-error-container"'),
    ('info: "border-info/30 bg-info/4 [&>svg]:text-info"', 'info: "border-transparent bg-primary-container text-on-primary-container"'),
    ('success: "border-success/30 bg-success/4 [&>svg]:text-success"', 'success: "border-transparent bg-success-container text-on-success-container"'),
    ('warning: "border-warning/30 bg-warning/4 [&>svg]:text-warning"', 'warning: "border-transparent bg-warning-container text-on-warning-container"'),
    ('"col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight"', '"col-start-2 line-clamp-1 type-title-small"'),
    ('"text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed"', '"col-start-2 grid justify-items-start gap-1 type-body-medium opacity-90"'),
]:
    if old in s:
        s = s.replace(old, new)
    elif new not in s:
        raise SystemExit(f'alert.tsx: not found: {old[:60]}')
a.write_text(s)
print('alert skinned')

# Sheet: side sheets on surface-container-low with elevation-3 when modal, bottom sheets radius-lg on top.
sh = _p.Path(__file__).resolve().parent.parent / 'src/components/ui/sheet.tsx'
s = sh.read_text()
old = '"bg-popover text-popover-foreground fixed z-50 flex flex-col gap-4 bg-clip-padding text-sm shadow-lg'
new = '"bg-surface-container-low text-on-surface fixed z-50 flex flex-col gap-4 bg-clip-padding type-body-medium shadow-elevation-3 data-[side=bottom]:rounded-t-lg data-[side=right]:rounded-l-lg data-[side=left]:rounded-r-lg'
if old in s:
    sh.write_text(s.replace(old, new))
print('sheet skinned')

# Tooltip: plain tooltips have no caret.
tt = _p.Path(__file__).resolve().parent.parent / 'src/components/ui/tooltip.tsx'
import re as _re
s = tt.read_text()
s = _re.sub(r'\n\s*<TooltipPrimitive\.Arrow[^>]*/>', '', s)
s = s.replace('sideOffset = 0', 'sideOffset = 8')
tt.write_text(s)
print('tooltip caret removed')
