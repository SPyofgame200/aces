# mkdocs-exclude-search

Sources:

- https://pypi.org/project/mkdocs-exclude-search/

## What It Does

Excludes selected pages or sections from the MkDocs search index.

Plugin key:

```yaml
plugins:
  - search
  - exclude-search
```

The plugin requires `search`; otherwise it has no effect.

## Current CP4CPP Config

```yaml
exclude-search:
  exclude:
    - wiki/testing/*
```

This is reasonable. Test pages should not pollute public search.

## Features

- exclude paths
- exclude heading subsections
- exclude directories
- ignore subsections inside excluded files
- exclude unreferenced files

## Material Overlap

Material search now supports page-level search exclusion with metadata. This
plugin is still useful when wildcard exclusions or ignored subsections are
needed.

## Decision

Keep for test folders and generated noise. Do not use it to hide important
content that should instead be moved out of public nav.
