# mike

Sources:

- https://pypi.org/project/mike/
- https://github.com/jimporter/mike

## What It Does

`mike` deploys multiple built versions of a MkDocs site to a Git branch. It is a
deployment utility with an optional MkDocs plugin for version selectors and
version-specific URLs.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mike
```

Config key:

```yaml
plugins:
  - mike
```

## Practical CP4CPP Use

- preserve old docs snapshots
- publish stable releases and active development docs
- avoid rebuilding old versions with newer plugin stacks

## Risks And Dependencies

- optimized for Git branch deployment such as `gh-pages`
- CP4CPP appears to target Cloudflare Pages workflows
- versioned docs add URL and redirect policy
- old content can become a maintenance burden

## Decision

Candidate only if CP4CPP starts publishing release-versioned docs. Not needed
for a living wiki with one canonical version.
