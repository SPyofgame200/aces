# CP4CPP Context 2018

Research date: 2026-04-19.

## Planning

This file collects major context for 2018. It should answer what this year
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

- 0.17.3, 0.17.4, 0.17.5, 1.0, 1.0.1, 1.0.2, 1.0.3, 1.0.4, 1.0a1, 1.0b1, 1.0rc1

Annual statistics:

- Active categories=api-docs=5, charts=17, code-exec-templating=17, foundation=24, git-info=7, html-css=12, integrations=6, links-refs=16, markdown=28, site-conversion=8, site-management=12, snippets-include=20, theming=60, Decision classes=candidate-governance=12, candidate-visual=6, current-stack=49, defer-heavy-export=7, evaluate-if-needed=53, foundation-watch=24, ignore-theme=26, ignore-unless-needed=55, Packages active this year=46, Release versions tracked this year=232

Catalog and decision context:

- Categories: charts=1, markdown=4, site-conversion=1, theming=1.
- Decisions: evaluate-if-needed=4, ignore-theme=1, ignore-unless-needed=2.

Representative records:

- Cluster: category `theming`, package `mkdocs-cluster`, decision `ignore-theme`.
- markdownmermaid: category `charts`, package `mkdocs-mermaid-plugin`, decision `ignore-unless-needed`.
- HEARTBEATS Flavored Markdown: category `markdown`, package `hbfm`, decision `evaluate-if-needed`.
- markdown-icons: category `markdown`, package `markdown-iconfonts`, decision `evaluate-if-needed`.
- MarkdownSuperscript: category `markdown`, package `MarkdownSuperscript`, decision `evaluate-if-needed`.
- MarkdownSubscript: category `markdown`, package `MarkdownSubscript`, decision `evaluate-if-needed`.
- helm: category `site-conversion`, package `mkdocs-helm`, decision `ignore-unless-needed`.

Month context:

- Annual context only for 2018. Use the source monthly file for deeper month detail if needed.

## Analyze

CP4CPP implications for 2018:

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
