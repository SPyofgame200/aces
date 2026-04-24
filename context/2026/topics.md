# CP4CPP Context 2026 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2026. Use it to decide what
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

- Material for MkDocs [present-or-researched]
- KPN for MkDocs [ignore-theme]
- Zettelkasten [ignore-theme]
- Simple Blog [ignore-theme]
- Terminal for MkDocs [ignore-theme]
- Dracula [ignore-theme]
- Shadcn [ignore-theme]
- mkdocstrings [present-or-researched]
- mkdocs-typer2 [ignore-unless-needed]
- mkdocstrings-python [present-or-researched]
- mkdocstrings-matlab [ignore-unless-needed]
- rss [present-or-researched]
- build-plantuml [present-or-researched]
- kroki [present-or-researched]
- plantuml-markdown [ignore-unless-needed]
- mkdocs-d2-plugin [candidate-visual]
- badges [ignore-unless-needed]
- Interactive Graph [ignore-unless-needed]
- gen-files [present-or-researched]
- mkdocs-jupyter [ignore-unless-needed]
- Termynal [ignore-unless-needed]
- placeholder [ignore-unless-needed]
- mkdocs-data-plugin [ignore-unless-needed]
- recently-updated [ignore-unless-needed]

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

- api-docs=4, blogging=1, charts=6, code-exec-templating=5, git-info=3, html-css=2, i18n-l10n=1, integrations=4, links-refs=7, markdown=1, nav-pages=4, quality=2, site-management=5, snippets-include=2, theming=7.

Decision counts:

- candidate-ai-docs=1, candidate-governance=6, candidate-navigation=2, candidate-visual=1, evaluate-if-needed=5, ignore-theme=6, ignore-unless-needed=16, present-or-researched=17.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
