# Software factory cockpit mockup

A single-page mockup of the cockpit of the Software Factory (Sofy): one screen per role, on made-up data. Nothing is
sent to Jira, ServiceNow or the knowledge base.

| | |
|---|---|
| Live version | https://claude.ai/artifact/1F9RyDMNK86xGg7GTr7e6D (private to its author and the people it is shared with) |
| Source here | [`index.html`](index.html): the mockup in the AIToolbox design system and shell, one self-contained file, no build |
| Original | [`original.html`](original.html): the copy of the live artifact, with its own neutral styles |
| Copied on | 2026-12-16 |

## What it shows

- **Roles**: Head of IT, Head of Domains, project manager, domain delegate, lead BA, architect, BA, developer,
  functional and technical KB owners. The menu "View as" switches role; "Domain" switches between Covenants, Deals,
  Collateral and Loan IQ.
- **My actions**: the decisions that wait for the role, and the questions agents ask.
- **Programs and projects**: needs sliced into tickets from the knowledge base, MVPs, planning against the wagons,
  risks and dependencies.
- **Domain items**: each item through seven steps (refinement, gap assessment, solution design, development, pull
  request, review, merge), done by an agent, by an agent with an approval, or by a person.
- **Wagons**: the release trains. After the merge, items travel with their wagon through build, non-regression,
  performance, quality and vulnerability checks, the report, UAT, staging and production.
- **KPIs**, **Knowledge base** (rules, capabilities, technical docs) and **Configuration** (levels of autonomy A0 to
  A3, default stops, limits of work in progress).
- **Assistant**: a panel that answers about the current page and proposes changes that the user confirms.

## AIToolbox design system and shell

`index.html` is `original.html` restyled by [`../../tooling/restyle-cockpit.py`](../../tooling/restyle-cockpit.py).
The behaviour and the content of the mockup are unchanged.

- **Colour roles**: tokens 5.0.1 in light and dark (the page follows the system theme). Agents use the AI teal,
  people the primary purple; the autonomy levels are neutral (A0), primary container (A1), AI container (A2) and
  success (A3). "Build and deploy the wagon" is the Run action, on the lime.
- **Type and shapes**: Toolbox Type for titles, labels and buttons (loaded from `design-system/core/fonts/`, so open the
  page from a checkout of this repository), Open Sans for text; buttons at 16 px, chips at 8 px, fields at 4 px.
- **Shell**: the AIToolbox header (logo, page context, Ask, user) and the navigation rail, with Factory as one more
  destination after Sweep, Envs, Docs, Catalog and Community, with its feature mark (the conveyor, adopted
  2026-12-16). The sections of the cockpit are line tabs at the top of the page area, with the Domain and View as selectors.
- **Under 900 px**: the header keeps the menu button, the page context and Ask; the sections and the selectors are in
  the drawer. The rail is not shown.

Not from the design system yet: the page is plain HTML and CSS, not `@aitoolbox/react` components, and the rail
destinations other than Factory do nothing.

## About the original copy

The live artifact is the reference. `original.html` was copied by hand from it, because an artifact of another
organisation cannot be downloaded as a file: it has the same 1,055 lines, its script passes a syntax check and every
role and menu page renders without error, but it was not compared byte for byte with the original. To replace it with
an exact copy, download the HTML from the artifact page, overwrite `original.html` and run the script again.
