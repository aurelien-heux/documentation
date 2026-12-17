# Software Factory

The product that lets IT teams deliver trusted business change through an end-to-end digital, knowledge-driven and
AI-native solution lifecycle: it connects people, processes, enterprise knowledge and agents to turn business intent
into validated IT solutions, with human accountability and regulatory control kept. Its strategy and architecture are
in [`architecture/blueprint.md`](architecture/blueprint.md). It follows the same shape as the other product folders
and uses the shared design system in [`design-system/`](../design-system/).

| Folder | What it holds | Live version |
|---|---|---|
| [`architecture/`](architecture/) | The Product Strategy & Architecture Blueprint (TOGAF, working draft V0.1) with its model, views and generated diagrams. | https://claude.ai/artifact/XmrqxYUTm1FnZuPQcBWi2y |
| [`docs/`](docs/) | Product documents other than architecture: domain, specifications, process (including the artifact versioning rules). Empty for now. | — |
| [`canvases/`](canvases/) | Design canvases, one folder per canvas. Empty for now. | — |
| [`mockups/`](mockups/) | `cockpit-architecture/`: the cockpit designed from the TOGAF architecture document (https://claude.ai/artifact/Mdi3bdGG4iZvAVwDZfUVPZ). `cockpit-blueprint/`: a new cockpit proposal designed from the blueprint, on `@aitoolbox/react` (https://claude.ai/artifact/UXePc7gvrpVp6KNQ49Z1GD). `cockpit-react/`: the cockpit in React on `@aitoolbox/react` (slice 1 of 5). `cockpit/`: the cockpit mockup in the AIToolbox design system and shell, one screen per role (actions, programs and projects, domain items, wagons, KPIs, knowledge base, configuration, assistant), on made-up data. | https://claude.ai/artifact/1F9RyDMNK86xGg7GTr7e6D |
| [`tooling/`](tooling/) | `restyle-cockpit.py`: builds the HTML cockpit in the AIToolbox design system from the copy of the shared artifact. `build-cockpit-engine.py`: extracts the data, rules and actions of that copy as the engine of the React cockpit. `build-blueprint.py`: generates the diagrams and the page of the blueprint from its YAML views. | — |

The live versions will be Claude artifacts, listed in [`../artifact-index.md`](../artifact-index.md); this folder is
their source of record.

## Vocabulary

The blueprint uses "artifact" in the general sense (workflow artifacts). In the AIToolbox domain reference, a build
output is a **Package**, and **Artifact** means the output of a delivery Phase (`toolbox/docs/domain/`).
