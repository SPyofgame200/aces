# Website Design Research Matrix

Created: 2026-04-20.

Research question:

- Which design decisions should ESACVN keep, test, simplify, or defer while the user works on website design?

Local files inspected:

- .overrides/partials/palette.html.
- .overrides/partials/header.html.
- .overrides/partials/content.html.
- .overrides/main.html.
- docs/assets/styles/aces.css.
- docs/assets/styles/aces-fonts.css.
- docs/assets/styles/aces-focusify.css.
- docs/assets/styles/aces-cursorify.css.
- docs/assets/styles/aces-footer-bubble.css.
- docs/assets/javascripts/aces.js.
- docs/assets/javascripts/aces-palettify.js.
- docs/assets/javascripts/aces-focusify.js.
- docs/assets/javascripts/aces-cursorify.js.
- docs/assets/javascripts/aces-footer-bubble.js.

Primary sources:

- Material colors: https://squidfunk.github.io/mkdocs-material/setup/changing-the-colors/
- Material navigation: https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/
- Material search: https://squidfunk.github.io/mkdocs-material/setup/setting-up-site-search/
- Material privacy setup: https://squidfunk.github.io/mkdocs-material/setup/ensuring-data-privacy/
- Material offline plugin: https://squidfunk.github.io/mkdocs-material/plugins/offline/
- Material optimize plugin: https://squidfunk.github.io/mkdocs-material/plugins/optimize/
- Material privacy plugin: https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- Material tags plugin: https://squidfunk.github.io/mkdocs-material/plugins/tags/

Decision labels:

- KEEP: useful with current evidence.
- TEST: useful but needs a lab page or build check.
- SIMPLIFY: useful idea with current implementation risk.
- DEFER: useful later after structure or content stabilizes.
- REJECT: poor fit for ESACVN research phase.

Matrix:

| Area | Current local state | Source-backed context | ESACVN decision | Reason |
| --- | --- | --- | --- | --- |
| Color schemes | light, slate, acesnight active, other schemes commented | Material supports palette lists, custom schemes, and CSS variables | TEST | The site already has custom schemes, so contrast and consistency should be verified before more palette work |
| Header | Custom header override adds focusify, palettify, search, repository slot, and cursor focus elements | Material header supports palette, search, tabs, repository, and navigation feature flags | TEST | Header is central to design, but custom elements need accessibility and mobile checks |
| Palette toggle | Custom palette partial is copied from Material and wrapped by palettify | Material palette toggle needs valid icons and accessible names | KEEP | Local override preserves Material data attributes and can support custom visual placement |
| Search | Material search features are enabled and header override includes search when plugin exists | Material search is client-side and suited to large docs | KEEP | Archive discovery depends on search quality |
| Navigation tabs | navigation.tabs, sections, expand, path, prune, indexes, tracking, footer, top active | Material navigation has many independent feature flags | TEST | Current feature mix is powerful, but prune plus expand needs real output inspection |
| Instant navigation | Commented in config | Material instant loading improves large sites and requires site_url | DEFER | Current custom JavaScript uses direct DOM setup and should be lifecycle-tested first |
| Code blocks | copy, select, annotate active | Material supports code features through theme features and extensions | KEEP | CP4CPP archive and README support benefit from strong code ergonomics |
| Tags and metadata | Content override includes tags partial if Material tags plugin is active | Material tags can use page metadata, allowed tags, and listings | DEFER | A taxonomy plan should come before public tag rollout |
| Social metadata | main.html sets description and Open Graph metadata | Material has social card support and setup guidance | SIMPLIFY | Current og:image placeholder needs a proper asset or policy before public polish |
| Typography | Roboto and Roboto Mono in config, Virgil local font for glightbox | Material supports Google Fonts and local assets through privacy/offline strategies | TEST | Font choice affects readability and privacy, so local font policy belongs in asset map |
| Custom layout width | aces.css sets .md-grid max-width to initial | Material layout is responsive by default | TEST | Full-width layout may help dense docs but needs mobile and wide desktop checks |
| Focus mode | focusify button and tooltip exist, JavaScript toggles icon only | Material has content hiding and navigation controls, but this feature is custom | SIMPLIFY | The current button appears visual-only until a real focus behavior is defined |
| Cursor effects | cursorify custom CSS and JavaScript create arrow, focus pulse, and trail behavior | Material navigation has keyboard shortcuts; cursor effects are outside theme core | TEST | Visual personality is useful only if motion, pointer, and accessibility checks pass |
| Footer bubble | Custom bubble effect responds to mouse and footer visibility | Material footer navigation exists through theme features | DEFER | Decorative motion should wait until performance and reduced-motion behavior are verified |
| Remote scripts | yml/js.yml loads several third-party scripts | Material privacy plugin can self-host external assets in build output | TEST | Release mode needs a privacy map before adding or removing visual libraries |
| Offline archive | Offline and optimize plugins are relevant to archive distribution | Material offline supports file-system viewing and optimize reduces media size | TEST | ESACVN archive target makes offline output valuable, but external assets must be mapped first |

Key findings:

- The strongest design foundation is Material plus a large custom ACES layer.
- The highest-risk design surface is custom JavaScript that binds directly to current DOM structure.
- The best next research target is external assets because privacy, offline output, build modes, fonts, and diagram libraries all depend on it.
- The second best target is custom CSS ownership because large style families make future visual decisions hard.
- The safest future implementation path is lab-first: one test page per major design behavior before production usage grows.

Practical design guidance for the user:

- Treat search and navigation as core design surfaces.
- Stabilize one readable light scheme and one readable dark scheme before adding more palette ideas.
- Keep code block ergonomics visible because this archive is code-heavy.
- Keep header experiments small because the header override touches search, palette, focus controls, and cursor effects at once.
- Prefer theme-supported behavior for core navigation and use custom ACES effects for distinctive personality only after checks.

Rejected branches for now:

- Full instant navigation rollout: custom JavaScript compatibility is unverified.
- Public tag rollout: taxonomy rules are still pending.
- Site-wide decorative motion expansion: performance and reduced-motion behavior need audit.
- Full PDF or offline bundle design changes: external asset map should happen first.

Follow-up jobs created:

- AUR-P0-003: Build the external asset and privacy map.
- AUR-P1-006: Instant navigation compatibility study.
- AUR-P1-007: Palette and accessibility audit.
- AUR-P1-008: Override template responsibility map.

Next job:

- context/ai_autonomous_research/external_asset_privacy_map.md.
