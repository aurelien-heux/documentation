# StepTrack

The steps of a piece of work when agents and people share it: who did each step, who approved it, where it is now and what is planned. Used for the seven steps of a Software Factory item and for the run of a release wagon.

## Anatomy

- **Tile** — 28 px. An **agent** step is a square with 8 px corners on `ai` with the bot glyph in `on-ai`; a **person** step is a circle on `primary` with the person glyph in `on-primary`. The shape tells them apart, not the colour.
- **Planned** step — the same shape with a 1 px dashed `outline` border and no fill.
- **Skipped** — `surface-container-highest` with a dash. **Failed** — `error-container` with a cross.
- **Approval** — a 14 px check badge at the bottom end of the tile: filled `primary` when a person approved the step, outlined on a planned step where a person will approve (a planned stop).
- **Current** — a 2 px `on-surface` outline with a 2 px gap.
- **Label** — label-medium under the tile, `on-surface-variant` (`on-surface` for the current or selected step). A 2 px connector joins the tiles, dashed before a planned step.

## Sizes

- **full** — one column per step. With `onSelect` each step is a toggle button (`aria-pressed`) named by a full sentence ("Design: done by an agent, approved by the lead BA, 2 days"); the selected step takes `secondary-container`. Show that sentence under the track.
- **compact** — a strip of 6 px segments for a list row: square ends for agents, round ends for people, `ai` or `primary` when done, an outlined taller segment for the current step. It is one image named by the whole sentence list.

## Rules

- At most nine steps; beyond that, group them into phases.
- Put `StepTrackLegend` once per page, near the first track.
- Agents are always `ai` teal and people `primary`: never use the health colours for who did a step.
- React: `StepTrack`, `StepTrackLegend` in `@aitoolbox/react`.
