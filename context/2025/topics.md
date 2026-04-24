# CP4CPP Context 2025 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2025. Use it to decide what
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

- Risonia [ignore-theme]
- Torillic [ignore-theme]
- mkdocs-curriculum-vitae [ignore-theme]
- MkApi [ignore-unless-needed]
- mkdocs-click [ignore-unless-needed]
- MkDocsOAD [present-or-researched]
- mkdoxy [ignore-unless-needed]
- mkdocstrings-crystal [ignore-unless-needed]
- mkdocs-pipeline-visualizer [ignore-unless-needed]
- mkdocs-material-adr [ignore-unless-needed]
- mkdocs-autoapi [ignore-unless-needed]
- mkdocs-api-autonav [ignore-unless-needed]
- mkdocs-azure-pipelines [ignore-unless-needed]
- mkdocs-apidescribed-plugin [ignore-unless-needed]
- Publisher for MkDocs - blog [ignore-unless-needed]
- charts [present-or-researched]
- drawio-exporter [present-or-researched]
- mermaid2 [present-or-researched]
- docutools [ignore-unless-needed]
- MkDocs GLightbox [present-or-researched]
- panzoom [candidate-visual]
- oEmbedPy [ignore-unless-needed]
- mkdocs-bpmn-js [ignore-unless-needed]
- macros [present-or-researched]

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

- api-docs=11, blogging=1, charts=8, code-exec-templating=8, git-info=3, html-css=4, integrations=4, links-refs=4, markdown=4, nav-pages=8, quality=2, search-toc=1, site-conversion=2, site-management=5, snippets-include=1, theming=3.

Decision counts:

- candidate-ai-docs=2, candidate-governance=7, candidate-navigation=1, candidate-visual=1, evaluate-if-needed=7, ignore-theme=3, ignore-unless-needed=34, present-or-researched=14.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
