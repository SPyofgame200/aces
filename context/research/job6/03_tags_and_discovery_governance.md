# Tags And Discovery Governance

## Current Tag Configuration

Material tags are enabled in `yml/plugins_website.yml`.

Current active settings:

- `tags_hierarchy: true`.
- `tags_hierarchy_separator: .`.
- `tags_allowed` is enabled.
- `listings_toc: true`.

Current allowed tags:

- `DP`.
- `Bitmask`.
- `Tutorial`.
- `Template`.
- `UI.Lab`.
- `Learning.Path`.
- `Source.Memory`.
- `Archive.Health`.
- `Problem.Pattern`.
- `Proof.Ladder`.
- `Command.Cockpit`.

## Current Tag Usage

Source pages with `tags:` metadata:

- `docs/wiki/lab/command-cockpit.md`
- `docs/wiki/lab/source-memory.md`
- `docs/wiki/lab/index.md`
- `docs/wiki/lab/problem-pattern-cards.md`
- `docs/wiki/lab/proof-ladder.md`
- `docs/wiki/dp/dp_bitmask/dp_bitmask.md`
- `docs/wiki/dp/dp_sos/dp_sos.md`

Count:

- 7 source Markdown files.

Generated tags output:

- `site/tags/index.html`: 58,610 bytes.
- `docs/tags.md`: 99 bytes.
- `docs/tags.md` contains `<!-- material/tags -->`.
- `docs/wiki/index.md` contains `<!-- material/tags { scope: true } -->`.

Search index:

- 48 section documents have tag data.

## What The Sources Mean

Material tags scan page metadata and create inverted tag listings.

`tags_allowed` is useful because it stops accidental tag drift. This is the right default for ESACVN because the project uses tags as a controlled discovery system, not casual labels.

Scoped listings let pages show tags only within a subsection. ESACVN already uses a scoped tag listing on `docs/wiki/index.md`.

## Governance Decision

Keep tags strict.

Tags should represent:

- stable learning concepts;
- page type;
- maintenance state;
- lab feature family;
- source or archive role.

Tags should not represent:

- every synonym;
- every problem name;
- temporary implementation tasks;
- author mood;
- nav sections that already exist.

## Recommended Tag Families

Learning concepts:

- `DP`.
- `Bitmask`.
- Future examples: `Graph`, `Math`, `String`, `Greedy`.

Page type:

- `Tutorial`.
- `Template`.
- Future examples: `Reference`, `Editorial`, `Checklist`.

Lab and system:

- `UI.Lab`.
- `Learning.Path`.
- `Source.Memory`.
- `Problem.Pattern`.
- `Proof.Ladder`.
- `Command.Cockpit`.

Maintenance:

- `Archive.Health`.
- Future examples: `Needs.Review`, `Legacy`, `Stable`.

## Expansion Rules

Before adding a new tag:

- Define the tag meaning in a tag contract.
- Add it to `tags_allowed`.
- Apply it to at least two candidate pages or explain why it is intentionally single-use.
- Check the generated tags page.
- Check that the tag does not duplicate a nav section.

Before tagging a page:

- Confirm the page is public or lab.
- Avoid tagging raw testing pages.
- Use one concept tag and one page-type tag when possible.
- Use maintenance tags only when they guide real future work.

## Budget

Current state:

- 11 allowed tags.
- 7 tagged source files.

Next phase budget:

- Keep allowed tags under 25.
- Keep tag additions in batches of 5 or fewer.
- Require a short reason for each new tag.

Validation:

- Build should fail on unapproved tags through `tags_allowed`.
- Tags page should stay under 150 KB in the next phase.
- Tag search results should point to useful public or lab pages, not raw tests.
