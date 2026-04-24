# mkdocs-awesome-pages-plugin / Awesome Nav

Sources:

- https://lukasgeiter.github.io/mkdocs-awesome-nav
- https://github.com/lukasgeiter/mkdocs-awesome-pages-plugin

## What It Does

The old `mkdocs-awesome-pages-plugin` has been renamed to Awesome Nav. The
project describes it as a way to control MkDocs navigation without writing the
entire nav by hand.

Features include:

- item ordering
- sections and external links
- custom titles
- hidden pages
- glob patterns

## Current CP4CPP Status

`run.py` installs `mkdocs-awesome-pages-plugin`, and `mkdocs.yml` enables:

```yaml
plugins:
  - awesome-pages
```

## Risk

If `mkdocs.yml` defines a full `nav`, awesome-pages may have limited effect
unless the nav contains supported placeholders such as `...`.

Also, the rename means dependency naming and docs may have changed. Confirm the
current package before upgrading.

## CP4CPP Decision

Use it only if CP4CPP wants directory-local nav control. If `mkdocs.yml` keeps a
manual nav, this plugin may be unnecessary.

Best next check:

- confirm whether `.pages` or awesome nav config files exist in `docs/`
- decide manual nav vs directory-local nav, not both by accident
