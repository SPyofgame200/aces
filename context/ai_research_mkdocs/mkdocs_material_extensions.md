# mkdocs-material-extensions

Sources:

- https://squidfunk.github.io/mkdocs-material/setup/extensions/
- https://pypi.org/project/mkdocs-material-extensions/

## What It Does

`mkdocs-material-extensions` supports Material-specific Markdown integrations,
especially icon and emoji helpers used with PyMdown Extensions.

## CP4CPP Status

Installed by `run.py`.

Install name:

```text
mkdocs-material-extensions
```

Typical config use:

```yaml
pymdownx.emoji:
  emoji_index: !!python/name:material.extensions.emoji.twemoji
  emoji_generator: !!python/name:material.extensions.emoji.to_svg
```

## Practical CP4CPP Use

- Material icons in admonitions and UI labels
- consistent emoji/icon rendering
- compact symbols for docs navigation

## Risks And Dependencies

- icon usage can become visual noise
- custom icons under `assets/.icons` need naming discipline
- version compatibility follows Material and PyMdown behavior

## Decision

Keep installed because the current Markdown setup depends on Material extension
hooks.
