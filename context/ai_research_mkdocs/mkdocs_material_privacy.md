# Material Privacy

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- https://squidfunk.github.io/mkdocs-material/setup/ensuring-data-privacy/

## What It Does

Material privacy can detect external assets and download them into the generated
site so they can be self-hosted. It can also add safer attributes to links.

## CP4CPP Status

Already enabled.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - privacy:
```

## Practical CP4CPP Use

- reduce third-party asset requests
- support privacy policy claims
- improve offline or classroom bundles
- keep external image usage reviewable

## Risks And Dependencies

- excluded assets still load remotely
- fetched assets can increase repository or build artifact size
- licenses for fetched assets must be respected
- dynamic scripts, comments, and diagram renderers may not be made private just
  by fetching static assets

## Decision

Keep. Review `assets_include` and `assets_exclude` before publishing a privacy
statement or offline bundle.
