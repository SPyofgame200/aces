# AI Autonomous Research Jobs

Created: 2026-04-20.

Status labels:

- TODO: ready for work.
- DOING: active next job.
- DONE: completed and verified.
- HOLD: waiting for user decision or implementation permission.

Selection rule:

- Pick the first DOING job.
- If none exists, pick the first TODO job with the lowest priority number.
- Stay within ESACVN website, MkDocs, archive, README, Cloudflare, and content-maintenance research unless the user names another track.

P0 jobs:

### AUR-P0-001: Inventory the design-facing MkDocs surface

Status: DONE.

Output:

- context/ai_autonomous_research/design_surface_inventory.md.

Goal:

- Map local theme features, palettes, extra CSS, extra JavaScript, and assets that affect website design.

Completion:

- Completed on 2026-04-20.
- Verified local files: yml/setting_requirement.yml, yml/setting_theme.yml, yml/css.yml, yml/js.yml, docs/assets.
- Verified source families: Material color, navigation, search, privacy, offline, optimize, tags.

### AUR-P0-002: Build the website design research matrix

Status: DONE.

Output:

- context/ai_autonomous_research/design_matrix.md.

Planning:

- Define design axes for ESACVN: color schemes, typography, navigation, search, content density, code blocks, diagrams, mobile behavior, and archive pages.

Research:

- Inspect custom CSS files in docs/assets/styles.
- Inspect override templates in .overrides.
- Verify Material customization and reference docs.

Analyze:

- Compare current visual choices against readability, maintenance cost, mobile behavior, and archive stability.

Refine:

- Create a decision matrix with keep, test, simplify, or defer decisions.
- Add follow-up jobs for risky custom scripts and theme schemes.

Completion:

- Completed on 2026-04-20.
- Output created: context/ai_autonomous_research/design_matrix.md.
- Next active job: AUR-P0-003.

### AUR-P0-003: Build the external asset and privacy map

Status: TODO.

Output:

- context/ai_autonomous_research/external_asset_privacy_map.md.

Planning:

- Identify remote JavaScript, remote fonts, image sources, and browser calls that affect privacy or offline builds.

Research:

- Inspect yml/js.yml, yml/css.yml, Material privacy plugin docs, offline plugin docs, and optimize plugin docs.

Analyze:

- Decide which assets should be local, privacy-plugin handled, release-only, or removed later by implementation.

Refine:

- Produce a safe future patch plan under context.

### AUR-P0-006: Research CodePen UI ideas for ESACVN

Status: DONE.

Output:

- context/codepen_ui_research.md.
- context/codepen_ui_research/source_register.md.
- context/codepen_ui_research/idea_matrix.md.
- context/codepen_ui_research/integration_backlog.md.

Planning:

- Collect CodePen UI patterns that can help ESACVN design while using inspiration only.

Research:

- Review official CodePen docs, CodePen product posts, individual public Pens, and CodePen Spark trend roundups.

Analyze:

- Map each idea to ESACVN, Material for MkDocs, custom ACES assets, accessibility, motion, privacy, and maintenance.

Refine:

- Create a CodePen research root, fragment folder, source register, idea matrix, and next jobs.

Completion:

- Completed on 2026-04-20.
- Next active job: AUR-P0-007.

### AUR-P0-007: Build the CodePen UI lab plan

Status: DONE.

Output:

- context/codepen_ui_research/lab_plan.md.

Planning:

- Convert the CodePen idea matrix into staged ESACVN lab experiments.

Research:

- Inspect current lab or testing pages and custom UI assets.

Analyze:

- Rank experiments by value, implementation risk, and fit with Material built-ins.

Refine:

- Define one lab page per approved UI idea and a promotion checklist.

Completion:

- Completed on 2026-04-20.
- Output created: context/codepen_ui_research/lab_plan.md.
- Next active job: AUR-P1-009.

### AUR-P0-004: Build the MkDocs feature mode plan

Status: TODO.

Output:

- context/ai_autonomous_research/build_mode_plan.md.

Planning:

- Separate local authoring, CI, release, offline, and lab builds.

Research:

- Read current plugin fragments and local yml plugin files.
- Verify Material group, offline, optimize, privacy, search, tags, and meta docs.

Analyze:

- Assign features to build modes and record required environment variables.

Refine:

- Produce a staged implementation plan with tests.

### AUR-P0-005: Build the archive navigation and search audit

Status: TODO.

Output:

- context/ai_autonomous_research/archive_navigation_search_audit.md.

Planning:

- Audit how old archive pages should be discovered across tabs, sections, breadcrumbs, search, tags, and footer links.

Research:

- Inspect mkdocs navigation files, docs tree, and Material navigation and search docs.

Analyze:

- Identify choices that help old content stay findable while keeping homepage design clean.

Refine:

- Recommend next MkDocs navigation experiments.

P1 jobs:

### AUR-P1-001: README support research packet

Status: TODO.

Output:

- context/ai_autonomous_research/readme_support_packet.md.

Goal:

- Give the user evidence and phrasing support while writing README.md, while leaving README.md untouched.

### AUR-P1-002: Visual plugin rationalization study

Status: TODO.

Output:

- context/ai_autonomous_research/visual_plugin_rationalization.md.

Goal:

- Compare Mermaid, Markmap, PlantUML, Kroki, charts, tables, and custom visual scripts for ESACVN.

### AUR-P1-003: Content metadata and taxonomy plan

Status: TODO.

Output:

- context/ai_autonomous_research/metadata_taxonomy_plan.md.

Goal:

- Decide how tags, metadata, difficulty, prerequisites, archive status, and page maturity should work.

### AUR-P1-004: Cloudflare archive deployment checklist

Status: TODO.

Output:

- context/ai_autonomous_research/cloudflare_archive_checklist.md.

Goal:

- Create a context-only checklist for old.cp4cpp.com and old-cp4cpp-com.pages.dev behavior, redirects, assets, and build output.

### AUR-P1-005: Custom CSS ownership map

Status: TODO.

Output:

- context/ai_autonomous_research/custom_css_ownership_map.md.

Goal:

- Assign every major ACES style file to a purpose, risk, test page, and future simplification path.

### AUR-P1-006: Instant navigation compatibility study

Status: TODO.

Output:

- context/ai_autonomous_research/instant_navigation_compatibility.md.

Goal:

- Check whether custom JavaScript handlers need lifecycle rebinding before instant navigation can be enabled.

### AUR-P1-007: Palette and accessibility audit

Status: TODO.

Output:

- context/ai_autonomous_research/palette_accessibility_audit.md.

Goal:

- Check each theme scheme for contrast, reduced motion, mobile readability, and consistent accent use.

### AUR-P1-008: Override template responsibility map

Status: TODO.

Output:

- context/ai_autonomous_research/override_template_map.md.

Goal:

- Map each .overrides template to the Material feature it changes, the reason it exists, and the safest future test.

### AUR-P1-009: Command palette feasibility study

Status: TODO.

Output:

- context/codepen_ui_research/command_palette_feasibility.md.

Goal:

- Decide whether an ESACVN command palette should wrap Material search, section jumps, theme switching, and focus mode.

### AUR-P1-012: Synthesize unique CodePen-inspired ESACVN ideas

Status: DONE.

Output:

- context/codepen_ui_research/unique_ideas.md.

Goal:

- Combine CodePen research into original ESACVN interface concepts for archive discovery, learning paths, source memory, and study flow.

Completion:

- Completed on 2026-04-20.
- Next active job: AUR-P1-013.

### AUR-P1-013: Unique idea scoring rubric

Status: DOING.

Output:

- context/codepen_ui_research/unique_idea_scoring.md.

Goal:

- Rank unique ideas by learning value, archive value, implementation cost, accessibility, privacy, and fit with Material.

### AUR-P1-010: Topic card and filter study

Status: TODO.

Output:

- context/codepen_ui_research/topic_card_filter_study.md.

Goal:

- Compare CSS filter tabs, searchable cards, Material tags, and generated indexes for CP4CPP topic discovery.

### AUR-P1-011: Motion and glow safety study

Status: TODO.

Output:

- context/codepen_ui_research/motion_glow_safety.md.

Goal:

- Decide which glow, cursor, scroll, and view-transition ideas are safe for a code-heavy archive.

Expansion rule:

- Each completed job should add at least three concrete follow-up jobs when it finds new design, MkDocs, archive, deployment, content, privacy, or maintenance work.
