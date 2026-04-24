# mkdocs-open-in-new-tab

Sources:

- https://pypi.org/project/mkdocs-open-in-new-tab/

## What It Does

Adds JavaScript so outgoing links and PDFs open in a new tab.

Plugin key:

```yaml
plugins:
  - open-in-new-tab
```

The PyPI docs say it sets external links to `target="_blank"` and `rel="noopener"`.

## CP4CPP Use

Good fit:

- reference-heavy docs with external links
- keeping learners on CP4CPP while opening problem sources or papers elsewhere

## Risk

Some users prefer normal browser behavior. Also, adding JS for link behavior can
overlap with Material privacy/link handling.

Current Material privacy plugin also has `links_attr_map` and `links_noopener`.
That may duplicate part of this plugin.

## Decision

Keep only if tested and not duplicated by Material privacy settings. Prefer one
policy for external link behavior.
