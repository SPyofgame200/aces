# mkdocs-mermaid2-plugin

Sources:

- https://pypi.org/project/mkdocs-mermaid2-plugin/

## What It Does

`mkdocs-mermaid2-plugin` renders Mermaid diagrams in MkDocs pages. It inserts
the Mermaid JavaScript library and supports Mermaid code fences.

The documentation also shows Material-specific SuperFences integration.

## Current CP4CPP Status

The plugin is commented out:

```yaml
# - mermaid2
```

Current CP4CPP already has:

- a `mermaid` SuperFences custom fence
- `assets/javascripts/aces-mermaid.js`
- Kroki configured with a Mermaid file type override

## Good Uses

- flowcharts
- sequence diagrams
- state diagrams
- simple educational diagrams

## Risks

- duplicates existing Mermaid handling
- browser rendering can flicker or fail under custom JS
- Mermaid version changes can break diagrams
- CDN/offline policy must be clear

## Decision

Keep disabled unless CP4CPP chooses Mermaid2 as the single Mermaid path. Avoid
running custom Mermaid JS, Kroki Mermaid, and Mermaid2 at the same time.
