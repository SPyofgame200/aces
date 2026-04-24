# mkdocs-linkcheck

Sources:

- https://pypi.org/project/mkdocs-linkcheck/

## What It Does

`mkdocs-linkcheck` is a command-line checker for Markdown links. It scans
Markdown files directly and can check local and remote links.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-linkcheck
```

Command:

```text
mkdocs-linkcheck
```

## Practical CP4CPP Use

- fast local link checking before build
- CI reports for broken Markdown links
- local-only checks when remote network is unavailable

## Risks And Dependencies

- last release history appears old
- it checks Markdown source, not final rendered HTML
- existing `htmlproofer` and MkDocs validation may cover the practical need
- remote checks can be flaky in CI

## Decision

Low-priority candidate. Prefer MkDocs 1.6 validation and `htmlproofer` first.
