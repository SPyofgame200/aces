# mkdocs-material-mark-as-read

Sources:

- https://pypi.org/project/mkdocs-material-mark-as-read/

## What It Does

`mkdocs-material-mark-as-read` adds reading-progress controls to Material for
MkDocs pages. Readers can mark pages as read or unread, which is useful for
long documentation sites where people return over many sessions.

## Current CP4CPP Config

```yaml
mark-as-read:
  read_icon: simple-ticktick
  updated_icon: fontawesome-solid-circle-exclamation
  include:
    - /wiki/.*
  exclude:
    - /
    - /blog/.*
  texts:
    mark_as_read: Danh dau da doc
    mark_as_unread: Danh dau chua doc
    read_tooltip: Da doc
    updated_tooltip: Da cap nhat
```

The actual local config uses Vietnamese text with accents. This fragment keeps
the example ASCII-only.

## Good Uses

- long wiki pages
- learning paths
- review plans
- pages that are revisited after contests or study sessions

## Risks

- depends on browser storage
- path changes can reset or confuse read state
- reader progress is local to the device/browser
- icon names must exist in the active icon set
- privacy/cookie messaging should match the storage behavior

## Decision

Good fit for CP4CPP if the site becomes a long-term learning wiki. Keep scoped
to `/wiki/` and avoid adding it to blog or landing pages.
