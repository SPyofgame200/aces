# mkdocs-autorefs

Sources:

- https://mkdocstrings.github.io/autorefs/

## What It Does

`mkdocs-autorefs` provides cross-reference links by identifier instead of
requiring authors to know page paths.

## Why It Matters

MkDocs normal links are path-based. In a large docs tree, moving pages can break
relative links. Autorefs lets authors use reference-style links to known
headings or API objects.

## CP4CPP Use

Good fit:

- long-lived concept references
- algorithm names
- API objects documented by mkdocstrings
- frequently moved pages
- deep docs structures where relative paths are annoying

## Risk

Ambiguous titles and repeated headings can make references unclear.

Best practice:

- use stable explicit anchors for important concepts
- avoid repeated generic headings like `Overview` as global references
- prefer concept IDs for canonical CP topics

## Decision

Keep `autorefs`, but define naming rules for canonical anchors before the docs
tree becomes large.
