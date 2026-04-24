# Material Social Cards

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/social/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-social-cards/

## What It Does

Material social can generate social preview cards for pages. These cards are
useful when sharing links on platforms that display Open Graph images.

## CP4CPP Status

Mentioned but commented out. Local comments report native library loading
problems around Cairo.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - social:
```

## Practical CP4CPP Use

- polished page previews for blog posts
- release notes
- public project pages

## Risks And Dependencies

- imaging stack can fail on Windows or minimal CI
- generated cards add build time
- custom layouts add design maintenance
- not important until content is public and shareable

## Decision

Keep disabled. Revisit only after public publishing is stable and CI can install
the imaging dependencies reliably.
