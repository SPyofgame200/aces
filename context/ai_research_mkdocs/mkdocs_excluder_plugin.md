# mkdocs-excluder-plugin

Sources:

- https://pypi.org/project/mkdocs-excluder-plugin/

## What It Does

`mkdocs-excluder-plugin` excludes files or trees from MkDocs input using globs
or regex rules and also removes related navigation entries.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-excluder-plugin
```

Config key:

```yaml
plugins:
  - excluder:
```

## Practical CP4CPP Use

- exclude draft trees
- hide generated scratch files
- separate local-only pages from published output

## Risks And Dependencies

- MkDocs core already has `exclude_docs`
- exclusion rules can hide pages accidentally
- plugin behavior must be tested with `awesome-pages` or `awesome-nav`
- can make source tree harder to reason about

## Decision

Candidate only if core `exclude_docs` is not enough. Prefer MkDocs core
configuration first.
