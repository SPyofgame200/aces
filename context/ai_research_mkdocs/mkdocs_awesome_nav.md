# mkdocs-awesome-nav

Sources:

- https://lukasgeiter.github.io/mkdocs-awesome-nav/
- https://lukasgeiter.github.io/mkdocs-awesome-nav/reference/
- https://github.com/lukasgeiter/mkdocs-awesome-nav

## What It Does

`mkdocs-awesome-nav` controls navigation through `.nav.yml` files. It can order
items, add sections and links, hide pages, customize titles, and use glob
patterns.

It is the successor to `mkdocs-awesome-pages-plugin`.

## CP4CPP Status

Not present in project files yet. Current repo uses `mkdocs-awesome-pages-plugin`
instead.

Install name:

```text
mkdocs-awesome-nav
```

Config key:

```yaml
plugins:
  - awesome-nav
```

## Practical CP4CPP Use

- replace `awesome-pages` with the maintained successor
- reduce manual nav churn
- let large docs sections own local nav rules
- hide drafts or generated support pages from navigation while still building
  them when appropriate

## Risks And Dependencies

- migration changes `.pages` style rules to `.nav.yml`
- wildcard nav needs strict review to avoid accidental page exposure
- hidden pages are still built unless MkDocs `exclude_docs` is used
- switching nav plugins affects every section

## Decision

Candidate for later replacement. Do not enable beside `awesome-pages`; plan a
single migration if navigation becomes a bottleneck.
