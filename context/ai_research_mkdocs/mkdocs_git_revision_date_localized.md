# mkdocs-git-revision-date-localized-plugin

Sources:

- https://timvink.github.io/mkdocs-git-revision-date-localized-plugin/

## What It Does

Displays the last git modification date of a page. It uses Babel and timeago.js
for localized date formats and works well with Material for MkDocs.

Plugin key:

```yaml
plugins:
  - git-revision-date-localized
```

## Current CP4CPP Config

```yaml
git-revision-date-localized:
  enable_creation_date: true
  enabled: !ENV [CI, false]
  type: date
  fallback_to_build_date: true
```

This enables the plugin only in CI, which is sensible because local git state
can be shallow, dirty, or incomplete.

## CI Requirement

The plugin needs git history for the last commit touching a file. CI systems
often shallow-clone by default. The docs say GitHub Actions should use
`fetch-depth: 0`; similar full-depth settings are needed for other CI systems.

## CP4CPP Use

Good fit:

- reference pages
- long-lived docs
- trust signals for readers

Risk:

- shallow CI clones produce wrong or missing dates
- generated pages may have misleading dates

Decision:

- keep CI-only
- configure full git history in CI if the date matters
