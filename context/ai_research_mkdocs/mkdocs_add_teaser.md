# mkdocs-add-teaser

Sources:

- https://pypi.org/project/mkdocs-add-teaser/
- https://github.com/wilhelmer/mkdocs-add-teaser

## What It Does

`mkdocs-add-teaser` customizes the first paragraph of pages and can use it as
the page meta description.

## CP4CPP Status

Mentioned but commented out.

Install name:

```text
mkdocs-add-teaser
```

Config key from local comments:

```yaml
plugins:
  - mkdocs-add-teaser:
      add_to_meta: true
```

## Practical CP4CPP Use

- automatic short descriptions
- first-paragraph teaser styling
- metadata fallback for simple pages

## Risks And Dependencies

- overlaps with `mkdocs-meta-descriptions-plugin`
- old release history
- automatic first-paragraph extraction can produce weak descriptions
- may encourage writing introductions for metadata instead of readers

## Decision

Keep disabled. CP4CPP already has `meta-descriptions`; use explicit summaries
for important pages.
