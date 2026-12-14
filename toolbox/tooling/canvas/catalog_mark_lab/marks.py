"""Catalog feature-mark proposals, 64 x 64, light and dark, in the feature-mark palette."""
THEMES = {
    'light': dict(P='#39235F', T='#278383', G='#00A56B', C='#FDF8FD'),
    'dark':  dict(P='#A6A2F8', T='#80D5D4', G='#00F29E', C='#14121E'),
}

def spark(cx, cy, r, fill):
    k = r * 0.18
    return (f'<path d="M{cx} {cy-r}C{cx+k} {cy-k} {cx+k} {cy-k} {cx+r} {cy}C{cx+k} {cy+k} {cx+k} {cy+k} {cx} {cy+r}'
            f'C{cx-k} {cy+k} {cx-k} {cy+k} {cx-r} {cy}C{cx-k} {cy-k} {cx-k} {cy-k} {cx} {cy-r}Z" fill="{fill}"/>')

MARKS = {
 # A · Card drawer: the library card catalogue — a cabinet with two drawers, index cards standing up out of the top.
 'drawer': lambda P,T,G,C: (
   f'<rect x="13" y="10" width="20" height="24" rx="3.5" fill="{T}" transform="rotate(-10 23 34)"/>'
   f'<rect x="30" y="6" width="20" height="28" rx="3.5" fill="{G}" transform="rotate(8 40 34)"/>'
   f'<path d="M35 14.5H43" stroke="{C}" stroke-width="2.6" stroke-linecap="round" transform="rotate(8 40 34)"/>'
   f'<rect x="7" y="28" width="50" height="30" rx="5" fill="{P}"/>'
   f'<path d="M7 43H57" stroke="{C}" stroke-width="2.6"/>'
   f'<path d="M27 35.5H37M27 50.5H37" stroke="{C}" stroke-width="3" stroke-linecap="round"/>'),
 # B · Card stack: the Browse cards fanned out, the front one carries the sparkle of a skill.
 'cards': lambda P,T,G,C: (
   f'<rect x="12" y="6" width="32" height="40" rx="5" fill="{T}" transform="rotate(-12 28 46)"/>'
   f'<rect x="20" y="6" width="32" height="40" rx="5" fill="{G}" transform="rotate(10 36 46)"/>'
   f'<rect x="14" y="16" width="36" height="44" rx="5" fill="{P}"/>'
   + spark(32, 33, 9, C) +
   f'<path d="M24 51H40" stroke="{C}" stroke-width="2.8" stroke-linecap="round"/>'),
 # C · Blocks: three pieces in place and a fourth being dropped in — pick what you need, add your own.
 'blocks': lambda P,T,G,C: (
   f'<rect x="6" y="6" width="23" height="23" rx="5" fill="{P}"/>'
   f'<rect x="6" y="35" width="23" height="23" rx="5" fill="{P}"/>'
   f'<rect x="35" y="35" width="23" height="23" rx="5" fill="{T}"/>'
   f'<rect x="37" y="3" width="23" height="23" rx="5" fill="{G}" transform="rotate(14 48.5 14.5)"/>'),
 # D · Plug-in: an extension piece snaps into place — skills, tools and MCP servers plug into the assistant and Sweep.
 'plugin': lambda P,T,G,C: (
   f'<path d="M8 25a5 5 0 0 1 5-5h7.2a7 7 0 1 1 13.6 0H39a5 5 0 0 1 5 5v6.2a7 7 0 1 1 0 13.6V53a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5Z" fill="{P}"/>'
   f'<path d="M56.5 32.5l4-2.5M57.5 38h4.5M56.5 43.5l4 2.5" stroke="{T}" stroke-width="3" stroke-linecap="round"/>'
   f'<circle cx="51" cy="12" r="8" fill="{G}"/>'
   f'<path d="M47.2 12.2l2.6 2.6 4.8-5" fill="none" stroke="{C}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),
 # E · Crate: an open box with pieces coming out — take what you need.
 'crate': lambda P,T,G,C: (
   f'<circle cx="21" cy="18" r="9" fill="{T}"/>'
   f'<rect x="33" y="7" width="18" height="18" rx="4" fill="{G}" transform="rotate(12 42 16)"/>'
   f'<rect x="9" y="30" width="46" height="28" rx="5" fill="{P}"/>'
   f'<rect x="5" y="25" width="54" height="11" rx="4" fill="{P}"/>'
   f'<path d="M10.5 37.3H53.5" stroke="{C}" stroke-width="2.2"/>'
   f'<path d="M25 47.5H39" stroke="{C}" stroke-width="3" stroke-linecap="round"/>'),
 # F · Shelf: a unit of four cubbies, something different in each — the range on display.
 'shelf': lambda P,T,G,C: (
   f'<rect x="8.5" y="8.5" width="47" height="47" rx="5" fill="none" stroke="{P}" stroke-width="5"/>'
   f'<path d="M8.5 32H55.5M32 8.5V55.5" stroke="{P}" stroke-width="5"/>'
   f'<rect x="14.5" y="16" width="11" height="13.5" rx="2.5" fill="{T}"/>'
   f'<circle cx="43.5" cy="22.5" r="7" fill="{G}"/>'
   f'<rect x="13.5" y="41" width="5.5" height="12" rx="1.8" fill="{G}"/><rect x="21" y="38" width="5.5" height="15" rx="1.8" fill="{T}"/>'
   f'<rect x="37.5" y="41.5" width="12" height="11.5" rx="2.5" fill="{P}"/>'),
 # G · Catalogue: the printed catalogue, open on a spread of items.
 'book': lambda P,T,G,C: (
   f'<path d="M30.7 15C25 10.5 15 9.5 9 11.5Q6 12.5 6 15.5V48Q6 51.5 9.5 50.5C16 49 25 50 30.7 54.5Z" fill="{P}"/>'
   f'<path d="M33.3 15C39 10.5 49 9.5 55 11.5Q58 12.5 58 15.5V48Q58 51.5 54.5 50.5C48 49 39 50 33.3 54.5Z" fill="{P}"/>'
   f'<rect x="11.5" y="18" width="7" height="7" rx="1.8" fill="{C}"/><rect x="20.5" y="19" width="7" height="7" rx="1.8" fill="{T}"/>'
   f'<rect x="11.5" y="28" width="7" height="7" rx="1.8" fill="{C}"/><rect x="20.5" y="29" width="7" height="7" rx="1.8" fill="{C}"/>'
   f'<rect x="36.5" y="19" width="7" height="7" rx="1.8" fill="{C}"/><rect x="45.5" y="18" width="7" height="7" rx="1.8" fill="{C}"/>'
   f'<rect x="36.5" y="29" width="7" height="7" rx="1.8" fill="{G}"/><rect x="45.5" y="28" width="7" height="7" rx="1.8" fill="{C}"/>'
   f'<path d="M12 41.5H26M38 41.5H52" stroke="{C}" stroke-width="2.6" stroke-linecap="round"/>'),
 # H · Index tabs: three dividers with their tabs — skills, tools, MCP servers.
 'tabs': lambda P,T,G,C: (
   f'<rect x="9" y="5" width="16" height="16" rx="4" fill="{T}"/><rect x="7" y="12" width="50" height="30" rx="5" fill="{T}"/>'
   f'<g stroke="{C}" stroke-width="4.4"><rect x="24" y="12" width="16" height="16" rx="4"/><rect x="7" y="19" width="50" height="30" rx="5"/></g>'
   f'<rect x="24" y="12" width="16" height="16" rx="4" fill="{G}"/><rect x="7" y="19" width="50" height="30" rx="5" fill="{G}"/>'
   f'<g stroke="{C}" stroke-width="4.4"><rect x="39" y="19" width="16" height="16" rx="4"/><rect x="7" y="26" width="50" height="33" rx="5"/></g>'
   f'<rect x="39" y="19" width="16" height="16" rx="4" fill="{P}"/><rect x="7" y="26" width="50" height="33" rx="5" fill="{P}"/>'
   f'<path d="M15 40H35M15 49H27" stroke="{C}" stroke-width="3" stroke-linecap="round"/>'),
 # I · Tags: two labels on one ring — every item is named, versioned and tagged.
 'tag': lambda P,T,G,C: (
   f'<path d="M9 14a5 5 0 0 1 5-5h16.5a5 5 0 0 1 3.5 1.5l20 20a5 5 0 0 1 0 7L38.5 53a5 5 0 0 1-7 0l-21-21A5 5 0 0 1 9 28.5Z" fill="{T}" transform="rotate(-24 19 19)"/>'
   f'<path d="M9 14a5 5 0 0 1 5-5h16.5a5 5 0 0 1 3.5 1.5l20 20a5 5 0 0 1 0 7L38.5 53a5 5 0 0 1-7 0l-21-21A5 5 0 0 1 9 28.5Z" fill="{P}" stroke="{C}" stroke-width="2" transform="translate(4 4)"/>'
   f'<circle cx="23.5" cy="23.5" r="4.2" fill="{C}"/>'
   f'<path d="M33 41l8-8M39.5 47l4.5-4.5" stroke="{G}" stroke-width="3.4" stroke-linecap="round"/>'),
 # J · Cells: a honeycomb that grows — building blocks that fit together, one more being added.
 'hive': lambda P,T,G,C: (
   f'<polygon points="29.73,36.75 21.50,41.50 13.27,36.75 13.27,27.25 21.50,22.50 29.73,27.25" fill="{P}" stroke="{P}" stroke-width="3.5" stroke-linejoin="round"/>'
   f'<polygon points="50.73,36.75 42.50,41.50 34.27,36.75 34.27,27.25 42.50,22.50 50.73,27.25" fill="{P}" stroke="{P}" stroke-width="3.5" stroke-linejoin="round"/>'
   f'<polygon points="40.23,55.25 32.00,60.00 23.77,55.25 23.77,45.75 32.00,41.00 40.23,45.75" fill="{T}" stroke="{T}" stroke-width="3.5" stroke-linejoin="round"/>'
   f'<polygon points="40.23,18.25 32.00,23.00 23.77,18.25 23.77,8.75 32.00,4.00 40.23,8.75" fill="{G}" stroke="{G}" stroke-width="3.5" stroke-linejoin="round"/>'
   f'<path d="M28 13.7l2.8 2.8 5.4-5.6" fill="none" stroke="{C}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),
 # K · Storefront: the shop with its awning — the place where you go and get things.
 'store': lambda P,T,G,C: (
   f'<path d="M12.5 33V55.5H51.5V33" fill="none" stroke="{P}" stroke-width="5" stroke-linejoin="round"/>'
   f'<rect x="34" y="40" width="10" height="15.5" rx="2" fill="{P}"/><rect x="19" y="40" width="10" height="8.5" rx="2" fill="{T}"/>'
   f'<path d="M6 13h13v13a6.5 6.5 0 0 1-13 0Z" fill="{P}"/><path d="M19 13h13v13a6.5 6.5 0 0 1-13 0Z" fill="{G}"/>'
   f'<path d="M32 13h13v13a6.5 6.5 0 0 1-13 0Z" fill="{P}"/><path d="M45 13h13v13a6.5 6.5 0 0 1-13 0Z" fill="{T}"/>'
   f'<rect x="6" y="6" width="52" height="9" rx="3.5" fill="{P}"/>'),
 # L · Library grid: tiles in a grid and a plus — everything available, and room to add yours.
 'grid': lambda P,T,G,C: (
   f'<rect x="6" y="6" width="23" height="23" rx="5" fill="{P}"/><rect x="35" y="6" width="23" height="23" rx="5" fill="{P}"/>'
   f'<rect x="6" y="35" width="23" height="23" rx="5" fill="{T}"/>'
   f'<path d="M46.5 37.5v18M37.5 46.5h18" stroke="{G}" stroke-width="6" stroke-linecap="round"/>'),
 # M · Listing: a page of items, each a thumbnail and two lines — what a catalogue page looks like.
 'list': lambda P,T,G,C: (
   f'<rect x="6" y="6" width="52" height="52" rx="7" fill="{P}"/>'
   f'<rect x="13" y="12.5" width="11" height="11" rx="2.5" fill="{C}"/><path d="M30 15.5H50M30 21H42" stroke="{C}" stroke-width="2.8" stroke-linecap="round"/>'
   f'<rect x="13" y="26.5" width="11" height="11" rx="2.5" fill="{G}"/><path d="M30 29.5H50M30 35H42" stroke="{C}" stroke-width="2.8" stroke-linecap="round"/>'
   f'<rect x="13" y="40.5" width="11" height="11" rx="2.5" fill="{C}"/><path d="M30 43.5H50M30 49H42" stroke="{C}" stroke-width="2.8" stroke-linecap="round"/>'),
 # N · Browse: a grid of items under a magnifier — look through what exists.
 'browse': lambda P,T,G,C: (
   f'<rect x="6" y="6" width="23" height="23" rx="5" fill="{P}"/><rect x="35" y="6" width="23" height="23" rx="5" fill="{P}"/>'
   f'<rect x="6" y="35" width="23" height="23" rx="5" fill="{T}"/>'
   f'<circle cx="44.2" cy="44.2" r="7" fill="none" stroke="{G}" stroke-width="4.8"/><path d="M50 50l5.4 5.4" stroke="{G}" stroke-width="5.4" stroke-linecap="round"/>'),
 # O · Catalogue volume: the closed catalogue, items printed on its cover, a second volume behind.
 'volume': lambda P,T,G,C: (
   f'<rect x="17" y="6" width="42" height="50" rx="6" fill="{T}"/>'
   f'<rect x="6" y="9" width="44" height="50" rx="6" fill="{P}" stroke="{C}" stroke-width="2.4"/>'
   f'<path d="M14.5 10V58" stroke="{C}" stroke-width="2.4"/>'
   f'<rect x="20.5" y="16.5" width="10" height="10" rx="2.3" fill="{C}"/><rect x="34" y="16.5" width="10" height="10" rx="2.3" fill="{G}"/>'
   f'<rect x="20.5" y="30" width="10" height="10" rx="2.3" fill="{C}"/><rect x="34" y="30" width="10" height="10" rx="2.3" fill="{C}"/>'
   f'<path d="M21 48.5H43.5" stroke="{C}" stroke-width="3" stroke-linecap="round"/>'),
}

def svg(name, theme, size=64):
    t = THEMES[theme]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 64 64" role="img" '
            f'aria-label="Catalog" style="overflow:visible">{MARKS[name](**t)}</svg>')

if __name__ == '__main__':
    import sys, pathlib
    out = pathlib.Path(sys.argv[1]); out.mkdir(exist_ok=True)
    for n in MARKS:
        for th in THEMES:
            (out / f'catalog-{n}-{th}.svg').write_text(svg(n, th))
    print('ok')
