# Software factory cockpit mockup

A single-page mockup of the cockpit of the Software Factory (Sofy): one screen per role, on made-up data. Nothing is
sent to Jira, ServiceNow or the knowledge base.

| | |
|---|---|
| Live version | https://claude.ai/artifact/1F9RyDMNK86xGg7GTr7e6D (private to its author and the people it is shared with) |
| Source here | [`index.html`](index.html), one self-contained file (HTML, CSS and script), no build |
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

## About this copy

The live artifact is the reference. This file was copied by hand from it, because an artifact of another organisation
cannot be downloaded as a file: it has the same 1,055 lines, its script passes a syntax check and every role and menu
page renders without error, but it was not compared byte for byte with the original. To replace it with an exact
copy, download the HTML from the artifact page and overwrite `index.html`.

The mockup uses its own neutral styles, not the AIToolbox design system.
