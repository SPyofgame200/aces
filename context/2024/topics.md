# CP4CPP Context 2024 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2024. Use it to decide what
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

- SWAN [ignore-theme]
- Lantana [ignore-theme]
- Landing [ignore-theme]
- mkdocs-typedoc [ignore-unless-needed]
- mkdocstrings-vba [ignore-unless-needed]
- mkdocs_puml [ignore-unless-needed]
- table-reader [present-or-researched]
- Markdown aafigure [ignore-unless-needed]
- inline-svg [candidate-visual]
- svgbob extension for Python Markdown [candidate-visual]
- markdownextradata [ignore-unless-needed]
- mkdocs_safe_text [ignore-unless-needed]
- minify [present-or-researched]
- mkdocs-link-embeds [ignore-unless-needed]
- mkdocs-ai-summary [ignore-unless-needed]
- mkdocs-render-swagger-plugin [ignore-unless-needed]
- Vercel Password Protection [reject-security-model]
- ArgRef [evaluate-if-needed]
- mkdocs-issues-plugin [evaluate-if-needed]
- mkdocs-open-in-new-tab [present-or-researched]
- markdown-callouts [present-or-researched]
- markdown-katex [evaluate-if-needed]
- mkdocs-gallery [ignore-unless-needed]
- file-filter [ignore-unless-needed]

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

- api-docs=2, charts=5, code-exec-templating=1, html-css=4, integrations=2, links-refs=3, markdown=2, nav-pages=3, search-toc=1, site-conversion=1, site-management=3, snippets-include=2, theming=3.

Decision counts:

- candidate-governance=3, candidate-visual=2, defer-heavy-export=1, evaluate-if-needed=5, ignore-theme=3, ignore-unless-needed=13, present-or-researched=4, reject-security-model=1.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
