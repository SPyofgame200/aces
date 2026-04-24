# CP4CPP Context 2025

Research date: 2026-04-19.

## Planning

This file collects major context for 2025. It should answer what this year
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

- MkDocs core is stable while Material, PyMdown, and many plugins continue evolving.

Annual statistics:

- Active categories=api-docs=141, blogging=11, charts=45, code-exec-templating=35, foundation=15, git-info=84, html-css=22, i18n-l10n=1, integrations=34, links-refs=63, markdown=20, nav-pages=29, quality=6, search-toc=1, site-conversion=7, site-management=45, snippets-include=9, theming=90, Decision classes=candidate-ai-docs=20, candidate-governance=52, candidate-navigation=12, candidate-visual=20, current-stack=123, evaluate-if-needed=69, foundation-watch=15, ignore-theme=63, ignore-unless-needed=266, reject-security-model=3, Packages active this year=109, Release versions tracked this year=638

Catalog and decision context:

- Categories: api-docs=11, blogging=1, charts=8, code-exec-templating=8, git-info=3, html-css=4, integrations=4, links-refs=4, markdown=4, nav-pages=8, quality=2, search-toc=1, site-conversion=2, site-management=5, snippets-include=1, theming=3.
- Decisions: candidate-ai-docs=2, candidate-governance=7, candidate-navigation=1, candidate-visual=1, evaluate-if-needed=7, ignore-theme=3, ignore-unless-needed=34, present-or-researched=14.

Representative records:

- Risonia: category `theming`, package `mkdocs-risonia-theme`, decision `ignore-theme`.
- Torillic: category `theming`, package `mkdocs-torillic`, decision `ignore-theme`.
- mkdocs-curriculum-vitae: category `theming`, package `mkdocs-curriculum-vitae`, decision `ignore-theme`.
- MkApi: category `api-docs`, package `mkapi`, decision `ignore-unless-needed`.
- mkdocs-click: category `api-docs`, package `mkdocs-click`, decision `ignore-unless-needed`.
- MkDocsOAD: category `api-docs`, package `neoteroi-mkdocs`, decision `present-or-researched`.
- mkdoxy: category `api-docs`, package `mkdoxy`, decision `ignore-unless-needed`.
- mkdocstrings-crystal: category `api-docs`, package `mkdocstrings-crystal`, decision `ignore-unless-needed`.
- mkdocs-pipeline-visualizer: category `api-docs`, package `mkdocs-pipeline-visualizer`, decision `ignore-unless-needed`.
- mkdocs-material-adr: category `api-docs`, package `mkdocs-material-adr`, decision `ignore-unless-needed`.
- mkdocs-autoapi: category `api-docs`, package `mkdocs-autoapi`, decision `ignore-unless-needed`.
- mkdocs-api-autonav: category `api-docs`, package `mkdocs-api-autonav`, decision `ignore-unless-needed`.
- mkdocs-azure-pipelines: category `api-docs`, package `mkdocs-azure-pipelines`, decision `ignore-unless-needed`.
- mkdocs-apidescribed-plugin: category `api-docs`, package `mkdocs-apidescribed-plugin`, decision `ignore-unless-needed`.
- Publisher for MkDocs - blog: category `blogging`, package `mkdocs-publisher`, decision `ignore-unless-needed`.
- charts: category `charts`, package `mkdocs-charts-plugin`, decision `present-or-researched`.
- drawio-exporter: category `charts`, package `mkdocs-drawio-exporter`, decision `present-or-researched`.
- mermaid2: category `charts`, package `mkdocs-mermaid2-plugin`, decision `present-or-researched`.
- docutools: category `charts`, package `docutools`, decision `ignore-unless-needed`.
- MkDocs GLightbox: category `charts`, package `mkdocs-glightbox`, decision `present-or-researched`.
- panzoom: category `charts`, package `mkdocs-panzoom-plugin`, decision `candidate-visual`.
- oEmbedPy: category `charts`, package `oEmbedPy`, decision `ignore-unless-needed`.
- mkdocs-bpmn-js: category `charts`, package `mkdocs-bpmn-js`, decision `ignore-unless-needed`.
- macros: category `code-exec-templating`, package `mkdocs-macros-plugin`, decision `present-or-researched`.
- mkdocs-markmap: category `code-exec-templating`, package `mkdocs-markmap`, decision `present-or-researched`.
- nbconvert: category `code-exec-templating`, package `mkdocs-nbconvert`, decision `ignore-unless-needed`.
- mkdocs-jupyterlite: category `code-exec-templating`, package `mkdocs-jupyterlite`, decision `ignore-unless-needed`.
- markdown-exec: category `code-exec-templating`, package `markdown-exec`, decision `present-or-researched`.
- meta-manager: category `code-exec-templating`, package `mkdocs-meta-manager`, decision `ignore-unless-needed`.
- Entangled: category `code-exec-templating`, package `mkdocs-entangled-plugin`, decision `ignore-unless-needed`.

Month context:

### January 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 25.
- Evidence preview: - Pygments: 2.19.0, 2.19.1 [foundation; foundation; foundation-watch]; - markdown-grid-tables: 0.4.0 [catalog; markdown; evaluate-if-needed]; - mkapi: 3.0.23, 4.0.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-api-autonav: 0.1.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-autorefs: 1.3.0 [catalog; links-refs; evaluate-if-needed]

### February 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 33.
- Evidence preview: - mkapi: 4.0.1, 4.1.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-alias-plugin: 0.8.2, 0.9.0 [catalog; links-refs; evaluate-if-needed]; - mkdocs-api-autonav: 0.1.1, 0.1.2, 0.1.3 [catalog; api-docs; ignore-unless-needed]; - mkdocs-asciinema-player: 0.16.0 [catalog; integrations; ignore-unless-needed]; - mkdocs-autoapi: 0.4.0 [catalog; api-docs; ignore-unless-needed]

### March 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 31.
- Evidence preview: - Jinja2: 3.1.6 [foundation; foundation; foundation-watch]; - markdown-exec: 1.10.1, 1.10.2, 1.10.3 [catalog; code-exec-templating; current-stack]; - mkapi: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5 [catalog; api-docs; ignore-unless-needed]; - mkdocs-addresses: 0.3.5 [catalog; links-refs; evaluate-if-needed]; - mkdocs-api-autonav: 0.2.0, 0.2.1 [catalog; api-docs; ignore-unless-needed]

### April 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 31.
- Evidence preview: - Markdown: 3.8 [foundation; foundation; foundation-watch]; - mkapi: 4.2.0, 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5, 4.3.0, 4.3.1, 4.3.2 [catalog; api-docs; ignore-unless-needed]; - mkdocs-asciinema-player: 0.17.0 [catalog; integrations; ignore-unless-needed]; - mkdocs-autoapi: 0.4.1 [catalog; api-docs; ignore-unless-needed]; - mkdocs-awesome-nav: 3.1.1 [catalog; nav-pages; candidate-navigation]

### May 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 22.
- Evidence preview: - click: 8.2.0, 8.2.1 [foundation; foundation; foundation-watch]; - mkapi: 4.3.3, 4.4.0, 4.4.1 [catalog; api-docs; ignore-unless-needed]; - mkdocs-api-autonav: 0.2.2 [catalog; api-docs; ignore-unless-needed]; - mkdocs-apidescribed-plugin: 1.0.0, 1.0.1, 1.1.0, 1.2.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-autorefs: 1.4.2 [catalog; links-refs; evaluate-if-needed]

### June 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 18.
- Evidence preview: - Markdown: 3.8.1, 3.8.2 [foundation; foundation; foundation-watch]; - Pygments: 2.19.2 [foundation; foundation; foundation-watch]; - markdown-exec: 1.10.4, 1.11.0 [catalog; code-exec-templating; current-stack]; - markdown-grid-tables: 0.5.0 [catalog; markdown; evaluate-if-needed]; - mkapi: 4.4.2, 4.4.3 [catalog; api-docs; ignore-unless-needed]

### July 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 26.
- Evidence preview: - docutools: 2025.7.29, 2025.7.31, 2025.8.1 [catalog; charts; ignore-unless-needed]; - markdown-inline-graphviz-extension: 1.1.3 [catalog; markdown; evaluate-if-needed]; - mkapi: 4.4.4, 4.4.5 [catalog; api-docs; ignore-unless-needed]; - mkdocs-addresses: 0.4.0, 0.4.1, 0.5.0 [catalog; links-refs; evaluate-if-needed]; - mkdocs-authors-plugin: 0.1.0 [catalog; nav-pages; ignore-unless-needed]

### August 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 31.
- Evidence preview: - click: 8.2.2 [foundation; foundation; foundation-watch]; - docutools: 2025.8.2, 2025.8.3 [catalog; charts; ignore-unless-needed]; - markdown-grid-tables: 0.6.0 [catalog; markdown; evaluate-if-needed]; - mk-append-to-head: 0.0.1 [catalog; html-css; ignore-unless-needed]; - mkdocs-addresses: 0.5.1 [catalog; links-refs; evaluate-if-needed]

### September 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 28.
- Evidence preview: - Markdown: 3.9 [foundation; foundation; foundation-watch]; - PyYAML: 6.0.3 [foundation; foundation; foundation-watch]; - click: 8.3.0 [foundation; foundation; foundation-watch]; - mkdocs-api-autonav: 0.4.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-awesome-nav: 3.2.0 [catalog; nav-pages; candidate-navigation]

### October 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 21.
- Evidence preview: - mkapi: 4.5.0 [catalog; api-docs; ignore-unless-needed]; - mkdocs-addresses: 0.5.2 [catalog; links-refs; evaluate-if-needed]; - mkdocs-asciinema-player: 0.18.0 [catalog; integrations; ignore-unless-needed]; - mkdocs-backlinks-section-plugin: 0.0.7 [catalog; links-refs; evaluate-if-needed]; - mkdocs-document-dates: 3.4.5 [catalog; git-info; ignore-unless-needed]

### November 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 27.
- Evidence preview: - Markdown: 3.10 [foundation; foundation; foundation-watch]; - click: 8.3.1 [foundation; foundation; foundation-watch]; - docutools: 2025.11.8 [catalog; charts; ignore-unless-needed]; - markdown-exec: 1.12.0, 1.12.1 [catalog; code-exec-templating; current-stack]; - mkdocs-badges: 0.5.1 [catalog; charts; ignore-unless-needed]

### December 2025

- Status: checked in existing monthly timeline.
- Evidence entries counted: 21.
- Evidence preview: - mkdocs-addresses: 0.5.3, 0.5.4, 0.5.5 [catalog; links-refs; evaluate-if-needed]; - mkdocs-asciinema-player: 0.19.0 [catalog; integrations; ignore-unless-needed]; - mkdocs-awesome-nav: 3.3.0 [catalog; nav-pages; candidate-navigation]; - mkdocs-backlinks-section-plugin: 0.0.8, 0.0.9 [catalog; links-refs; evaluate-if-needed]; - mkdocs-copy-to-llm: 0.2.8 [catalog; integrations; candidate-ai-docs]


## Analyze

CP4CPP implications for 2025:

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
