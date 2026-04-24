# MkDocs Feature Validation Pass

Date: 2026-04-20.

Scope: validation after enabling Material tags, adding the Feature Lab pages,
and consolidating GLightbox config.

## Checks Performed

- Reviewed source diffs for `yml/`, `docs/`, generated `mkdocs.yml`, and
  related context files.
- Checked active tag metadata in `docs/`.
- Checked generated tag output in `site/tags/index.html`.
- Checked generated Feature Lab output in `site/wiki/lab/index.html`.
- Searched for old tag placeholders.
- Searched for credential-like literals introduced by this pass.
- Re-ran project refresh and build checks after fixes.

## Issues Found

### Dormant tag listings became global listings

Finding:

- `docs/wiki/index.md` and `docs/wiki/dp/index.md` already contained
  `<!-- material/tags -->`.
- Before enabling Material tags, those comments had no visible output.
- After enabling tags, they rendered broad tag indexes.

Fix:

- Changed both directives to scoped listings.
- Changed the wiki root title from `Welcome to DP` to `Wiki`.

Files:

- `docs/wiki/index.md`
- `docs/wiki/dp/index.md`

### Feature Lab index listed as About

Finding:

- The nav label for `docs/wiki/lab/index.md` was `About`.
- Material tag listings use the navigation title, so the tags page listed the
  Feature Lab index as `About`.

Fix:

- Changed the nav label to `Feature Lab`.

File:

- `yml/toc.yml`

## Edge Cases Checked

### Allowed tags

The current allowed tag list covers all active tags in `docs/`:

- `DP`
- `Bitmask`
- `Tutorial`
- `Template`
- `UI.Lab`
- `Learning.Path`
- `Source.Memory`
- `Archive.Health`
- `Problem.Pattern`
- `Proof.Ladder`
- `Command.Cockpit`

Build behavior confirms no page uses an unapproved tag.

### Metadata merging

`docs/wiki/lab/.meta.yml` adds shared lab tags to all lab pages. Individual lab
pages add their specific tag. This is intentional and confirmed in generated
tag output.

### Navigation and links

The Feature Lab pages are generated under:

- `site/wiki/lab/index.html`
- `site/wiki/lab/source-memory/index.html`
- `site/wiki/lab/problem-pattern-cards/index.html`
- `site/wiki/lab/proof-ladder/index.html`
- `site/wiki/lab/command-cockpit/index.html`

No new missing-link warnings were created by the lab links.

### Security hygiene

The previous password-like example in a commented plugin block was replaced
with a generic placeholder. Remaining hits for `password`, `token`, and
`api_key` are documentation examples or inactive plugin comments, not active
credentials introduced by this pass.

## Residual Project Risks

These remain outside this pass:

- Old testing pages contain repeated broken links.
- Old testing pages contain unclosed Neoteroi blocks.
- `awesome-pages` reports plugin order warnings for blog and macros.
- Markmap tries to fetch remote scripts from `unpkg.com`, which fails in
  restricted or offline builds.
- `build_plantuml.render` still appears inconsistent with the plugin primary
  docs and should be validated before relying on PlantUML output.

## Decision

The current feature integration is safe to keep. The next professional cleanup
should be a separate strict-build pass focused on old testing pages, Markmap
offline behavior, and plugin order.
