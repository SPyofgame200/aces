# Material Optimize

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/optimize/

## What It Does

Material optimize processes image assets during build. It can reduce output size
for PNG and JPG files when optimization is enabled.

## CP4CPP Status

Already enabled behind CI, but actual optimization options are currently false.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - optimize:
```

## Practical CP4CPP Use

- reduce large diagram and screenshot payloads
- reduce offline zip size
- improve public page load time after content grows

## Risks And Dependencies

- image processing can slow builds
- aggressive compression can degrade educational diagrams
- asset caches can hide before/after differences
- generated images from diagrams may need separate policy

## Decision

Keep configured but inactive. Turn on only after measuring real image weight and
reviewing sample output quality.
