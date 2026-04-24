# Material Built-In Plugins

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/search/
- https://squidfunk.github.io/mkdocs-material/plugins/offline/
- https://squidfunk.github.io/mkdocs-material/plugins/optimize/
- https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- https://squidfunk.github.io/mkdocs-material/plugins/tags/
- https://squidfunk.github.io/mkdocs-material/plugins/blog/
- https://squidfunk.github.io/mkdocs-material/plugins/meta/
- https://squidfunk.github.io/mkdocs-material/plugins/typeset/

## Search

Material search is built in and client-side. It builds a search index from the
generated HTML and uses Lunr in the browser. It should stay enabled.

CP4CPP config customizes `separator`, which is useful for code-like text,
version strings, and symbols.

## Offline

The offline plugin makes file-system browsing work better by moving the search
index into a JavaScript file and disabling directory URLs.

Use only for offline bundles:

```yaml
offline:
  enabled: !ENV [OFFLINE, false]
```

Do not combine with features that depend on network fetches unless tested.

## Optimize

The optimize plugin compresses and converts media files. It can improve load
time and offline zip size, but may need image-processing dependencies.

CP4CPP currently disables actual optimization options. That is a safe early
decision.

## Privacy

The privacy plugin downloads external assets for self-hosting. It is useful for
GDPR-like privacy goals and offline bundles.

Current config fetches assets and excludes some resources. Keep exclusions
intentional, especially MathJax and comment systems.

## Blog

The blog plugin can generate archives, categories, pagination, author metadata,
draft handling, and post URLs.

Use only if CP4CPP will publish project notes, release notes, or learning posts.
Do not use the blog as a substitute for `doc` or `edu`.

## Tags

The tags plugin can generate tag listings and related navigation. CP4CPP already
has a stronger `tag` philosophy, so enable Material tags only if it supports the
taxonomy rather than replacing it.

## Meta

The meta plugin can apply metadata from `.meta.yml` files. This is useful for
large sections where many pages share search settings, template flags, or
social metadata.

## Typeset

The typeset plugin preserves enriched title rendering in nav and table of
contents. Use when page titles include inline code, icons, or formatting.

## Decision

Material built-ins should be preferred over third-party plugins when they solve
the same need. They are more likely to stay compatible with the theme.
