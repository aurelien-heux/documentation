# Software Factory · build chain and artifact versioning

The product that covers the software factory (the chain that builds, tests and packages the applications) and the
versioning of the artifacts it produces. It follows the same shape as the other product folders and uses the shared
design system in [`design-system/`](../design-system/).

The folder is a skeleton for now: the scope, the stakeholders and the first architecture documents are still to be
written.

| Folder | What it holds | Live version |
|---|---|---|
| [`architecture/`](architecture/) | TOGAF documents, architecture decisions and notes of the product. Empty for now. | — |
| [`docs/`](docs/) | Product documents other than architecture: domain, specifications, process (including the artifact versioning rules). Empty for now. | — |
| [`canvases/`](canvases/) | Design canvases, one folder per canvas. Empty for now. | — |
| [`mockups/`](mockups/) | `cockpit-react/`: the cockpit in React on `@aitoolbox/react` (slice 1 of 5). `cockpit/`: the cockpit mockup in the AIToolbox design system and shell, one screen per role (actions, programs and projects, domain items, wagons, KPIs, knowledge base, configuration, assistant), on made-up data. | https://claude.ai/artifact/1F9RyDMNK86xGg7GTr7e6D |
| [`tooling/`](tooling/) | `restyle-cockpit.py`: builds the HTML cockpit in the AIToolbox design system from the copy of the shared artifact. `build-cockpit-engine.py`: extracts the data, rules and actions of that copy as the engine of the React cockpit. | — |

The live versions will be Claude artifacts, listed in [`../artifact-index.md`](../artifact-index.md); this folder is
their source of record.

## Vocabulary

In the AIToolbox domain reference, a build output is a **Package**, and **Artifact** means the output of a delivery
Phase (`toolbox/docs/domain/`). Whether this product keeps "artifact" for build outputs or adopts "Package" is an
open point to settle in its first scoping document.
