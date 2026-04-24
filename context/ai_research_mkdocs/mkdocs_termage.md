# Termage

Sources:

- https://pypi.org/project/termage/
- https://termage.bczsalba.com/plugin/
- https://termage.bczsalba.com/options/

## What It Does

Termage generates SVG terminal screenshots for documentation. As an MkDocs
plugin, it can regenerate SVG output during builds so terminal examples stay in
sync with documented behavior.

The plugin key is:

```yaml
plugins:
  - termage
```

The PyPI page is `termage`. The installation text also mentions
`mkdocs-termage-plugin`, so package naming should be verified before changing
setup scripts.

## Current CP4CPP Config

```yaml
- termage
```

`run.py` installs:

```text
termage
```

## Important Options

The Termage docs warn that `write_files` can create reload loops with
`mkdocs serve` if generated assets live in watched directories. Inline SVG
output is the safer default for local serving.

## Good Uses

- CLI documentation
- reproducible terminal output
- screenshots for CP4CPP tooling
- examples where exact terminal rendering matters

## Risks

- package has not had frequent releases
- terminal examples can become build-time work
- generated SVGs can create large HTML if inlined heavily
- verify package name before relying on a fresh setup

## Decision

Keep only if CP4CPP documents command-line tools. It is not important for core
algorithm writing. If enabled, keep `write_files` off during `mkdocs serve`.
