# CP4CPP Context 2020

Research date: 2026-04-19.

## Planning

This file collects major context for 2020. It should answer what this year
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

- 1.1, 1.1.1, 1.1.2

Annual statistics:

- Active categories=api-docs=96, blogging=19, charts=41, code-exec-templating=129, foundation=42, git-info=28, html-css=19, integrations=3, links-refs=12, markdown=34, nav-pages=26, quality=1, search-toc=5, site-conversion=47, site-management=67, snippets-include=19, theming=139, Decision classes=candidate-governance=68, candidate-navigation=7, candidate-visual=20, current-stack=153, defer-heavy-export=28, evaluate-if-needed=43, foundation-watch=42, ignore-theme=76, ignore-unless-needed=282, reject-security-model=8, Packages active this year=110, Release versions tracked this year=727

Catalog and decision context:

- Categories: blogging=1, charts=2, code-exec-templating=2, html-css=2, links-refs=1, markdown=4, nav-pages=3, site-conversion=1, site-management=1, snippets-include=2, theming=7.
- Decisions: candidate-governance=1, defer-heavy-export=1, evaluate-if-needed=7, ignore-theme=7, ignore-unless-needed=9, present-or-researched=1.

Representative records:

- Cinder: category `theming`, package `mkdocs-cinder`, decision `ignore-theme`.
- mkdocs-theme-topdf: category `theming`, package `mkdocs-theme-topdf`, decision `ignore-theme`.
- Bootstrap 4: category `theming`, package `mkdocs-theme-bootstrap4`, decision `ignore-theme`.
- GitHub: category `theming`, package `mkdocs-github`, decision `ignore-theme`.
- Bootswatch: category `theming`, package `mkdocs-bootswatch`, decision `ignore-theme`.
- BOOTSTRAP386: category `theming`, package `mkdocs-bootstrap386`, decision `ignore-theme`.
- Ivory: category `theming`, package `mkdocs-ivory`, decision `ignore-theme`.
- Blogs for MkDocs: category `blogging`, package `mkdocs-blog-plugin`, decision `ignore-unless-needed`.
- MkDocs Img2Fig Plugin: category `charts`, package `mkdocs-img2fig-plugin`, decision `ignore-unless-needed`.
- mkdocs-diagrams: category `charts`, package `mkdocs-diagrams`, decision `present-or-researched`.
- pheasant: category `code-exec-templating`, package `pheasant`, decision `ignore-unless-needed`.
- user-defined-values: category `code-exec-templating`, package `mkdocs-user-defined-values`, decision `ignore-unless-needed`.
- bootstrap-tables: category `html-css`, package `mkdocs-bootstrap-tables-plugin`, decision `ignore-unless-needed`.
- add-number: category `html-css`, package `mkdocs-add-number-plugin`, decision `ignore-unless-needed`.
- tooltipster-links: category `links-refs`, package `mkdocs-tooltipster-links-plugin`, decision `evaluate-if-needed`.
- Breakless Lists: category `markdown`, package `mdx-breakless-lists`, decision `evaluate-if-needed`.
- markdown-del-ins: category `markdown`, package `markdown-del-ins`, decision `evaluate-if-needed`.
- mkpatcher: category `markdown`, package `mkpatcher`, decision `evaluate-if-needed`.
- KBD Extension: category `markdown`, package `kbdextension`, decision `evaluate-if-needed`.
- select-files: category `nav-pages`, package `mkdocs-select-files`, decision `ignore-unless-needed`.
- toc-sidebar: category `nav-pages`, package `mkdocs-toc-sidebar-plugin`, decision `ignore-unless-needed`.
- vim-md-tags: category `nav-pages`, package `mkdocs-vim-md-tags-plugin`, decision `ignore-unless-needed`.
- mk2pdf-export: category `site-conversion`, package `mkdocs-mk2pdf-plugin`, decision `defer-heavy-export`.
- mkdocs-new-features-notifier: category `site-management`, package `mkdocs-new-features-notifier`, decision `candidate-governance`.
- snippet: category `snippets-include`, package `mkdocs-snippet-plugin`, decision `evaluate-if-needed`.
- git snippet: category `snippets-include`, package `mkdocs-gitsnippet-plugin`, decision `evaluate-if-needed`.

Month context:

- Annual context only for 2020. Use the source monthly file for deeper month detail if needed.

## Analyze

CP4CPP implications for 2020:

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
