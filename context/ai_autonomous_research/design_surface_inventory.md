# Design Surface Inventory

Created: 2026-04-20.

Research question:

- While the user works on website design, what local MkDocs and Material surfaces should Codex research next so future design decisions become safer and faster?

Local files inspected:

- yml/setting_requirement.yml.
- yml/setting_theme.yml.
- yml/css.yml.
- yml/js.yml.
- docs/assets.

Primary sources:

- Material setup overview: https://squidfunk.github.io/mkdocs-material/setup/
- Material colors: https://squidfunk.github.io/mkdocs-material/setup/changing-the-colors/
- Material navigation: https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/
- Material search: https://squidfunk.github.io/mkdocs-material/setup/setting-up-site-search/
- Material privacy setup: https://squidfunk.github.io/mkdocs-material/setup/ensuring-data-privacy/
- Material plugins overview: https://squidfunk.github.io/mkdocs-material/plugins/
- Material offline plugin: https://squidfunk.github.io/mkdocs-material/plugins/offline/
- Material optimize plugin: https://squidfunk.github.io/mkdocs-material/plugins/optimize/
- Material privacy plugin: https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- Material tags plugin: https://squidfunk.github.io/mkdocs-material/plugins/tags/

Local design surface:

- Theme is Material with custom overrides from .overrides.
- Active theme features include navigation tabs, sections, expand, path, prune, indexes, tracking, tooltips, footer, top, table of contents follow, search highlight, search suggest, search share, announce dismiss, linked content tabs, tooltips, and code copy, select, and annotate.
- Commented theme features include instant navigation, sticky tabs, integrated table of contents, hidden header, edit action, and source view action.
- Palette config contains light, slate, and acesnight schemes, with other schemes preserved as commented design options.
- Extra CSS includes Neoteroi, custom progress and tooltip styles, a large ACES style family, and many custom admonition styles.
- Extra JavaScript includes remote tablesort, d3, jquery, MathJax, polyfill, Vega, Vega-Lite, Vega Embed, plus local tippy, scrollbar, progress bar, and ACES interaction scripts.
- docs/assets contains custom hooks, generators, icons, animations, fonts, JavaScript, CSS, JSON, and admonition assets.

Source-backed facts:

- Material supports color palettes and custom schemes through theme palette config plus CSS custom properties.
- Material navigation features can create tabs, sections, breadcrumbs, instant loading, previews, footer navigation, and keyboard navigation.
- Material instant navigation and previews require a valid site_url because they use the generated sitemap.
- Material search is client-side, built in, and should be explicitly listed when other plugins are configured.
- Material privacy support can download external scripts, style sheets, images, and fonts into the built site and rewrite references.
- Material offline support is designed for distributing the built site directory as a downloadable archive that can be viewed from local files.
- Material optimize support scans docs media, caches optimized results, and uses media optimization dependencies.
- Material tags support page metadata, allowed tag lists, and inline tag listings for large documentation.

Design implications for ESACVN:

- Current design power is high because Material features and custom ACES assets both shape the interface.
- Current maintenance cost is also high because many visual behaviors are custom JavaScript and CSS rather than theme config alone.
- The remote JavaScript list creates a strong research need for privacy, offline mode, and release build policy.
- The palette system needs a decision matrix because existing schemes mix Material palettes with custom named schemes.
- Search and navigation deserve early focus because ESACVN is an archive and old content needs durable discovery.
- Tags and metadata deserve research after navigation because uncontrolled tags could weaken structure.

Immediate risks:

- navigation.prune and navigation.expand together need explicit testing because one feature reduces loaded navigation while the other expands navigation.
- Remote dependencies in yml/js.yml conflict with offline and privacy goals until a build-mode policy exists.
- Custom JavaScript may need rebinding if instant navigation is enabled later.
- Large custom CSS families can make visual changes hard to reason about unless ownership is documented.
- Multiple diagram and visualization paths can create duplicate roles and build risk.

Initial decisions:

- Keep current config unchanged during research.
- Build a website design matrix next.
- Treat privacy, offline, and optimize as release-mode research rather than default local authoring changes.
- Treat custom CSS and JavaScript as first-class design assets with ownership, tests, and retirement paths.
- Prefer Material built-ins for future design behavior when they satisfy the same user-facing need.

Follow-up jobs added:

- AUR-P0-002: Build the website design research matrix.
- AUR-P0-003: Build the external asset and privacy map.
- AUR-P0-004: Build the MkDocs feature mode plan.
- AUR-P0-005: Build the archive navigation and search audit.
- AUR-P1-005: Custom CSS ownership map.

Next output:

- context/ai_autonomous_research/design_matrix.md.
