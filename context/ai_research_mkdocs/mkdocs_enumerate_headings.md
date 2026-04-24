# mkdocs-enumerate-headings-plugin

Sources:

- https://pypi.org/project/mkdocs-enumerate-headings-plugin/

## What It Does

`mkdocs-enumerate-headings-plugin` numbers headings in rendered MkDocs pages. It
does not edit source Markdown.

The plugin is useful for technical reports and book-like documents where stable
numbered sections matter.

## Current CP4CPP Status

The plugin is commented out:

```yaml
enumerate-headings:
  toc_depth: 3
  strict: false
  increment_across_pages: false
  exclude:
    - index.md
  restart_increment_after:
    - index.md
```

## Important Behavior

The documentation says plugin order matters when other plugins change
navigation. It also expects each page to have a level-one heading unless strict
mode is relaxed.

## Good Uses

- printable reports
- formal books
- stable section references
- exported PDFs

## Risks

- noisy on wiki pages
- can conflict with hand-written outline numbers
- can produce confusing numbering when pages lack clear H1 structure
- generated numbering may not match source text

## Decision

Keep disabled for the main wiki. Reconsider only for a dedicated printable book
or formal report section.
