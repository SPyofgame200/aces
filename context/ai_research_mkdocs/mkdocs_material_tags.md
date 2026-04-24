# Material Tags

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/tags/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-tags/

## What It Does

Material tags creates tag listings and tag-related navigation from page
metadata. It can support tag pages, allowed tags, hierarchical tags, shadow
tags, and exported tag data.

## CP4CPP Status

Enabled on 2026-04-20 with a controlled `tags_allowed` list, hierarchical
labels, and a public `docs/tags.md` listing.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - tags:
```

## Practical CP4CPP Use

- topic discovery
- problem-type grouping
- learning-path support
- exportable metadata for future tooling
- lab feature discovery through tags such as `UI.Lab` and `Source.Memory`

## Risks And Dependencies

- CP4CPP already has a strong `tag` philosophy
- weak tag rules create noisy taxonomy
- hierarchy choices become expensive to change later
- tags can duplicate navigation if not governed

## Decision

Keep enabled. Expand the allowed taxonomy slowly and reject ad hoc tags until
the archive has stable concept categories.
