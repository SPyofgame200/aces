# Material Typeset

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/typeset/

## What It Does

Material typeset preserves enriched title rendering in places such as
navigation, headings, and tables of contents. It helps when titles contain
inline code, icons, or formatting.

## CP4CPP Status

Already enabled.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - typeset
```

## Practical CP4CPP Use

- C++ identifiers in headings
- mathematical terms in titles
- icon-enhanced reference pages
- cleaner navigation labels for technical pages

## Risks And Dependencies

- overformatted titles become hard to scan
- rich title output must be checked in search, nav, and mobile layouts
- generated titles can interact with custom CSS

## Decision

Keep. Use enriched titles sparingly and test navigation after adding formatted
headings.
