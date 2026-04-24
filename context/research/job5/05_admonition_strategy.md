# Admonition CSS Strategy

## Current State

ESACVN has 35 custom admonition CSS files configured globally in `yml/css.yml`.

Measured total:

- 35 files.
- 69,837 bytes.

Largest files:

- `tyrpese.css`: 4,744 bytes.
- `stdval.css`: 3,985 bytes.
- `filepy.css`: 3,920 bytes.
- `override.css`: 3,679 bytes.
- `stdlog.css`: 3,676 bytes.
- `spinbubble.css`: 3,029 bytes.
- `stdinp.css`: 2,812 bytes.

Current source marker evidence:

- Many custom types appear in exactly 1 Markdown file.
- `tyrpese` has no `!!! tyrpese` source marker in the current search.

## Problem

The problem is request shape more than raw byte count.

Every normal generated page currently receives the custom admonition stylesheet list. This means pages with no custom admonitions still carry many stylesheet links.

## Preferred First Implementation

Create one maintained bundle:

- `assets/admonitions/aces-admonitions.css`

Then replace the 35 individual `extra_css` entries with the single bundle after validation.

Reasoning:

- Reduces request count.
- Keeps every current custom admonition type available.
- Avoids per-page source-detection risk.
- Keeps the first implementation easy to rollback.
- Avoids breaking older content that uses rare admonition types.

## Possible Bundle Order

Preserve current `yml/css.yml` order unless there is a documented cascade reason to change it:

- `tyrpese.css`
- `checkpoint.css`
- `complexity-time.css`
- `complexity-space.css`
- `code.css`
- `database.css`
- `filecpp.css`
- `filepy.css`
- `idea.css`
- `identify.css`
- `init.css`
- `iterative.css`
- `overkill.css`
- `overlord.css`
- `overmind.css`
- `override.css`
- `plugin.css`
- `recursive.css`
- `redirect.css`
- `redirects.css`
- `result.css`
- `search.css`
- `spinarch.css`
- `spinarrow.css`
- `spinbubble.css`
- `spinspiral.css`
- `stdbug.css`
- `stderr.css`
- `stdinp.css`
- `stdlog.css`
- `stdout.css`
- `stdval.css`
- `upload.css`
- `user.css`
- `users.css`

## Later Per-Page Loading Candidate

Per-page admonition loading should wait until:

- source scanning can identify every Markdown admonition type;
- generated HTML validation can verify every `admonition` class;
- a fallback bundle exists for unknown types;
- direct navigation and internal navigation both load needed CSS;
- testing pages cover every custom admonition.

## Validation Plan

Before bundle:

- Record current screenshots of the admonition testing page.
- Record current stylesheet count.
- Record current generated classes for every custom admonition.

After bundle:

- Verify the stylesheet count drops.
- Verify every custom admonition still renders.
- Verify `mkdocs build` succeeds.
- Verify no 404 exists for the bundle.
- Verify old individual files can remain in source without being linked, or move them to a source-only folder in a later cleanup.

## Edge Cases

- Some custom admonition CSS may rely on order.
- `override.css` may intentionally override earlier files.
- Some file names such as `redirect.css` and `redirects.css` are easy to confuse.
- A missing icon or pseudo-element may only appear in one rare block type.
- A custom admonition can be referenced through included Markdown, not only top-level source files.

## Rejected For Now

Deleting rare admonition CSS:

- Rejected because custom educational callouts are part of the writing system.

Per-type dynamic CSS:

- Rejected for the next implementation because it adds scanner complexity before the easy request-count win.

Inlining all admonition CSS:

- Rejected because it would duplicate CSS across pages and increase HTML size.
