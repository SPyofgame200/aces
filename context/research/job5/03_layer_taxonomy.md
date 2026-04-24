# CSS Layer Taxonomy

## Purpose

This taxonomy is a loading and ownership plan. It is not only a CSS cascade-layer plan.

The word layer in this job means:

- what should load globally;
- what should load by feature;
- what should load only in lab or testing pages;
- what should be archived;
- what should be validated together.

CSS `@layer` can help preserve cascade order later, but it should be introduced only when consolidating files or lowering specificity becomes necessary.

## Base Layer

Base CSS is allowed on every normal page.

Candidates:

- Material main stylesheet.
- Material palette stylesheet.
- font stylesheet or self-hosted font policy.
- `aces.css`.
- `aces-fonts.css`.
- `aces-iconify.css` if icon rendering is a normal site behavior.
- `aces-scrollbar.css` if global scrollbar styling remains intentional.
- `aces-permalink.css` if heading link behavior remains global.
- `css/mark-as-read-button.css` if the partial appears on every page.

Validation:

- Home page layout remains stable.
- Typical wiki page layout remains stable.
- Mobile header, sidebar, table of contents, code blocks, and search remain styled.

## Shared Vendor Layer

Shared vendor CSS is plugin or library CSS that may be global only if the plugin output is common.

Candidates:

- `_markdown_exec_pyodide.css`.
- `_markdown_exec_ansi.css`.
- `_mkdocstrings.css`.
- `glightbox.min.css`.
- `tippy.css`.
- `neoteroi.css`.

Decision pressure:

- Markdown Exec and mkdocstrings may be needed by setup or reference pages, but they should be checked against actual generated output.
- GLightbox is useful for image pages, but the current home page link suggests it may be broad.
- Neoteroi is currently rare by local source marker search and should be treated as testing or feature CSS until proven broad.

## Feature Layer

Feature CSS should load when the page contains the feature or belongs to a known feature group.

Candidates:

- `aces-comparify.css`.
- `aces-containify.css`.
- `aces-markmapify.css`.
- `aces-sliderify.css`.
- `aces-splitify.css`.
- `direction-aware.css`.
- `heart-beat.css`.
- `progress-bar.css` if only tied to a feature.

Validation:

- Feature marker scanner finds source usage.
- Generated HTML contains expected classes or data attributes.
- Browser check confirms no flash of unstyled feature UI.
- Instant navigation remains safe if later enabled.

## Admonition Layer

Admonition CSS is currently split into 35 globally linked files.

Preferred first step:

- Consolidate into one `aces-admonitions.css` bundle.

Reason:

- Consolidation preserves feature availability.
- It reduces request count.
- It avoids the risk of missing an admonition type on a page.

Future step:

- Per-page admonition CSS can be considered after source scanning and generated HTML validation are reliable.

## Lab Layer

Lab CSS should be available to experimental pages while staying away from normal public pages.

Candidates:

- `aces-lab.css`.
- `aces-sliderify.css`.
- `aces-splitify.css`.
- `direction-aware.css`.
- Neoteroi testing CSS if Neoteroi remains a test-only feature.

Validation:

- Lab pages continue to render.
- Public pages lose lab-only links.
- Search and nav behavior stays unchanged.

## Archive Layer

Archive CSS is retained only as source context or removed from copied asset paths.

Candidates:

- `direction-aware-backup.css`.
- `scrollbar-backup.css`.
- Empty configured CSS after confirmed unused.
- Old feature CSS with no source marker and no roadmap owner.

Validation:

- Archive files are either outside copied static paths or documented with a destination.
- Generated output does not contain backup files unless intentionally published.

## Page-Specific Layer

Page-specific CSS is the highest complexity option.

Use it only when:

- a feature is heavy;
- source detection is reliable;
- the feature appears on a small page set;
- visual validation covers direct navigation and internal navigation.

Likely candidates:

- Direction-aware demos.
- Comparify examples.
- Splitify or sliderify pages.
- Neoteroi component tests.
- Lab pages.

## Cascade Layer Notes

If `@layer` is used later, declare layer order once at the top of a consolidated CSS entry:

```css
@layer aces-base, aces-components, aces-admonitions, aces-features, aces-lab;
```

Risks:

- Unlayered CSS outranks layered normal declarations.
- `!important` declarations have special layer behavior.
- Moving existing CSS into layers can change outcomes even when selectors and declarations stay the same.

Rule:

- Use `@layer` for maintainability after a visual baseline exists, not as the first performance action.
