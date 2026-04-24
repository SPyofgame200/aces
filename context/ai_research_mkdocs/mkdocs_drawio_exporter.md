# mkdocs-drawio-exporter

Sources:

- https://pypi.org/project/mkdocs-drawio-exporter/

## What It Does

`mkdocs-drawio-exporter` exports Draw.io or Diagrams.net diagrams at build time
so they can be embedded in documentation.

It depends on a local Draw.io executable or compatible command-line setup.

## Current CP4CPP Status

The plugin is commented out:

```yaml
drawio-exporter:
  cache_dir: 'drawio-exporter'
  drawio_executable: null
  drawio_args: []
  format: svg
  embed_format: '{img_open}{img_src}{img_close}'
  sources: '*.drawio'
```

The local comment says it is unneeded and unusable for now.

## Findings

The current PyPI page marks the project as archived and says no new releases are
expected.

## Good Uses

- teams already maintaining Draw.io source files
- diagrams requiring visual editing
- importing old project diagrams

## Risks

- archived project
- desktop executable dependency
- CI setup complexity
- source and rendered diagrams can drift if not tested

## Decision

Keep disabled. Prefer SVG committed to the repo, Kroki/PlantUML for text-based
diagrams, or a maintained Draw.io plugin only if Draw.io becomes a real workflow.
