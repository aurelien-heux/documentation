# Vendored primitives

`ui/` and `reui/` are copied from [ReUI](https://github.com/keenthemes/reui) (commit `067aa0d`, 2026-10-16), Radix
base, Nova style — what `npx shadcn add @reui/<name>` writes — by `tools/vendor-reui.py`:

- the `cn-*` style hooks of the shadcn primitives are replaced by the classes of `registry/styles/style-nova.css`;
- the `style-nova:` variants of the ReUI primitives are kept, the other styles' variants dropped;
- `IconPlaceholder` becomes the lucide icon; `next-themes` becomes `@/lib/theme`.

Then the AIToolbox component rules are applied:

| How | Files |
|---|---|
| `tools/aitoolbox-skin.py` (re-runnable) | select, dropdown-menu, popover, tooltip (no caret, 8 px offset), dialog, alert-dialog, sheet, card, checkbox, radio-group, switch, tabs, avatar, separator, label, kbd, skeleton, reui/alert |
| By hand (re-apply after a vendor run) | `ui/button.tsx`: the variants and sizes block (filled, secondary = tonal, elevated, outline, ghost = text, destructive = error text, standard icon, link, run, run-text; 40 px, radius 16). `ui/input.tsx` and `ui/textarea.tsx`: the outlined 56 px field class. `ui/sonner.tsx` is kept as vendored; the AIToolbox snackbar is `Toaster` in `src/aitoolbox/feedback.tsx`. |

## Licences

- ReUI — MIT, © 2025 Keenthemes Inc. (https://github.com/keenthemes/reui/blob/main/LICENSE.md)
- shadcn/ui and `src/styles/shadcn.css` (from the `shadcn` npm package 4.23.1) — MIT, © shadcn

Both licences ask that the copyright notice and the permission notice be included with copies; the full text is in
`LICENSES.md` at the package root.
