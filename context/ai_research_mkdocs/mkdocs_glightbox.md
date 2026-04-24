# mkdocs-glightbox

Sources:

- https://pypi.org/project/mkdocs-glightbox/
- https://blueswen.github.io/mkdocs-glightbox/

## What It Does

`mkdocs-glightbox` adds GLightbox image behavior to MkDocs pages. It wraps images
so readers can open them in a lightbox, zoom them, swipe on touch devices, and
optionally view captions.

The plugin automatically applies to images unless they are excluded, already
wrapped by links, or skipped by plugin rules.

## Current CP4CPP Config

```yaml
glightbox:
  touchNavigation: true
  loop: false
  effect: zoom
  slide_effect: slide
  width: 100%
  height: auto
  zoomable: true
  draggable: true
  skip_classes:
    - custom-skip-class-name
    - skip-glightbox
  auto_caption: true
  caption_position: bottom
```

## Findings

`skip_classes` appeared twice in the same mapping before 2026-04-20. YAML
duplicate keys are a configuration smell. Depending on the loader, the later
list may overwrite the earlier list.

Current source config uses one list:

```yaml
skip_classes:
  - custom-skip-class-name
  - skip-glightbox
```

## Good Uses

- large diagrams
- screenshots
- visual walkthroughs
- generated SVG and PNG assets that need inspection

## Risks

- automatic wrapping can change image layout or link behavior
- captions from alt text can be poor if alt text is written only for access
- image-heavy pages can become slower
- every image becomes interactive unless excluded

## Decision

Keep for diagram-heavy docs. The duplicate config has been cleaned up. Next,
define a convention: add `skip-glightbox` to icons, badges, inline images, and
purely decorative images.
