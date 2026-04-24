# MkDocs Research Pack

This file is the reusable entry point for MkDocs research in this repository.
Detailed fragments live in `context/ai_research_mkdocs/`.

Current research date: 2026-04-20.

For the broad 2026 ecosystem pass, also read:

- `context/ai_research_mkdocs_2026.md`
- `context/ai_research_mkdocs_2026_catalog.md`
- `context/ai_research_mkdocs_2026_years.md`

For the month-by-month 2000-2025 ecosystem pass, also read:

- `context/ai_research_mkdocs_2000_2025_plan.md`
- `context/ai_research_mkdocs_2000_2025_monthly.md`
- `context/ai_research_mkdocs_2000_2025_data.md`

For feature enablement work, also read:

- `context/ai_mkdocs_feature_jobs.md`

## Reusable Prompt

Use this prompt when you want Codex to continue MkDocs research later:

```text
Read context/ai_research_mkdocs.md and the relevant fragments under
context/ai_research_mkdocs/.

Treat those files as the reusable MkDocs research base for this repo.
Refresh facts from primary sources when a package version, plugin behavior,
dependency requirement, or compatibility claim could have changed.

Then do the requested task with practical decisions for CP4CPP:
- prefer stable MkDocs and Material features over fragile plugin stacks
- keep plugins only when they solve a real authoring, learning, navigation,
  build, or maintenance problem
- separate required plugins from optional experiments
- check compatibility with Windows, MSYS Python, CI, Cloudflare Pages, and
  offline builds when relevant
- explain tradeoffs, risks, and safe config changes
- write results into context/ unless asked to patch project files
```

## Research Scope

This pack covers:

- the 306-entry official MkDocs Catalog as a broad 2026 ecosystem baseline
- PyPI release-month metadata from 2000 through 2025 for catalog and foundation
  packages
- MkDocs core configuration, plugin lifecycle, hooks, validation, nav, docs
  writing, build, and serve behavior
- Material for MkDocs theme features and built-in plugins
- Python-Markdown and PyMdown extensions used by this repo
- third-party MkDocs plugins currently enabled, commented, or installed by
  `run.py`
- plugin risks for CP4CPP: build speed, native dependencies, external services,
  privacy, offline use, and long-term maintenance

This pack is not a lockfile. Always re-check primary docs before changing
versions or enabling risky plugins.

## Repo Context

Current local files inspected:

- `mkdocs.yml`
- `requirements.txt`
- `run.py`
- `run.bat`
- `docs/wiki/setup/extensions/python-markdown.md`
- `docs/wiki/setup/extensions/python-markdown-extensions.md`

Current `requirements.txt` and `run.py` now describe the larger MkDocs stack,
including:

- `mkdocs>=1.6`
- `mkdocs-material`
- `pymdown-extensions`
- `mkdocs-material-extensions`
- `markdown-exec[ansi]`
- `markdown-callouts`
- `neoteroi-mkdocs`
- `mkdocstrings`
- `mkdocstrings-python`
- `mkdocs-gen-files`
- `mkdocs-git-revision-date-localized-plugin`
- `autolink-references-mkdocs-plugin`
- `mkdocs-exclude-search`
- `mkdocs-awesome-pages-plugin`
- `mkdocs-include-markdown-plugin`
- `mkdocs-macros-plugin`
- `mkdocs-material-mark-as-read`
- `mkdocs-minify-plugin`
- `mkdocs-meta-descriptions-plugin`
- `mkdocs-open-in-new-tab`
- `mkdocs-redirects`
- `mkdocs-autozip`
- `mkdocs-build-plantuml-plugin`
- `mkdocs-charts-plugin`
- `mkdocs-diagrams`
- `mkdocs-glightbox`
- `mkdocs-kroki-plugin`
- `mkdocs-markmap`
- `termage`

## Fragment Index

Core:

- `mkdocs_core.md`: MkDocs configuration, plugins, hooks, validation, nav.
- `mkdocs_material.md`: Material theme features and theme-level decisions.
- `mkdocs_material_plugins.md`: Material built-in plugins.
- `mkdocs_material_search.md`
- `mkdocs_material_offline.md`
- `mkdocs_material_optimize.md`
- `mkdocs_material_privacy.md`
- `mkdocs_material_blog.md`
- `mkdocs_material_tags.md`
- `mkdocs_material_social.md`
- `mkdocs_material_meta.md`
- `mkdocs_material_typeset.md`
- `mkdocs_material_group.md`
- `mkdocs_material_info.md`
- `mkdocs_material_projects.md`
- `mkdocs_material_extensions.md`
- `mkdocs_python_markdown_extensions.md`: Python-Markdown built-in extensions.
- `mkdocs_pymdown_extensions.md`: PyMdown extensions used by this repo.

Documentation generation:

- `mkdocs_mkdocstrings.md`
- `mkdocs_mkdocstrings_python.md`
- `mkdocs_mkdocs_gen_files.md`
- `mkdocs_mkdocs_autorefs.md`

Authoring and reusable content:

- `mkdocs_markdown_exec.md`
- `mkdocs_markdown_callouts.md`
- `mkdocs_neoteroi.md`
- `mkdocs_include_markdown.md`
- `mkdocs_macros.md`
- `mkdocs_mark_as_read.md`
- `mkdocs_table_reader.md`

Navigation, metadata, search, links:

- `mkdocs_git_revision_date_localized.md`
- `mkdocs_autolink_references.md`
- `mkdocs_htmlproofer.md`
- `mkdocs_exclude_search.md`
- `mkdocs_minify.md`
- `mkdocs_meta_descriptions.md`
- `mkdocs_awesome_pages.md`
- `mkdocs_awesome_nav.md`
- `mkdocs_literate_nav.md`
- `mkdocs_open_in_new_tab.md`
- `mkdocs_redirects.md`

Downloads, diagrams, visualization:

- `mkdocs_autozip.md`
- `mkdocs_build_plantuml.md`
- `mkdocs_charts.md`
- `mkdocs_diagrams.md`
- `mkdocs_glightbox.md`
- `mkdocs_kroki.md`
- `mkdocs_markmap.md`
- `mkdocs_termage.md`

Risky or optional candidates:

- `mkdocs_extra_sass.md`
- `mkdocs_encryptcontent.md`
- `mkdocs_optional_disabled_plugins.md`
- `mkdocs_add_teaser.md`
- `mkdocs_git_committers.md`
- `mkdocs_git_authors.md`
- `mkdocs_bibtex.md`
- `mkdocs_enumerate_headings.md`
- `mkdocs_rss.md`
- `mkdocs_pdf_export.md`
- `mkdocs_print_site.md`
- `mkdocs_with_pdf.md`
- `mkdocs_drawio_exporter.md`
- `mkdocs_mermaid2.md`
- `mkdocs_video.md`
- `mkdocs_mike.md`
- `mkdocs_static_i18n.md`
- `mkdocs_exclude_unused_files.md`
- `mkdocs_excluder_plugin.md`
- `mkdocs_linkcheck.md`
- `mkdocs_spellcheck.md`
- `mkdocs_code_validator.md`
- `mkdocs_codecheck.md`
- `mkdocs_llmstxt.md`
- `mkdocs_llms_source.md`
- `mkdocs_ask_ai.md`
- `mkdocs_swagger_ui_tag.md`
- `mkdocs_redoc_tag.md`

## Practical Plugin Tiers For CP4CPP

### Tier 0: Required Base

Keep these unless there is a concrete breakage:

- MkDocs core
- Material for MkDocs
- Material search
- Python-Markdown extensions needed for basic technical writing
- PyMdown `highlight`, `superfences`, `tabbed`, `details`, `snippets`,
  `arithmatex`, `tasklist`

Reason:

- these define the writing surface and reader experience
- they are widely used, documented, and aligned with Material

### Tier 1: Strong Fit

These are likely worth keeping if builds stay stable:

- `mkdocstrings` and `mkdocstrings-python`
- `mkdocs-gen-files`
- `mkdocs-autorefs`
- `markdown-exec`
- `include-markdown`
- `macros`
- `git-revision-date-localized`
- `redirects`
- `meta-descriptions`
- `htmlproofer` for CI or release checks

Reason:

- they support reusable docs, generated references, code-linked docs,
  maintainability, and link safety

### Tier 2: Useful But Needs Policy

Keep only with clear local rules:

- `neoteroi-mkdocs`
- `markdown-callouts`
- `mark-as-read`
- `exclude-search`
- `awesome-pages` or newer `awesome-nav`
- `open-in-new-tab`
- `minify`
- `autolink-references`
- `autozip`

Reason:

- useful for authoring and UX, but easy to overuse or duplicate Material
  features

### Tier 3: Visualization And Heavy Features

Enable per need, not by default everywhere:

- `build_plantuml`
- `charts`
- `diagrams`
- `glightbox`
- `kroki`
- `markmap`
- `termage`

Reason:

- good fit for CP4CPP `sim`, `tag`, and educational visuals
- some require external services, JS libraries, native tools, or heavy assets

### Tier 4: Disabled Or High Risk

Keep disabled until a strong reason exists:

- `extra-sass`
- `encryptcontent`
- PDF export plugins
- `with-pdf`
- `print-site`
- `mkdocs-video`
- `drawio-exporter`
- `mermaid2` if Kroki or custom Mermaid handling already covers the need
- `rss` until blog publishing is active

Reason:

- native dependencies, security expectations, browser issues, duplicated
  functionality, or weak need right now

## Current High-Risk Findings

### 1. `navigation.prune` conflicts with `navigation.expand`

Material documentation says pruning is not compatible with expansion because
expansion needs the complete nav tree. The current `mkdocs.yml` enables both.

Practical decision:

- for a large site, prefer `navigation.prune`
- for a small or early site, prefer `navigation.expand`
- do not keep both without testing actual rendered navigation

Source:

- https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/

### 2. `navigation.indexes` conflicts with `toc.integrate`

The current config has `navigation.indexes` enabled and `toc.integrate`
commented. That is good. Do not enable `toc.integrate` unless you disable
section index pages.

Source:

- https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/

### 3. Search Is Explicitly Required When Plugins Are Listed

MkDocs enables `search` by default only when no `plugins` section exists. Once a
`plugins` section exists, `search` must be listed explicitly.

Current config does this correctly.

Source:

- https://www.mkdocs.org/user-guide/configuration/#plugins

### 4. Native Dependencies Are The Main Build Risk

The config and old conversation already show problems around Sass and Cairo.

Risky areas:

- `extra-sass` because `libsass` can fail on MSYS Python
- Material social cards because Cairo can fail on Windows or minimal CI images
- PDF export plugins because WeasyPrint and rendering dependencies can be heavy
- PlantUML local rendering because Java and PlantUML must be installed

Practical decision:

- keep native-dependent plugins disabled by default
- enable them in CI only after testing the target image
- prefer pure Python or JS-only features for local authoring

### 5. External Services And Offline Builds Need Policy

Some plugins use remote services or CDN assets:

- PlantUML server
- Kroki server
- Vega/Vega-Lite CDNs
- MathJax CDN
- unpkg tablesort
- jsdelivr assets

Practical decision:

- use Material privacy plugin if self-hosting external assets matters
- exclude MathJax and other intentionally remote assets only with a clear reason
- for offline bundles, test with `OFFLINE=true`

### 6. PlantUML Config Looks Incorrect

The documented `build_plantuml.render` value is `server` or `local`. Current
config uses:

```yaml
render: 'http://127.0.0.1:8000/'
```

That looks like a server URL placed in the wrong key. The local server URL
belongs under `server`.

Practical decision:

- use `render: server`
- set `server: http://127.0.0.1:8000/` for a local PlantUML server
- keep `render: local` only when Java and PlantUML are installed everywhere

Source:

- https://pypi.org/project/mkdocs-build-plantuml-plugin/

### 7. GLightbox Duplicate `skip_classes`

Previous config declared `skip_classes` twice under `glightbox`. That was
consolidated on 2026-04-20 because duplicate YAML keys are ambiguous and may be
overwritten.

Practical decision:

```yaml
skip_classes:
  - custom-skip-class-name
  - skip-glightbox
```

Source:

- https://pypi.org/project/mkdocs-glightbox/

## Recommended Research Workflow

When adding or changing a plugin:

1. Read the plugin fragment in this research pack.
2. Open the primary source link and check current version, Python requirement,
   install name, plugin key, and breaking changes.
3. Check whether the feature duplicates something Material already provides.
4. Check whether it needs native dependencies, network access, browser JS, or
   nontrivial CI setup.
5. Add it to one tier: required, strong fit, policy-needed, heavy optional, or
   disabled.
6. Add a small example page under `docs/wiki/testing/` before using it in real
   docs.
7. Build locally.
8. Build in CI.
9. If it affects offline output, build with `OFFLINE=true`.
10. Document the decision in this research pack or a project config note.

## Primary Sources Used

Core:

- https://www.mkdocs.org/user-guide/configuration/
- https://www.mkdocs.org/user-guide/writing-your-docs/
- https://www.mkdocs.org/dev-guide/plugins/

Material for MkDocs:

- https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-site-search/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-a-blog/
- https://squidfunk.github.io/mkdocs-material/setup/ensuring-data-privacy/
- https://squidfunk.github.io/mkdocs-material/plugins/search/
- https://squidfunk.github.io/mkdocs-material/plugins/offline/
- https://squidfunk.github.io/mkdocs-material/plugins/optimize/
- https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- https://squidfunk.github.io/mkdocs-material/plugins/tags/
- https://squidfunk.github.io/mkdocs-material/plugins/blog/
- https://squidfunk.github.io/mkdocs-material/plugins/meta/
- https://squidfunk.github.io/mkdocs-material/plugins/typeset/
- https://squidfunk.github.io/mkdocs-material/plugins/social/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-social-cards/

Markdown:

- https://python-markdown.github.io/extensions/
- https://facelessuser.github.io/pymdown-extensions/
- https://squidfunk.github.io/mkdocs-material/setup/extensions/

Third-party plugins:

- https://mkdocstrings.github.io/
- https://mkdocstrings.github.io/python/
- https://mkdocstrings.github.io/autorefs/
- https://oprypin.github.io/mkdocs-gen-files/
- https://pawamoy.github.io/markdown-exec/
- https://www.neoteroi.dev/mkdocs-plugins/
- https://pypi.org/project/markdown-callouts/
- https://pypi.org/project/mkdocs-include-markdown-plugin/
- https://mkdocs-macros-plugin.readthedocs.io/en/latest/
- https://timvink.github.io/mkdocs-table-reader-plugin/
- https://timvink.github.io/mkdocs-git-revision-date-localized-plugin/
- https://pypi.org/project/autolink-references-mkdocs-plugin/
- https://pypi.org/project/mkdocs-htmlproofer-plugin/
- https://pypi.org/project/mkdocs-exclude-search/
- https://pypi.org/project/mkdocs-minify-plugin/
- https://pypi.org/project/mkdocs-meta-descriptions-plugin/
- https://pypi.org/project/mkdocs-add-teaser/
- https://lukasgeiter.github.io/mkdocs-awesome-nav
- https://pypi.org/project/mkdocs-literate-nav/
- https://pypi.org/project/mkdocs-open-in-new-tab/
- https://pypi.org/project/mkdocs-redirects/
- https://pypi.org/project/mkdocs-autozip/
- https://pypi.org/project/mkdocs-build-plantuml-plugin/
- https://timvink.github.io/mkdocs-charts-plugin/
- https://pypi.org/project/mkdocs-diagrams/
- https://pypi.org/project/mkdocs-glightbox/
- https://pypi.org/project/mkdocs-kroki-plugin/
- https://pypi.org/project/mkdocs-markmap/
- https://pypi.org/project/termage/
- https://pypi.org/project/mkdocs-encryptcontent-plugin/
- https://pypi.org/project/mkdocs-extra-sass-plugin/
- https://pypi.org/project/mkdocs-material-mark-as-read/
- https://pypi.org/project/mkdocs-git-committers-plugin-2/
- https://pypi.org/project/mkdocs-git-authors-plugin/
- https://pypi.org/project/mkdocs-bibtex/
- https://pypi.org/project/mkdocs-enumerate-headings-plugin/
- https://pypi.org/project/mkdocs-rss-plugin/
- https://zhaoterryy.github.io/mkdocs-pdf-export-plugin/
- https://timvink.github.io/mkdocs-print-site-plugin/index.html
- https://pypi.org/project/mkdocs-with-pdf/
- https://pypi.org/project/mkdocs-drawio-exporter/
- https://pypi.org/project/mkdocs-mermaid2-plugin/
- https://pypi.org/project/mkdocs-video/
- https://pypi.org/project/mike/
- https://pypi.org/project/mkdocs-static-i18n/
- https://pypi.org/project/mkdocs-exclude-unused-files/
- https://pypi.org/project/mkdocs-excluder-plugin/
- https://pypi.org/project/mkdocs-linkcheck/
- https://pypi.org/project/mkdocs-llmstxt/
- https://pypi.org/project/mkdocs-ask-ai/
