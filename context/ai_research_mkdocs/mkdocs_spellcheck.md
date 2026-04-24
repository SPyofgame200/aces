# mkdocs-spellcheck

Sources:

- https://pawamoy.github.io/mkdocs-spellcheck/
- https://pypi.org/project/mkdocs-spellcheck/

## What It Does

`mkdocs-spellcheck` checks spelling in rendered MkDocs HTML. It supports
`codespell` and `symspellpy` backends, known-word lists, code ignoring, file
skips, and strict-only behavior.

The primary docs state that the project is in maintenance mode.

## CP4CPP Status

Referenced in older research notes, but not present in current requirements or
active config.

Install name:

```text
mkdocs-spellcheck[codespell]
```

Config key:

```yaml
plugins:
  - spellcheck:
      strict_only: true
      ignore_code: true
      known_words: known_words.txt
```

## Practical CP4CPP Use

- Catch accidental English typos in public pages.
- Enforce a project glossary after the writing system matures.
- Run only in release checks, not local authoring.

## Risks And Dependencies

- Maintenance mode means it should not become a hard dependency too early.
- CP content has many names, code terms, Vietnamese terms, and abbreviations.
- A weak dictionary will create too many false positives.

## Decision

Candidate for release checks only. Build a project dictionary first, then test
on a small section before using it in CI.
