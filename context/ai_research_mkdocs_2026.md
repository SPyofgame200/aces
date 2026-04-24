# MkDocs 2026 Ecosystem Deep Research

Research date: 2026-04-19.

## Improved Prompt

```text
Read context/ai_research_mkdocs.md, context/ai_research_mkdocs_checklist.md,
context/ai_research_mkdocs_2026.md, context/ai_research_mkdocs_2026_catalog.md,
and context/ai_research_mkdocs_2026_years.md before changing MkDocs decisions.

Use the official MkDocs Catalog as the ecosystem baseline, then refresh facts
from primary sources: MkDocs docs, Material docs, Python-Markdown docs,
PyMdown docs, PyPI JSON/pages, and project repositories. Do not copy secrets
or credential-like URLs from local config comments.

For every plugin, theme, Markdown extension, or MkDocs-adjacent project:
- classify it by category, interface type, package name, config key, and source
- record first and latest PyPI release years when available
- decide whether CP4CPP should keep, test, defer, reject, or ignore it
- prefer built-ins and maintained packages over overlapping plugin stacks
- call out native dependencies, remote services, browser JavaScript, CI risk,
  privacy risk, and Windows/MSYS risk
- keep recommendations practical for a competitive programming C++ education site
```

## Self-Applied Scope

This pass used the official `mkdocs/catalog` `projects.yaml` as the broad
ecosystem baseline. It contains 306 entries across 17 categories. Each entry
was parsed for category, labels, MkDocs plugin key, Markdown extension key,
theme key, PyPI package, and source repository. PyPI JSON metadata was queried
for packages that have a package id, yielding first and latest release years
where release files are available.

This is not a claim that all 306 entries are worth using. It is a map for
decision-making. CP4CPP should stay conservative because the current site
already has a large plugin surface.

## Official Catalog Shape

| category | count |
| --- | --- |
| theming | 31 |
| api-docs | 26 |
| blogging | 7 |
| charts | 40 |
| code-exec-templating | 22 |
| git-info | 12 |
| html-css | 16 |
| integrations | 13 |
| i18n-l10n | 3 |
| links-refs | 24 |
| markdown | 28 |
| nav-pages | 30 |
| quality | 6 |
| search-toc | 6 |
| site-conversion | 11 |
| site-management | 22 |
| snippets-include | 9 |

Interface labels from the catalog:

| label | count |
| --- | --- |
| - | 17 |
| markdown | 44 |
| plugin | 216 |
| project | 2 |
| theme | 30 |

## PyPI Metadata Coverage

- Catalog entries: 306
- Entries with PyPI package id: 284
- Entries with release-year data: 284
- Entries without release-year data: 22

Latest-release distribution:

| year | count |
| --- | --- |
| 2012 | 3 |
| 2016 | 2 |
| 2017 | 1 |
| 2018 | 7 |
| 2019 | 17 |
| 2020 | 26 |
| 2021 | 21 |
| 2022 | 22 |
| 2023 | 30 |
| 2024 | 32 |
| 2025 | 69 |
| 2026 | 54 |
| unknown | 22 |

## 2026 State For CP4CPP

- Core MkDocs is stable at 1.6.1 from 2024, and current plugin risk is mostly ecosystem-level rather than core-level.
- Material for MkDocs is active in 2026 and remains the best theme choice for CP4CPP.
- Python-Markdown 3.10.2 in 2026 now requires Python 3.10 or newer, while MkDocs still advertises Python 3.8 or newer. Dependency resolution may pull CP4CPP toward newer Python even when MkDocs core does not.
- PyMdown Extensions is active in 2026 and remains the right advanced Markdown layer, but its Python requirement is now Python 3.9 or newer.
- The official catalog includes many abandoned, duplicated, or narrow plugins. The correct project strategy is not more plugins. It is fewer plugin responsibilities with documented ownership.
- CP4CPP already covers most high-value classes: Material, search, privacy/offline, PyMdown, mkdocstrings, macros/includes, generated files, redirects, images, diagrams, charts, and metadata.
- The highest-value missing areas are governance and hygiene: front matter requirements, unused asset checks, spell/code checks, i18n policy, and a single navigation strategy.

## Recommended CP4CPP Decisions

Keep as foundation:

- MkDocs core, Material, Material search, Material privacy, Material meta, Material typeset
- Python-Markdown built-ins and PyMdown Extensions
- mkdocstrings plus mkdocstrings-python for generated reference docs
- gen-files, autorefs, include-markdown, redirects

Keep but govern tightly:

- macros, markdown-exec, charts, Kroki, PlantUML, Markmap, diagrams
- mark-as-read, open-in-new-tab, minify, glightbox
- blog and RSS only after real publishing workflow exists

Test next, if the site grows:

- awesome-nav as successor to awesome-pages
- mkdocs-required-frontmatter-plugin for content metadata discipline
- mkdocs-exclude-unused-files for asset cleanup
- mkdocs-spellcheck or code-validator for CI quality gates
- mkdocs-static-i18n only when Vietnamese and English content can both be maintained
- mkdocs-llmstxt for machine-readable public docs once content is stable

Avoid for now:

- browser-side encryption as access control
- PDF stacks that require heavy native rendering unless a book export becomes a real product
- multiple Mermaid/PlantUML/Kroki/D2 paths without one diagram policy
- reader-facing AI UI before privacy and product policy exist
- alternative themes, because Material already solves the project needs

## Files Generated By This Pass

- `context/ai_research_mkdocs_2026.md`: this executive research report
- `context/ai_research_mkdocs_2026_catalog.md`: all 306 official catalog entries with package metadata
- `context/ai_research_mkdocs_2026_years.md`: year-based release analysis and timeline

## Primary Sources

- https://github.com/mkdocs/catalog/blob/main/projects.yaml
- https://www.mkdocs.org/dev-guide/plugins/
- https://www.mkdocs.org/user-guide/configuration/
- https://pypi.org/project/mkdocs/
- https://squidfunk.github.io/mkdocs-material/
- https://pypi.org/project/mkdocs-material/
- https://python-markdown.github.io/extensions/
- https://pypi.org/project/Markdown/
- https://facelessuser.github.io/pymdown-extensions/
- https://pypi.org/project/pymdown-extensions/
