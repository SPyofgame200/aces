# Job 6 Source Register

Created: 2026-04-20
Scope: search index, testing pages, tags, navigation, validation, sitemap, and page-size governance.

## Primary Sources

MkDocs configuration

- Link: https://www.mkdocs.org/user-guide/configuration/
- Used for: `nav`, `exclude_docs`, `not_in_nav`, validation settings, and built-in search configuration.

Material for MkDocs search plugin

- Link: https://squidfunk.github.io/mkdocs-material/plugins/search/
- Used for: search scans generated HTML, builds section-level browser search index, supports `lang`, `separator`, `pipeline`, `search.boost`, and `search.exclude`.

Material for MkDocs tags plugin

- Link: https://squidfunk.github.io/mkdocs-material/plugins/tags/
- Used for: tags read page metadata, generate inverted tag listings, support `tags_allowed`, scoped listings, shadow tags, and exported tags.

Material for MkDocs navigation

- Link: https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/
- Used for: navigation tabs, sections, expansion, pruning, section index pages, hiding sidebars, and navigation feature compatibility.

mkdocs-exclude-search PyPI

- Link: https://pypi.org/project/mkdocs-exclude-search/
- Used for: plugin scope, wildcard exclusion rules, section exclusion, `exclude_unreferenced`, and the fact that the MkDocs search plugin must be enabled.

Cloudflare Pages headers

- Link: https://developers.cloudflare.com/pages/configuration/headers/
- Used for: response header policy context for search index caching.

## Local Sources

- `mkdocs.yml`
- `yml/toc.yml`
- `yml/plugins_website.yml`
- `yml/plugins_navigation.yml`
- `yml/validation.yml`
- `docs/_headers`
- `py/cloudflare_config.py`
- `docs/tags.md`
- `docs/wiki/index.md`
- `docs/wiki/testing`
- `docs/wiki/lab`
- `site/search/search_index.json`
- `site/sitemap.xml`
- `site/wiki/testing`
- `site/wiki/lab`
- `site/tags/index.html`

## Source Interpretation

- Primary docs support search and tags as useful discovery systems, but local evidence shows testing output and page-size policy are larger immediate concerns.
- Search exclusion is only a search-index policy. It is not a public-output policy.
- Tags are already controlled with `tags_allowed`, which is the right direction for correctness.
- Navigation pruning is a performance feature, but the local config also enables expansion, which Material documents as incompatible.
