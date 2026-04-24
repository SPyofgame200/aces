# mkdocs-table-reader-plugin

Sources:

- https://timvink.github.io/mkdocs-table-reader-plugin/

## What It Does

`mkdocs-table-reader-plugin` inserts tables from external data files into
Markdown pages.

Example:

```text
{{ read_csv('table.csv') }}
```

It supports formats such as CSV, fixed-width files, JSON, Excel, YAML, Feather,
TSV, and raw Markdown.

## Current CP4CPP Status

The plugin is commented out in `mkdocs.yml`. The comment says it is disabled
because it requires pandas, which can be a native dependency problem on MSYS
Python.

## Good Uses

- generated algorithm tables
- benchmark tables
- problem lists
- taxonomy matrices
- Starrank-like analytics reports

## Risks

- pandas dependency can be heavy
- Excel support adds more dependency cost
- large tables can slow builds
- data files need validation and ownership

## Decision

Keep disabled until CP4CPP has real table data. If enabled, use it in CI after
testing install on Windows and the deployment environment.
