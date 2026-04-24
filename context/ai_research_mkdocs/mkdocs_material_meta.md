# Material Meta

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/meta/

## What It Does

Material meta applies metadata from `.meta.yml` files to groups of pages. This
lets a section share metadata without repeating front matter on every page.

## CP4CPP Status

Already enabled.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - meta:
      meta_file: '**/.meta.yml'
```

## Practical CP4CPP Use

- section-wide search options
- page template flags
- metadata defaults
- future social and SEO settings

## Risks And Dependencies

- inherited metadata can become invisible to authors
- section defaults can mask page-specific needs
- bad metadata can affect many pages at once

## Decision

Keep. Document where `.meta.yml` files are allowed and use them for section
policy, not one-off page data.
