# Neoteroi MkDocs Plugins

Sources:

- https://www.neoteroi.dev/mkdocs-plugins/
- https://www.neoteroi.dev/mkdocs-plugins/timeline/
- https://www.neoteroi.dev/mkdocs-plugins/cards/

## What It Provides

`neoteroi-mkdocs` includes Markdown extensions and plugins for richer content.
The docs list cards, timeline, gantt, OpenAPI docs, spantable, and contribs.

Current CP4CPP config uses:

- `neoteroi.timeline`
- `neoteroi.cards`
- `neoteroi.spantable`
- `neoteroi.projects`

## Good Uses

Cards:

- navigation landing pages
- curated topic clusters
- project or nav overview pages

Timeline:

- roadmap
- historical project failure notes
- learning progression overview

Spantable:

- complex tables that need `colspan` or `rowspan`

Projects:

- project showcases if CP4CPP documents subprojects

## Risk

Cards can turn documentation into visual clutter if overused. Timeline and
project cards should explain structure, not decorate pages.

## Decision

Keep Neoteroi as an authoring tool for overview pages. Do not use it in core
algorithm explanations unless it improves reading.
