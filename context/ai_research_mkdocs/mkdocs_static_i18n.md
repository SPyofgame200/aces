# mkdocs-static-i18n

Sources:

- https://pypi.org/project/mkdocs-static-i18n/
- https://ultrabug.github.io/mkdocs-static-i18n/

## What It Does

`mkdocs-static-i18n` builds multiple language versions of a MkDocs site from
static translated files. It supports file suffixes such as `.vi.md` and can
localize assets as well as Markdown pages.

## CP4CPP Status

Not present in project files yet. The current config has language-related theme
settings, but not full static multilingual content generation.

Install name:

```text
mkdocs-static-i18n
```

Config key:

```yaml
plugins:
  - i18n:
```

## Practical CP4CPP Use

- Vietnamese and English versions of the same learning content
- localized assets and diagrams
- alternate language links for readers

## Risks And Dependencies

- doubles or multiplies editorial workload
- translations can drift from source pages
- navigation and slugs need policy
- search and tags must be tested per language

## Decision

Candidate only when CP4CPP can maintain translations as first-class content. Do
not enable just for theme language labels.
