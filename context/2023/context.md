# CP4CPP Context 2023

Research date: 2026-04-19.

## Planning

This file collects major context for 2023. It should answer what this year
means for CP4CPP's documentation system, MkDocs research, and future migration
work.

## Research

Primary source anchors:

- https://pypi.org/project/mkdocs/
- https://www.mkdocs.org/about/release-notes/
- https://github.com/mkdocs/mkdocs/discussions/4077
- https://squidfunk.github.io/mkdocs-material/blog/2026/02/18/mkdocs-2.0/
- https://zensical.org/compatibility/
- https://github.com/mkdocs/catalog

Core timeline note:

- 1.4.3, 1.5.0, 1.5.1, 1.5.2, 1.5.3

Annual statistics:

- Active categories=api-docs=65, blogging=23, charts=80, code-exec-templating=85, foundation=30, git-info=22, html-css=19, i18n-l10n=13, integrations=29, links-refs=68, markdown=34, nav-pages=49, quality=4, search-toc=7, site-conversion=33, site-management=33, snippets-include=14, theming=191, Decision classes=candidate-governance=50, candidate-navigation=8, candidate-visual=35, current-stack=190, defer-heavy-export=27, evaluate-if-needed=79, foundation-watch=30, ignore-theme=118, ignore-unless-needed=233, reject-security-model=8, Packages active this year=133, Release versions tracked this year=771

Catalog and decision context:

- Categories: api-docs=1, blogging=2, charts=7, code-exec-templating=2, git-info=3, links-refs=4, markdown=3, nav-pages=1, search-toc=2, site-management=2, snippets-include=1, theming=2.
- Decisions: candidate-governance=2, candidate-visual=1, evaluate-if-needed=7, ignore-theme=2, ignore-unless-needed=15, present-or-researched=3.

Representative records:

- Nature: category `theming`, package `mkdocs-nature`, decision `ignore-theme`.
- Bootstrap: category `theming`, package `mkdocs-bootstrap`, decision `ignore-theme`.
- mkdocs-typer: category `api-docs`, package `mkdocs-typer`, decision `ignore-unless-needed`.
- newsletter: category `blogging`, package `mkdocs-newsletter`, decision `ignore-unless-needed`.
- mkdocs-blogging-plugin: category `blogging`, package `mkdocs-blogging-plugin`, decision `ignore-unless-needed`.
- MkDocs Video: category `charts`, package `mkdocs-video`, decision `ignore-unless-needed`.
- MkDocs Graphviz: category `charts`, package `mkdocs-graphviz`, decision `ignore-unless-needed`.
- import-statement: category `charts`, package `mkdocs-import-statement-plugin`, decision `ignore-unless-needed`.
- plotly charts: category `charts`, package `mkdocs-plotly-plugin`, decision `ignore-unless-needed`.
- mkdocs-resize-images: category `charts`, package `mkdocs-resize-images`, decision `candidate-visual`.
- image-formatter-plugin: category `charts`, package `mkdocs-image-formatter-plugin`, decision `ignore-unless-needed`.
- thumbnails: category `charts`, package `mkdocs-thumbnails`, decision `ignore-unless-needed`.
- mknotebooks: category `code-exec-templating`, package `mknotebooks`, decision `ignore-unless-needed`.
- mkjsfiddle: category `code-exec-templating`, package `mkjsfiddle`, decision `ignore-unless-needed`.
- git-committers: category `git-info`, package `mkdocs-git-committers-plugin`, decision `present-or-researched`.
- Github-Links: category `git-info`, package `mdx-gh-links`, decision `ignore-unless-needed`.
- Github Releaase Changelog: category `git-info`, package `mkdocs-github-changelog`, decision `ignore-unless-needed`.
- Autolink References: category `links-refs`, package `autolink-references-mkdocs-plugin`, decision `present-or-researched`.
- autolinks: category `links-refs`, package `mkdocs-autolinks-plugin`, decision `evaluate-if-needed`.
- roamlinks: category `links-refs`, package `mkdocs-roamlinks-plugin`, decision `evaluate-if-needed`.
- unused-files: category `links-refs`, package `mkdocs-unused-files`, decision `evaluate-if-needed`.
- YAML metadata: category `markdown`, package `markdown-full-yaml-metadata`, decision `evaluate-if-needed`.
- markdown_sub_sup: category `markdown`, package `markdown-sub-sup`, decision `evaluate-if-needed`.
- markdown-emdash: category `markdown`, package `markdown-emdash`, decision `evaluate-if-needed`.
- SWAN Gallery: category `nav-pages`, package `mkdocs-swangallery`, decision `ignore-unless-needed`.
- exclude-search: category `search-toc`, package `mkdocs-exclude-search`, decision `present-or-researched`.
- tags: category `search-toc`, package `mkdocs-auto-tag-plugin`, decision `ignore-unless-needed`.
- mkdocs-exclude-tagged-files: category `site-management`, package `mkdocs-exclude-tagged-files`, decision `candidate-governance`.
- no-sitemap: category `site-management`, package `mkdocs-no-sitemap-plugin`, decision `candidate-governance`.
- Markdown-Include: category `snippets-include`, package `markdown-include`, decision `evaluate-if-needed`.

Month context:

### January 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 34.
- Evidence preview: - Pygments: 2.14.0 [foundation; foundation; foundation-watch]; - lantana: 2.1.0, 2.2.0 [catalog; theming; ignore-theme]; - markdown-exec: 1.1.0 [catalog; code-exec-templating; current-stack]; - markdown-full-yaml-metadata: 2.2.0, 2.2.1 [catalog; markdown; evaluate-if-needed]; - mkdocs-bibtex: 2.8.8, 2.8.10, 2.8.9 [catalog; links-refs; evaluate-if-needed]

### February 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 27.
- Evidence preview: - lantana: 2.3.0 [catalog; theming; ignore-theme]; - markdown-exec: 1.2.0, 1.3.0 [catalog; code-exec-templating; current-stack]; - markdown-grid-tables: 0.3.0 [catalog; markdown; evaluate-if-needed]; - markdown-include: 0.8.1 [catalog; snippets-include; evaluate-if-needed]; - mkdocs-alias-plugin: 0.5.0 [catalog; links-refs; evaluate-if-needed]

### March 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 37.
- Evidence preview: - Markdown: 3.4.2, 3.4.3 [foundation; foundation; foundation-watch]; - lantana: 2.4.0, 2.5.0, 2.6.0, 2.6.1, 2.6.2 [catalog; theming; ignore-theme]; - markdown-exec: 1.4.0 [catalog; code-exec-templating; current-stack]; - markdown-grid-tables: 0.3.1 [catalog; markdown; evaluate-if-needed]; - markdown-sub-sup: 0.0.1, 0.0.2, 0.0.3 [catalog; markdown; evaluate-if-needed]

### April 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 28.
- Evidence preview: - Pygments: 2.15.0, 2.15.1 [foundation; foundation; foundation-watch]; - markdown-exec: 1.4.1, 1.5.0, 1.5.1, 1.5.2, 1.5.3, 1.6.0 [catalog; code-exec-templating; current-stack]; - mkdocs-alias-plugin: 0.6.0 [catalog; links-refs; evaluate-if-needed]; - mkdocs-bibtex: 2.8.16 [catalog; links-refs; evaluate-if-needed]; - mkdocs-blogging-plugin: 2.2.3, 2.2.4, 2.2.5 [catalog; blogging; ignore-unless-needed]

### May 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 23.
- Evidence preview: - lantana: 2.6.4, 2.6.5, 2.6.6 [catalog; theming; ignore-theme]; - markdown-emdash: 0.2.0 [catalog; markdown; evaluate-if-needed]; - markdown-inline-graphviz-extension: 1.1.2 [catalog; markdown; evaluate-if-needed]; - mkdocs: 1.4.3 [foundation; foundation; foundation-watch]; - mkdocs-entangled-plugin: 0.2.0, 0.3.0 [catalog; code-exec-templating; ignore-unless-needed]

### June 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 25.
- Evidence preview: - lantana: 2.7.0, 2.7.1, 2.7.2, 2.7.3, 2.7.4, 2.7.5 [catalog; theming; ignore-theme]; - mkdocs-bibtex: 2.9.0 [catalog; links-refs; evaluate-if-needed]; - mkdocs-blogging-plugin: 2.2.6, 2.2.7, 2.2.8, 2.2.9 [catalog; blogging; ignore-unless-needed]; - mkdocs-categories-plugin: 0.4.0 [catalog; nav-pages; candidate-navigation]; - mkdocs-charts-plugin: 0.0.9 [catalog; charts; current-stack]

### July 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 40.
- Evidence preview: - Markdown: 3.4.4 [foundation; foundation; foundation-watch]; - PyYAML: 6.0.1 [foundation; foundation; foundation-watch]; - click: 8.1.4, 8.1.5, 8.1.6 [foundation; foundation; foundation-watch]; - mdx-gh-links: 0.3.1 [catalog; git-info; ignore-unless-needed]; - mkdocs: 1.5.0, 1.5.1 [foundation; foundation; foundation-watch]

### August 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 32.
- Evidence preview: - Pygments: 2.16.0, 2.16.1 [foundation; foundation; foundation-watch]; - click: 8.1.7 [foundation; foundation; foundation-watch]; - mkdocs: 1.5.2 [foundation; foundation; foundation-watch]; - mkdocs-addresses: 0.1.0, 0.2.0, 0.2.1, 0.2.2 [catalog; links-refs; evaluate-if-needed]; - mkdocs-auto-tag-plugin: 0.1.3 [catalog; search-toc; ignore-unless-needed]

### September 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 33.
- Evidence preview: - lantana: 2.7.7, 2.7.7.1, 2.7.7.2, 2.7.7.3 [catalog; theming; ignore-theme]; - mkdocs: 1.5.3 [foundation; foundation; foundation-watch]; - mkdocs-addresses: 0.2.3, 0.2.4 [catalog; links-refs; evaluate-if-needed]; - mkdocs-azure-pipelines: 0.0.1 [catalog; api-docs; ignore-unless-needed]; - mkdocs-badges: 0.4.2 [catalog; charts; ignore-unless-needed]

### October 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 23.
- Evidence preview: - Markdown: 3.5, 3.5.1 [foundation; foundation; foundation-watch]; - markdown-exec: 1.7.0 [catalog; code-exec-templating; current-stack]; - mkdocs-build-plantuml-plugin: 1.8.0 [catalog; charts; current-stack]; - mkdocs-callouts: 1.9.2, 1.10.0 [catalog; markdown; evaluate-if-needed]; - mkdocs-entangled-plugin: 0.4.0 [catalog; code-exec-templating; ignore-unless-needed]

### November 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 24.
- Evidence preview: - Pygments: 2.17.0, 2.17.1, 2.17.2 [foundation; foundation; foundation-watch]; - mike: 2.0.0 [catalog; site-management; candidate-governance]; - mkdocs-build-plantuml-plugin: 1.9.0 [catalog; charts; current-stack]; - mkdocs-d2-plugin: 0.3.0, 0.4.0, 0.4.1, 1.0.0, 1.0.1, 1.1.0 [catalog; charts; candidate-visual]; - mkdocs-exporter: 4.1.0 [catalog; site-conversion; defer-heavy-export]

### December 2023

- Status: checked in existing monthly timeline.
- Evidence entries counted: 24.
- Evidence preview: - autolink-references-mkdocs-plugin: 0.2.2 [catalog; links-refs; current-stack]; - lantana: 2.7.7.4, 2.8 [catalog; theming; ignore-theme]; - mdx-gh-links: 0.4 [catalog; git-info; ignore-unless-needed]; - mkdocs-asciinema-player: 0.3.0, 0.4.0, 0.4.1, 0.4.2, 0.4.3, 0.5.0, 0.6.0, 0.6.1 [catalog; integrations; ignore-unless-needed]; - mkdocs-d2-plugin: 1.2.0 [catalog; charts; candidate-visual]


## Analyze

CP4CPP implications for 2023:

- Preserve useful ecosystem evidence without installing packages only because they exist.
- Give priority to docs clarity, content reuse, navigation control, quality checks, and offline-friendly distribution.
- Treat visual, chart, execution, and AI-doc plugins as higher-risk until they prove educational value.
- Treat MkDocs 2.0 and Zensical research as a compatibility task with tests, not as a belief.

## Refine

Use this file as a yearly memory layer. When adding new context:

- Cite the source file or primary source.
- State whether the evidence is release data, documentation data, or CP4CPP inference.
- Keep generated summaries shorter than the original source files.
- Update `topics.md` when a new theme connects to CP4CPP navs.
