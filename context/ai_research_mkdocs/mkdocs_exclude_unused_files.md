# mkdocs-exclude-unused-files

Sources:

- https://pypi.org/project/mkdocs-exclude-unused-files/

## What It Does

`mkdocs-exclude-unused-files` removes orphaned asset files from the final
MkDocs output when they are not referenced by pages.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-exclude-unused-files
```

Config key:

```yaml
plugins:
  - exclude-unused-files:
```

## Practical CP4CPP Use

- keep generated site output smaller
- detect unused images, PDFs, videos, and archives
- reduce offline bundle size
- help clean old ACES assets during CP4CPP migration

## Risks And Dependencies

- false positives can remove assets referenced by custom JavaScript or CSS
- Material image suffixes and theme-specific references need configuration
- should run in dry-run or CI-only mode at first
- not a substitute for source asset cleanup

## Decision

Candidate for CI after content grows. Start with dry-run reporting before any
output exclusion.
