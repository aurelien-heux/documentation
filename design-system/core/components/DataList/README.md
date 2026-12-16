# DataList

Facts as rows of a label and its value: the facts behind a decision, the details of a rule, the lines of a report.

- **Row** — label at the start in body-medium `on-surface-variant`, value at the end in body-medium `on-surface`, right-aligned and wrapping. 8 px above and below (6 px when `dense`), a 1 px `outline-variant` rule between rows, none above the first.
- It is a `dl`: each value is announced with its label. Values can hold a StatusChip or a link.
- Three to eight rows. For more, or for values to compare across items, use a Table. Not for editing: use fields.
- React: `DataList` in `@aitoolbox/react`.
