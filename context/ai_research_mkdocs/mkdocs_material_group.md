# Material Built-in Group Plugin

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/group/
- https://squidfunk.github.io/mkdocs-material/plugins/

## What It Does

The Material `group` plugin groups other plugins behind one enable flag. It is
designed for environment-specific builds, such as enabling heavier plugins only
in CI or release builds.

The grouped plugins run in the same order they would run at the top level, so
plugin order remains deterministic.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - group:
      enabled: !ENV [CI, false]
      plugins:
        - optimize
        - minify
```

## Practical CP4CPP Use

- Put expensive plugins behind CI or release flags.
- Keep local `mkdocs serve` fast while still testing stronger checks in CI.
- Create named build classes: local, CI, release, offline, and research.
- Reduce repeated `enabled: !ENV [...]` config blocks for plugins that always
  move together.

## Risks And Dependencies

- This is a Material built-in plugin, so there is no extra package.
- It can hide plugin behavior if group names are unclear.
- Incorrect grouping can make local builds differ too much from release builds.
- It should not be used to mask broken plugins.

## Decision

Enable later. This is a strong fit for CP4CPP because the repo has many heavy
or optional plugins. First define build modes and acceptance checks, then group
plugins by mode.
