# mkdocs-kroki-plugin

Sources:

- https://pypi.org/project/mkdocs-kroki-plugin/

## What It Does

`mkdocs-kroki-plugin` embeds diagrams rendered by Kroki. Kroki supports many
diagram syntaxes through one rendering service.

Documented options include:

- `server_url`
- `fence_prefix`
- `enable_block_diag`

The documented default server uses `KROKI_SERVER_URL` when present, otherwise a
public Kroki server.

## Current CP4CPP Config

```yaml
kroki:
  file_types:
    - png
    - svg
  file_type_overrides:
    mermaid: png
```

## Good Uses

- central diagram rendering
- Mermaid, PlantUML, Graphviz, BlockDiag, and other formats through one path
- stable rendered assets for docs
- reducing custom JavaScript for diagrams

## Risks

- remote rendering can leak diagram source
- public server availability affects builds
- offline builds need local rendering or pre-rendered assets
- current site also has Mermaid JavaScript and Markmap support, which can
  duplicate diagram responsibilities

## Decision

Use Kroki only if CP4CPP chooses it as the main diagram rendering policy. For
private diagrams, self-host Kroki or avoid remote rendering. Do not maintain
Kroki, Mermaid2, custom Mermaid JavaScript, and PlantUML server rendering as
equal first-class paths without a clear rule.
