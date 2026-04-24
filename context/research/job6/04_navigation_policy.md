# Navigation Policy

## Current Navigation Features

Current Material navigation features include:

- `navigation.tabs`.
- `navigation.sections`.
- `navigation.expand`.
- `navigation.path`.
- `navigation.prune`.
- `navigation.indexes`.
- `navigation.tracking`.
- `navigation.tooltips`.
- `navigation.footer`.
- `navigation.top`.
- `toc.follow`.

Important source finding:

- Material docs say `navigation.prune` is incompatible with `navigation.expand`.

Local evidence:

- Both flags appear in `mkdocs.yml`.
- Generated HTML shows `md-nav__item--pruned`, so pruning appears active in generated output.

Interpretation:

- The config carries a conflict even if the current generated output chooses a workable behavior.
- A later implementation should choose the desired behavior explicitly and compare generated HTML size.

## Current Public Nav Shape

Top-level nav:

- Home.
- Blog.
- Tyrpese.
- Wiki.

Wiki sections:

- About.
- Special.
- Dynamic Programming.
- Feature Lab.
- Testing Prototype.
- Test Navigation.

Testing Prototype has 14 internal entries.

Test Navigation has placeholder external Google links.

## Navigation Risks

P1: Testing Prototype in public nav

- Testing pages dominate generated HTML and are not stable public content.
- Their presence in public nav makes them look like supported documentation.

P1: placeholder external links

- Test Navigation links point to Google.
- This weakens public trust and should not ship as normal navigation.

P1: prune and expand conflict

- The source docs mark the flags as incompatible.
- This can confuse future agents and maintainers.

P2: omitted files ignored

- `yml/validation.yml` sets `omitted_files: ignore`.
- This reduces warning signal when content moves out of nav.

## Proposed Navigation Classes

Public learning nav:

- Stable learning paths.
- Main wiki sections.
- Curated tutorials.
- Useful references.

Curated lab nav:

- Feature Lab overview.
- UI or pedagogy prototypes with explicit purpose.
- Pages that still help readers understand what is being tested.

Maintenance nav:

- Internal QA pages.
- Stress fixtures.
- Empty pages.
- Backup tests.
- Should stay outside public nav.

External nav:

- Only real project destinations.
- No placeholder links.

## Later Implementation Order

1. Remove placeholder Test Navigation links or move them into an internal test file.
2. Move raw Testing Prototype pages out of public nav.
3. Promote useful testing pages into Feature Lab after cleanup.
4. Decide whether `navigation.prune` or `navigation.expand` is the real policy.
5. If performance wins matter more, keep `navigation.prune` and remove `navigation.expand`.
6. If always-expanded sidebars matter more, remove `navigation.prune` and accept larger HTML.
7. Raise omitted-file validation only after `not_in_nav` or exclusion policy is explicit.

## Validation

Before nav changes:

- Count sitemap URLs.
- Count generated HTML total bytes.
- Count nav links from generated home page and representative wiki page.
- Capture desktop and mobile navigation screenshots.

After nav changes:

- Verify top-level tabs still work.
- Verify section index pages still work.
- Verify Feature Lab remains discoverable.
- Verify removed testing pages have an alternate access path if maintainers need them.
- Verify generated HTML total changes are recorded.
- Verify `mkdocs build --strict` behavior is understood before changing validation.
