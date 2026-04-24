# Material Offline

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/offline/

## What It Does

Material offline adjusts output so the built site can work better from local
files or downloadable bundles. The main value is making search usable when the
site is distributed as static files.

## CP4CPP Status

Already enabled behind an environment flag.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - offline:
      enabled: !ENV [OFFLINE, false]
```

## Practical CP4CPP Use

- classroom bundles
- local study packs
- archived snapshots
- weak-network environments

## Risks And Dependencies

- external JavaScript, MathJax, diagrams, comments, and CDN assets can still
  break offline expectations
- offline output should be tested as a built directory, not only through
  `mkdocs serve`
- Cloudflare Pages production builds and offline builds may need different
  environment flags

## Decision

Keep env-gated. Only advertise offline support after testing search, math,
diagrams, images, and zipped output with `OFFLINE=true`.
