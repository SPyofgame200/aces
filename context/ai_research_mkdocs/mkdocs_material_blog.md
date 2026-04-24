# Material Blog

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/blog/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-a-blog/

## What It Does

Material blog generates blog indexes, archives, pagination, author metadata,
post URLs, drafts, and related blog structure.

## CP4CPP Status

Already enabled.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - blog:
```

## Practical CP4CPP Use

- project updates
- release notes
- learning logs
- curated publication separate from wiki reference pages

## Risks And Dependencies

- blog content can distract from core wiki work
- categories must not become a second taxonomy system competing with `tag`
- future-dated and draft behavior must be checked in CI
- author files need consistent ownership

## Decision

Keep, but use blog only for dated publications. Do not move durable reference
content into blog posts.
