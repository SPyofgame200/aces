# Material Built-in Projects Plugin

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/projects/
- https://squidfunk.github.io/mkdocs-material/setup/building-an-optimized-site/

## What It Does

The Material `projects` plugin builds multiple nested MkDocs projects together
and previews them as one site. It was designed for large projects, examples, and
basic multi-language structures.

Material documentation now marks this plugin as deprecated and says known
issues will not be fixed.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - projects
```

## Practical CP4CPP Use

Possible use cases:

- split old ESACVN archive, current CP4CPP docs, and experiments into separate
  projects
- isolate language variants
- test future multi-project structure before moving content

## Risks And Dependencies

- Deprecated by Material documentation.
- Can create separate search indexes and sitemaps.
- Adds substantial structure cost before CP4CPP has stable content boundaries.
- Not needed for the current old archive deployment.

## Decision

Reject for now. Use ordinary MkDocs structure, `.meta.yml`, tags, and explicit
nav files first. Reconsider only if the project later becomes truly
multi-project and accepts the maintenance risk.
