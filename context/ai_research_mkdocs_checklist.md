# MkDocs Research Checklist

Current research date: 2026-04-20.

## Improved Reusable Prompt

Use this prompt when asking Codex to continue MkDocs research for CP4CPP:

```text
Read context/ai_research_mkdocs.md, context/ai_research_mkdocs_checklist.md,
and the relevant fragments under context/ai_research_mkdocs/.

Treat those files as the current MkDocs research base for this repository.
Before changing any recommendation, check the current project files and refresh
facts from primary sources: official docs, PyPI pages, or project repositories.

Use this decision rule:
+ means the item is already part of the current project context, because it is
  enabled, installed by setup, commented in config, or already represented in
  the existing research pack.
- means the item is not in the project files yet, but is a curated candidate
  worth considering for CP4CPP.

Keep recommendations practical:
- prefer Material and MkDocs built-ins over fragile third-party plugins
- keep plugins only when they solve a real writing, learning, navigation,
  build, distribution, or maintenance problem
- separate enabled, installed, commented, candidate, and rejected items
- check Windows, CI, Cloudflare Pages, external services, offline builds, and
  native dependencies when relevant
- never copy credential-like URLs or secrets from project comments
- write new research under context/ unless explicitly asked to patch config
```

## Legend

+ `[enabled]` - active in `mkdocs.yml` or active as a Markdown extension.
+ `[installed]` - installed by setup scripts or requirements but not necessarily enabled.
+ `[commented]` - present in local config comments but not active.
+ `[disabled]` - intentionally inactive or only enabled behind an environment flag.
+ `[candidate]` - not present in project files yet, but relevant enough to track.
+ `[reject]` - not recommended for CP4CPP unless requirements change.

## Already In This Project Context

+ MkDocs core `[enabled]` - base static-site system; keep current validation and build behavior documented. Fragment: `mkdocs_core.md`.
+ Material for MkDocs `[enabled]` - main theme and UX layer; trim risky features after content stabilizes. Fragment: `mkdocs_material.md`.
+ Material search `[enabled]` - required once `plugins:` is explicit; keep for large wiki discovery. Fragment: `mkdocs_material_search.md`.
+ Material offline `[enabled]` - env-gated offline support for downloadable site bundles. Fragment: `mkdocs_material_offline.md`.
+ Material optimize `[enabled]` - env-gated but actual optimization is currently off. Fragment: `mkdocs_material_optimize.md`.
+ Material privacy `[enabled]` - useful for self-hosting external assets; keep exclusions intentional. Fragment: `mkdocs_material_privacy.md`.
+ Material blog `[enabled]` - useful once project notes and release posts are real. Fragment: `mkdocs_material_blog.md`.
+ Material tags `[enabled]` - enabled with a controlled taxonomy and public tags index. Fragment: `mkdocs_material_tags.md`.
+ Material social cards `[commented]` - blocked by native imaging dependency risk for now. Fragment: `mkdocs_material_social.md`.
+ Material meta `[enabled]` - keep for section-wide metadata through `.meta.yml`. Fragment: `mkdocs_material_meta.md`.
+ Material typeset `[enabled]` - keep for enriched titles and headings. Fragment: `mkdocs_material_typeset.md`.
+ Material extensions `[installed]` - supports icon and emoji integrations used by the theme stack. Fragment: `mkdocs_material_extensions.md`.
+ Python-Markdown extensions `[enabled]` - required writing base for tables, footnotes, TOC, admonitions, and HTML-in-Markdown. Fragment: `mkdocs_python_markdown_extensions.md`.
+ PyMdown Extensions `[enabled]` - main technical-writing layer for code, tabs, snippets, math, tasks, and custom fences. Fragment: `mkdocs_pymdown_extensions.md`.
+ mkdocstrings `[enabled]` - keep for generated API/reference docs when source APIs exist. Fragment: `mkdocs_mkdocstrings.md`.
+ mkdocstrings-python `[installed]` - required Python handler for mkdocstrings. Fragment: `mkdocs_mkdocstrings_python.md`.
+ mkdocs-gen-files `[enabled]` - keep for generated pages, but generated output needs clear ownership. Fragment: `mkdocs_mkdocs_gen_files.md`.
+ mkdocs-autorefs `[enabled]` - useful for cross-page heading references. Fragment: `mkdocs_mkdocs_autorefs.md`.
+ markdown-exec `[enabled]` - powerful for executable examples; keep trusted only. Fragment: `mkdocs_markdown_exec.md`.
+ markdown-callouts `[enabled]` - keep if callout syntax remains consistent with Material admonitions. Fragment: `mkdocs_markdown_callouts.md`.
+ Neoteroi `[enabled]` - useful for cards, timelines, spantables, and project pages. Fragment: `mkdocs_neoteroi.md`.
+ include-markdown `[enabled]` - strong fit for reusable content, but inclusion paths need discipline. Fragment: `mkdocs_include_markdown.md`.
+ macros `[enabled]` - useful but risky if templates hide too much authoring logic. Fragment: `mkdocs_macros.md`.
+ mark-as-read `[enabled]` - good fit for long-term learning pages under `/wiki/`. Fragment: `mkdocs_mark_as_read.md`.
+ table-reader `[commented]` - useful for generated tables later, but pandas dependency is heavy. Fragment: `mkdocs_table_reader.md`.
+ git-revision-date-localized `[enabled]` - CI-gated freshness metadata. Fragment: `mkdocs_git_revision_date_localized.md`.
+ git-committers `[commented]` - wait for public repository and contributor policy. Fragment: `mkdocs_git_committers.md`.
+ git-authors `[commented]` - local Git author credit, but privacy policy needed. Fragment: `mkdocs_git_authors.md`.
+ autolink-references `[enabled]` - current prefix pattern likely needs correction. Fragment: `mkdocs_autolink_references.md`.
+ htmlproofer `[commented]` - useful for release checks, but MkDocs 1.6 covers some validation. Fragment: `mkdocs_htmlproofer.md`.
+ bibtex `[commented]` - keep disabled until real academic citation workflow exists. Fragment: `mkdocs_bibtex.md`.
+ encryptcontent `[commented]` - static browser-side protection is not real access control. Fragment: `mkdocs_encryptcontent.md`.
+ enumerate-headings `[commented]` - useful for reports, too noisy for the main wiki. Fragment: `mkdocs_enumerate_headings.md`.
+ exclude-search `[enabled]` - keep for excluding testing pages from search. Fragment: `mkdocs_exclude_search.md`.
+ rss `[commented]` - enable only when blog publishing is active. Fragment: `mkdocs_rss.md`.
+ meta-descriptions `[enabled]` - useful SEO fallback, overlaps with add-teaser. Fragment: `mkdocs_meta_descriptions.md`.
+ mkdocs-add-teaser `[commented]` - likely redundant with meta-descriptions. Fragment: `mkdocs_add_teaser.md`.
+ awesome-pages `[enabled]` - current navigation helper, but successor should be evaluated. Fragment: `mkdocs_awesome_pages.md`.
+ literate-nav `[commented]` - useful alternative for Markdown-owned nav. Fragment: `mkdocs_literate_nav.md`.
+ open-in-new-tab `[enabled]` - convenience plugin, but external-link policy should stay explicit. Fragment: `mkdocs_open_in_new_tab.md`.
+ redirects `[enabled]` - keep for rename safety and long-term links. Fragment: `mkdocs_redirects.md`.
+ autozip `[enabled]` - keep only if offline/source bundles are a real goal. Fragment: `mkdocs_autozip.md`.
+ pdf-export `[commented]` - heavy WeasyPrint path; keep disabled. Fragment: `mkdocs_pdf_export.md`.
+ print-site `[commented]` - useful later for curated book-like exports. Fragment: `mkdocs_print_site.md`.
+ with-pdf `[commented]` - old WeasyPrint-based single-PDF path; keep disabled. Fragment: `mkdocs_with_pdf.md`.
+ build-plantuml `[enabled]` - likely has incorrect `render` value; fix before relying on it. Fragment: `mkdocs_build_plantuml.md`.
+ charts `[enabled]` - useful for benchmark and report pages. Fragment: `mkdocs_charts.md`.
+ diagrams `[enabled]` - executes Python diagram files; trusted source only. Fragment: `mkdocs_diagrams.md`.
+ drawio-exporter `[commented]` - archived and desktop-dependent. Fragment: `mkdocs_drawio_exporter.md`.
+ glightbox `[enabled]` - good for diagrams; duplicate `skip_classes` was consolidated in the 2026-04-20 integration pass. Fragment: `mkdocs_glightbox.md`.
+ kroki `[enabled]` - useful but remote rendering needs policy. Fragment: `mkdocs_kroki.md`.
+ markmap `[enabled]` - use only for overview maps. Fragment: `mkdocs_markmap.md`.
+ mermaid2 `[commented]` - keep disabled while custom Mermaid and Kroki exist. Fragment: `mkdocs_mermaid2.md`.
+ mkdocs-video `[commented]` - local notes already report compatibility problems. Fragment: `mkdocs_video.md`.
+ termage `[enabled]` - useful only for CLI docs. Fragment: `mkdocs_termage.md`.
+ extra-sass `[disabled]` - optional setup tries it, but LibSass risk is real. Fragment: `mkdocs_extra_sass.md`.
+ minify `[enabled]` - useful for production, but watch build debugging. Fragment: `mkdocs_minify.md`.

## Curated Missing Candidates

- awesome-nav `[candidate]` - successor to awesome-pages; evaluate before adding more nav rules. Fragment: `mkdocs_awesome_nav.md`.
- mike `[candidate]` - useful only if CP4CPP needs versioned docs releases. Fragment: `mkdocs_mike.md`.
- mkdocs-static-i18n `[candidate]` - consider when English and Vietnamese content are both maintained. Fragment: `mkdocs_static_i18n.md`.
- mkdocs-exclude-unused-files `[candidate]` - useful in CI for image/media cleanup after content grows. Fragment: `mkdocs_exclude_unused_files.md`.
- mkdocs-excluder-plugin `[candidate]` - consider only if core `exclude_docs` is not enough. Fragment: `mkdocs_excluder_plugin.md`.
- mkdocs-linkcheck `[candidate]` - CLI link checker, but existing htmlproofer and MkDocs validation may be enough. Fragment: `mkdocs_linkcheck.md`.
- mkdocs-spellcheck `[candidate]` - release-only spelling check after CP4CPP has a dictionary. Fragment: `mkdocs_spellcheck.md`.
- mkdocs-code-validator `[candidate]` - CI-only code block validation after code-example rules exist. Fragment: `mkdocs_code_validator.md`.
- mkdocs-codecheck `[reject]` - old external code-sample checker; prefer project-owned C++ checks later. Fragment: `mkdocs_codecheck.md`.
- mkdocs-llmstxt `[candidate]` - useful for clean LLM-facing docs distribution after content structure stabilizes. Fragment: `mkdocs_llmstxt.md`.
- mkdocs-llms-source `[candidate]` - source-first LLM output; compare against mkdocs-llmstxt before enabling. Fragment: `mkdocs_llms_source.md`.
- mkdocs-ask-ai `[reject]` - too much reader-facing LLM UI for current CP4CPP needs. Fragment: `mkdocs_ask_ai.md`.
- Material group `[candidate]` - useful for local, CI, release, offline, and lab build modes. Fragment: `mkdocs_material_group.md`.
- Material info `[candidate]` - useful only for debug reproduction archives, not production builds. Fragment: `mkdocs_material_info.md`.
- Material projects `[reject]` - deprecated by Material docs; avoid unless multi-project needs become unavoidable. Fragment: `mkdocs_material_projects.md`.
- mkdocs-swagger-ui-tag `[candidate]` - useful only if CP4CPP has OpenAPI specs for tools or generators. Fragment: `mkdocs_swagger_ui_tag.md`.
- mkdocs-redoc-tag `[candidate]` - read-only OpenAPI reference alternative; compare against Swagger UI. Fragment: `mkdocs_redoc_tag.md`.

## Security Cleanup Note

+ Project config comments previously contained a credential-like example value.
  It has been replaced with a generic placeholder in the 2026-04-20 integration
  pass. Keep future examples environment-driven.
