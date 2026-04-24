# CP4CPP Context 2023 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2023. Use it to decide what
future research should become a CP4CPP task.

## Research

Topic variants:

- Core docs stack: MkDocs, Material, Python-Markdown, PyMdown, mkdocstrings.
- Navigation: Material nav features, awesome-nav, literate-nav, section-index, breadcrumbs, redirects.
- Content reuse: include-markdown, gen-files, macros, snippets, same-dir, codeinclude.
- Quality: HTML proofing, spellcheck, required front matter, unused files, code validation.
- Visual learning: PlantUML, Kroki, D2, Mermaid, Markmap, charts, GLightbox, panzoom.
- Publishing: RSS, blog, social cards, meta descriptions, offline bundles, privacy plugin.
- AI and distribution: llms.txt, copy-to-llm, MCP, AI summary, content export.
- Versioning and migration: mike, static i18n, MkDocs 2.0, Zensical compatibility.
- Security and rejection: encryptcontent, remote services, arbitrary code execution, credential-like URLs.

Year-specific records:

- Nature [ignore-theme]
- Bootstrap [ignore-theme]
- mkdocs-typer [ignore-unless-needed]
- newsletter [ignore-unless-needed]
- mkdocs-blogging-plugin [ignore-unless-needed]
- MkDocs Video [ignore-unless-needed]
- MkDocs Graphviz [ignore-unless-needed]
- import-statement [ignore-unless-needed]
- plotly charts [ignore-unless-needed]
- mkdocs-resize-images [candidate-visual]
- image-formatter-plugin [ignore-unless-needed]
- thumbnails [ignore-unless-needed]
- mknotebooks [ignore-unless-needed]
- mkjsfiddle [ignore-unless-needed]
- git-committers [present-or-researched]
- Github-Links [ignore-unless-needed]
- Github Releaase Changelog [ignore-unless-needed]
- Autolink References [present-or-researched]
- autolinks [evaluate-if-needed]
- roamlinks [evaluate-if-needed]
- unused-files [evaluate-if-needed]
- YAML metadata [evaluate-if-needed]
- markdown_sub_sup [evaluate-if-needed]
- markdown-emdash [evaluate-if-needed]

## Analyze

Topic connections to CP4CPP navs:

| Topic | CP4CPP Connection | Decision Pressure |
| --- | --- | --- |
| Core docs stack | All navs | Keep stable and pinned. |
| Navigation | `doc`, `edu`, `tag` | Prefer one coherent navigation strategy. |
| Content reuse | `doc`, `edu`, `fun` | Use only when reuse remains inspectable. |
| Quality | All navs | Add checks before content volume grows. |
| Visual learning | `sim`, `edu`, `doc` | Use only when state or structure becomes clearer. |
| Publishing | `identity`, `influence` | Add after real publishing workflow exists. |
| AI distribution | `doc`, `tag`, `yps` | Require privacy and attribution policy. |
| Versioning | All navs | Needed if CP4CPP publishes stable releases. |
| Migration | All navs | Pin, test, compare, then decide. |
| Security | All navs | Reject features that hide risk or secrets. |

Category counts:

- api-docs=1, blogging=2, charts=7, code-exec-templating=2, git-info=3, links-refs=4, markdown=3, nav-pages=1, search-toc=2, site-management=2, snippets-include=1, theming=2.

Decision counts:

- candidate-governance=2, candidate-visual=1, evaluate-if-needed=7, ignore-theme=2, ignore-unless-needed=15, present-or-researched=3.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
