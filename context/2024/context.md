# CP4CPP Context 2024

Research date: 2026-04-19.

## Planning

This file collects major context for 2024. It should answer what this year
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

- 1.6.0, 1.6.1

Annual statistics:

- Active categories=api-docs=119, blogging=20, charts=92, code-exec-templating=32, foundation=20, git-info=20, html-css=35, i18n-l10n=2, integrations=28, links-refs=69, markdown=24, nav-pages=37, quality=13, search-toc=8, site-conversion=10, site-management=34, snippets-include=14, theming=117, Decision classes=candidate-governance=49, candidate-navigation=14, candidate-visual=49, current-stack=142, defer-heavy-export=6, evaluate-if-needed=77, foundation-watch=20, ignore-theme=71, ignore-unless-needed=243, reject-security-model=5, Packages active this year=122, Release versions tracked this year=670

Catalog and decision context:

- Categories: api-docs=2, charts=5, code-exec-templating=1, html-css=4, integrations=2, links-refs=3, markdown=2, nav-pages=3, search-toc=1, site-conversion=1, site-management=3, snippets-include=2, theming=3.
- Decisions: candidate-governance=3, candidate-visual=2, defer-heavy-export=1, evaluate-if-needed=5, ignore-theme=3, ignore-unless-needed=13, present-or-researched=4, reject-security-model=1.

Representative records:

- SWAN: category `theming`, package `mkdocs-swan`, decision `ignore-theme`.
- Lantana: category `theming`, package `lantana`, decision `ignore-theme`.
- Landing: category `theming`, package `mkdocs-landing`, decision `ignore-theme`.
- mkdocs-typedoc: category `api-docs`, package `mkdocs-typedoc`, decision `ignore-unless-needed`.
- mkdocstrings-vba: category `api-docs`, package `mkdocstrings-vba`, decision `ignore-unless-needed`.
- mkdocs_puml: category `charts`, package `mkdocs-puml`, decision `ignore-unless-needed`.
- table-reader: category `charts`, package `mkdocs-table-reader-plugin`, decision `present-or-researched`.
- Markdown aafigure: category `charts`, package `markdown-aafigure`, decision `ignore-unless-needed`.
- inline-svg: category `charts`, package `mkdocs-plugin-inline-svg-mod`, decision `candidate-visual`.
- svgbob extension for Python Markdown: category `charts`, package `markdown-svgbob`, decision `candidate-visual`.
- markdownextradata: category `code-exec-templating`, package `mkdocs-markdownextradata-plugin`, decision `ignore-unless-needed`.
- mkdocs_safe_text: category `html-css`, package `mkdocs-safe-text-plugin`, decision `ignore-unless-needed`.
- minify: category `html-css`, package `mkdocs-minify-plugin`, decision `present-or-researched`.
- mkdocs-link-embeds: category `html-css`, package `mkdocs-link-embeds-plugin`, decision `ignore-unless-needed`.
- mkdocs-ai-summary: category `html-css`, package `mkdocs-ai-summary`, decision `ignore-unless-needed`.
- mkdocs-render-swagger-plugin: category `integrations`, package `mkdocs-render-swagger-plugin`, decision `ignore-unless-needed`.
- Vercel Password Protection: category `integrations`, package `mkdocs-vercel-pw-plugin`, decision `reject-security-model`.
- ArgRef: category `links-refs`, package `mkdocs-argref-plugin`, decision `evaluate-if-needed`.
- mkdocs-issues-plugin: category `links-refs`, package `mkdocs-issues-plugin`, decision `evaluate-if-needed`.
- mkdocs-open-in-new-tab: category `links-refs`, package `mkdocs-open-in-new-tab`, decision `present-or-researched`.
- markdown-callouts: category `markdown`, package `markdown-callouts`, decision `present-or-researched`.
- markdown-katex: category `markdown`, package `markdown-katex`, decision `evaluate-if-needed`.
- mkdocs-gallery: category `nav-pages`, package `mkdocs-gallery`, decision `ignore-unless-needed`.
- file-filter: category `nav-pages`, package `mkdocs-file-filter-plugin`, decision `ignore-unless-needed`.
- MkDocs Remove Sections Plugin: category `nav-pages`, package `mkdocs-remove-sections-plugin`, decision `ignore-unless-needed`.
- mkdocs-task-collector: category `search-toc`, package `mkdocs-task-collector`, decision `ignore-unless-needed`.
- mkdocs-exporter: category `site-conversion`, package `mkdocs-exporter`, decision `defer-heavy-export`.
- mkdocs-multirepo-plugin: category `site-management`, package `mkdocs-multirepo-plugin`, decision `candidate-governance`.
- multirepo: category `site-management`, package `mkdocs-multirepo`, decision `candidate-governance`.
- mkdocs-required-frontmatter-plugin: category `site-management`, package `mkdocs-required-frontmatter-plugin`, decision `candidate-governance`.

Month context:

### January 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 32.
- Evidence preview: - Jinja2: 3.1.3 [foundation; foundation; foundation-watch]; - Markdown: 3.5.2 [foundation; foundation; foundation-watch]; - markdown-callouts: 0.4.0 [catalog; markdown; current-stack]; - markdown-exec: 1.8.0 [catalog; code-exec-templating; current-stack]; - mkdocs-asciinema-player: 0.7.0 [catalog; integrations; ignore-unless-needed]

### February 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 22.
- Evidence preview: - mkapi: 2.0.0, 2.0.1, 2.0.2, 2.0.3, 2.0.4, 2.0.5, 2.0.6, 2.0.7, 2.0.8, 2.0.9, 2.1.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-alias-plugin: 0.7.0 [catalog; links-refs; evaluate-if-needed]; - mkdocs-autorefs: 1.0.0, 1.0.1 [catalog; links-refs; evaluate-if-needed]; - mkdocs-bibtex: 2.12.0 [catalog; links-refs; evaluate-if-needed]; - mkdocs-callouts: 1.11.0, 1.11.1, 1.12.0, 1.13.0, 1.13.1 [catalog; markdown; evaluate-if-needed]

### March 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 32.
- Evidence preview: - Markdown: 3.6 [foundation; foundation; foundation-watch]; - lantana: 2.9, 2.9.1, 2.9.2, 2.9.3, 2.9.4, 2.9.5 [catalog; theming; ignore-theme]; - mkdocs-alias-plugin: 0.7.1 [catalog; links-refs; evaluate-if-needed]; - mkdocs-asciinema-player: 0.7.1, 0.8.1 [catalog; integrations; ignore-unless-needed]; - mkdocs-bibtex: 2.13.0, 2.14.0, 2.14.1, 2.14.2, 2.14.3, 2.14.4 [catalog; links-refs; evaluate-if-needed]

### April 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 29.
- Evidence preview: - lantana: 2.9.6, 2.9.7 [catalog; theming; ignore-theme]; - markdown-exec: 1.8.1 [catalog; code-exec-templating; current-stack]; - markdown-grid-tables: 0.3.2 [catalog; markdown; evaluate-if-needed]; - mkdocs: 1.6.0 [foundation; foundation; foundation-watch]; - mkdocs-addresses: 0.3.0, 0.3.1 [catalog; links-refs; evaluate-if-needed]

### May 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 35.
- Evidence preview: - Jinja2: 3.1.4 [foundation; foundation; foundation-watch]; - Pygments: 2.18.0 [foundation; foundation; foundation-watch]; - lantana: 2.9.8, 2.9.8.1, 2.9.8.2, 2.9.8.3, 2.9.8.4, 2.9.8.5, 2.9.8.6 [catalog; theming; ignore-theme]; - markdown-aafigure: 202405.1012 [catalog; charts; ignore-unless-needed]; - markdown-exec: 1.8.2, 1.8.3 [catalog; code-exec-templating; current-stack]

### June 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 27.
- Evidence preview: - PyYAML: 6.0.2rc1 [foundation; foundation; foundation-watch]; - lantana: 2.9.8.7, 2.9.8.8, 2.9.8.9 [catalog; theming; ignore-theme]; - markdown-exec: 1.9.0, 1.9.1, 1.9.2, 1.9.3 [catalog; code-exec-templating; current-stack]; - markdown-katex: 202406.1035 [catalog; markdown; evaluate-if-needed]; - markdown-svgbob: 202406.1023 [catalog; charts; candidate-visual]

### July 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 20.
- Evidence preview: - lantana: 2.10.0.1, 2.10.0.2, 2.10.0.3 [catalog; theming; ignore-theme]; - mkdocs-asciinema-player: 0.10.0 [catalog; integrations; ignore-unless-needed]; - mkdocs-auto-refresh-build-pages: 1.0.2 [catalog; site-management; candidate-governance]; - mkdocs-exporter: 6.1.1 [catalog; site-conversion; defer-heavy-export]; - mkdocs-issues-plugin: 0.0.1, 0.0.2, 0.0.3, 0.0.4, 0.0.5, 0.0.6, 0.0.7, 0.0.8, 0.1.0, 0.1.1, 0.1.2 [catalog; links-refs; evaluate-if-needed]

### August 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 33.
- Evidence preview: - Markdown: 3.7 [foundation; foundation; foundation-watch]; - PyYAML: 6.0.2 [foundation; foundation; foundation-watch]; - mike: 2.1.3 [catalog; site-management; candidate-governance]; - mkdocs: 1.6.1 [foundation; foundation; foundation-watch]; - mkdocs-argref-plugin: 0.4.0, 0.5.0 [catalog; links-refs; evaluate-if-needed]

### September 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 26.
- Evidence preview: - mkapi: 3.0.0, 3.0.1, 3.0.2, 3.0.3, 3.0.4, 3.0.10, 3.0.5, 3.0.6, 3.0.7, 3.0.8, 3.0.9, 3.0.11, 3.0.12, 3.0.13, 3.0.14, 3.0.15, 3.0.16, 3.0.17, 3.0.18, 3.0.19, plus 2 more [catalog; api-docs; ignore-unless-needed]; - mkdocs-autoapi: 0.3.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-autorefs: 1.2.0 [catalog; links-refs; evaluate-if-needed]; - mkdocs-bibtex: 2.16.2 [catalog; links-refs; evaluate-if-needed]; - mkdocs-gallery: 0.10.2, 0.10.3, 0.10.4 [catalog; nav-pages; ignore-unless-needed]

### October 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 32.
- Evidence preview: - mkapi: 3.0.22 [catalog; api-docs; ignore-unless-needed]; - mkdocs-addresses: 0.3.3, 0.3.4 [catalog; links-refs; evaluate-if-needed]; - mkdocs-asciinema-player: 0.11.0, 0.12.0, 0.13.0 [catalog; integrations; ignore-unless-needed]; - mkdocs-autoapi: 0.3.1 [catalog; api-docs; ignore-unless-needed]; - mkdocs-charts-plugin: 0.0.12 [catalog; charts; current-stack]

### November 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 21.
- Evidence preview: - lantana: 2.10.1, 2.11.0, 2.11.1, 2.11.2, 2.12.0, 2.12.1, 2.12.2 [catalog; theming; ignore-theme]; - mkdocs-asciinema-player: 0.14.0, 0.15.0, 0.15.1 [catalog; integrations; ignore-unless-needed]; - mkdocs-autoapi: 0.3.2 [catalog; api-docs; ignore-unless-needed]; - mkdocs-callouts: 1.14.1 [catalog; markdown; evaluate-if-needed]; - mkdocs-curriculum-vitae: 0.1.4, 0.2.0, 0.3.0, 0.4.0, 0.5.0 [catalog; theming; ignore-theme]

### December 2024

- Status: checked in existing monthly timeline.
- Evidence entries counted: 19.
- Evidence preview: - Jinja2: 3.1.5 [foundation; foundation; foundation-watch]; - click: 8.1.8 [foundation; foundation; foundation-watch]; - lantana: 2.13.0 [catalog; theming; ignore-theme]; - markdown-exec: 1.10.0 [catalog; code-exec-templating; current-stack]; - mkdocs-ai-summary: 0.2.5, 0.2.6 [catalog; html-css; ignore-unless-needed]


## Analyze

CP4CPP implications for 2024:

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
