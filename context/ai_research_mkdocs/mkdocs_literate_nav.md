# mkdocs-literate-nav

Sources:

- https://pypi.org/project/mkdocs-literate-nav/
- https://oprypin.github.io/mkdocs-literate-nav/

## What It Does

`mkdocs-literate-nav` lets authors define navigation in Markdown files such as
`SUMMARY.md` instead of writing the full nav tree in YAML.

The documentation says it works well with `section-index` and `gen-files` and
can replace `awesome-pages` in some setups.

## CP4CPP Status

Mentioned but commented out.

Install name:

```text
mkdocs-literate-nav
```

Config key:

```yaml
plugins:
  - literate-nav:
      nav_file: SUMMARY.md
```

## Practical CP4CPP Use

- author-owned section navigation
- generated API docs with clear order
- Markdown-readable navigation reviews
- large wiki sections where YAML is too far from the content

## Risks And Dependencies

- current repo already generates and joins YAML config
- it changes navigation ownership rules
- root and nested `SUMMARY.md` files need conventions
- may conflict with existing `awesome-pages` assumptions

## Decision

Keep disabled for now. Reconsider if YAML navigation becomes the main editing
friction.
