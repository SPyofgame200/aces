# Material For MkDocs

Sources:

- https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-site-search/
- https://squidfunk.github.io/mkdocs-material/setup/ensuring-data-privacy/
- https://squidfunk.github.io/mkdocs-material/setup/extensions/

## What It Is

Material for MkDocs is the theme and feature layer used by CP4CPP. It provides
navigation behavior, search UI, code features, content tabs, icons, palettes,
analytics integration, consent UI, blog support, tags, and several built-in
plugins.

## Current CP4CPP Uses

Theme features currently enabled include:

- `navigation.tabs`
- `navigation.sections`
- `navigation.expand`
- `navigation.path`
- `navigation.prune`
- `navigation.indexes`
- `navigation.tracking`
- `navigation.tooltips`
- `navigation.footer`
- `navigation.top`
- `toc.follow`
- `search.highlight`
- `search.suggest`
- `search.share`
- `content.tabs.link`
- `content.tooltips`
- `content.code.copy`
- `content.code.select`
- `content.code.annotate`
- `announce.dismiss`

## Important Compatibility Notes

`navigation.prune` is documented as incompatible with `navigation.expand`.
Current config enables both. Pick one policy:

- early site: use `navigation.expand` for visibility
- large site: use `navigation.prune` for smaller HTML

`navigation.indexes` is documented as incompatible with `toc.integrate`.
Current config keeps `toc.integrate` disabled, which is correct.

Instant loading is commented out. That is reasonable because custom JS,
third-party plugins, and diagram libraries can break or need rebind handling.

## CP4CPP Best Use

Use Material for:

- main navigation
- code blocks
- annotations
- admonitions
- content tabs
- search
- privacy and offline support
- tags and blog only when the content model is ready

Avoid using Material features as decoration. Every enabled feature should reduce
navigation friction, authoring cost, or review effort.

## Decision

Material is the correct theme for CP4CPP, but the feature set should be trimmed
after real content exists. Keep a testing page for every advanced feature.
