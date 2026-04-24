# mkdocs-markmap

Sources:

- https://pypi.org/project/mkdocs-markmap/

## What It Does

`mkdocs-markmap` renders Markdown mind maps using Markmap. It supports
`markmap` code fences and include-style source files.

The source documentation shows advanced options for:

- `base_path`
- `encoding`
- `file_extension`
- `d3_version`
- `lib_version`
- `view_version`

## Current CP4CPP Config

```yaml
markmap:
  base_path: docs
  encoding: utf-8
  file_extension: .mm.md
  d3_version: 6.7.0
  lib_version: 0.14.1
  view_version: 0.14.0
```

## Findings

Current config pins old Markmap/D3 versions. The current PyPI project
description shows newer defaults such as D3 7 and Markmap 0.18.

The local comment says Markmap loads very slowly. Treat that as a real product
warning until measured.

## Good Uses

- topic maps
- prerequisite maps
- roadmap pages
- course outline overviews
- visual navigation for large conceptual clusters

## Risks

- can add noticeable browser load
- map source files can appear in MkDocs nav if placed carelessly
- JavaScript assets may need downloading or self-hosting
- large mind maps become unreadable quickly

## Decision

Keep as optional. Use only on overview pages, not inside dense reference pages.
Before wider use, test current versions and decide whether the pinned older
assets are still intentional.
