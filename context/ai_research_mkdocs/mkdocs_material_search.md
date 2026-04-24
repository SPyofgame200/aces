# Material Search

Sources:

- https://squidfunk.github.io/mkdocs-material/plugins/search/
- https://squidfunk.github.io/mkdocs-material/setup/setting-up-site-search/
- https://www.mkdocs.org/user-guide/configuration/#plugins

## What It Does

Material search builds a client-side search index and gives readers instant
search inside the generated site. MkDocs only enables `search` automatically
when no `plugins` section exists, so this repo correctly lists `search`
explicitly.

## CP4CPP Status

Already enabled.

Install source:

```text
mkdocs-material
```

Config key:

```yaml
plugins:
  - search:
```

## Practical CP4CPP Use

- finding topics across a large wiki
- searching code-like tokens, tags, problem names, and concepts
- supporting offline study when combined with Material offline behavior

## Risks And Dependencies

- large docs create larger client-side search indexes
- generated, hidden, and testing pages can pollute results
- privacy-sensitive content should not be shipped into the index
- tokenizer settings should be tested with C++ symbols and CP notation

## Decision

Keep enabled. Use `exclude-search` or page metadata to keep testing and private
draft-like pages out of results.
