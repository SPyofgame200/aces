# mkdocs-diagrams

Sources:

- https://pypi.org/project/mkdocs-diagrams/

## What It Does

`mkdocs-diagrams` renders diagrams created with the Python `diagrams` project.
It discovers diagram source files, executes them, and produces image files that
can be included in Markdown.

The documented default file extension is `.diagrams.py`.

## Current CP4CPP Config

```yaml
diagrams: {}
```

Commented options:

```yaml
file_extension: ".diagrams.py"
max_workers: 5
```

## Requirements

The project documentation says Graphviz `dot` must be installed on the system.
The diagram source is Python code, so rendering executes Python during build.

## Good Uses

- system architecture diagrams
- infrastructure diagrams for deployment
- dependency maps for CP4CPP tooling
- visual explanations of generated content pipelines

## Risks

- executes `.diagrams.py` files during build
- Graphviz must exist on local and CI machines
- source files from contributors are code, not data
- cloud/service icon diagrams can make educational pages look less focused

## Decision

Use only for trusted repository-owned diagrams. Do not accept untrusted diagram
source files. For algorithm diagrams, prefer static SVG, Mermaid/Kroki, or
PlantUML unless Python-generated architecture diagrams are clearly better.
