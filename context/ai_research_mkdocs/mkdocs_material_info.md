# Material Built-in Info Plugin

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/info/
- https://squidfunk.github.io/mkdocs-material/plugins/

## What It Does

The Material `info` plugin creates a self-contained reproduction archive for
bug reports and change requests. It collects the minimal project information
needed for maintainers to reproduce an issue.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - info
```

## Practical CP4CPP Use

- Useful when reporting bugs to Material, MkDocs, or plugin maintainers.
- Useful for isolating local config problems caused by custom overrides.
- Can help reduce time spent creating reproduction repos manually.

## Risks And Dependencies

- It is not a reader-facing feature.
- It should not be part of normal production builds.
- Archives should be checked before sharing, because config files can contain
  local paths or accidental private notes.

## Decision

Enable only in a debug profile, not in the default site build. It is useful as
a maintenance tool, not as a CP4CPP feature.
