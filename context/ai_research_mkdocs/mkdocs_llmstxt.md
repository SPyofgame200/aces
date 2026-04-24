# mkdocs-llmstxt

Sources:

- https://pypi.org/project/mkdocs-llmstxt/

## What It Does

`mkdocs-llmstxt` generates `/llms.txt` and optionally a full text output for
LLM-facing documentation use. It can include selected sections and globbed page
sets.

The plugin converts built HTML back into Markdown so generated content,
snippets, macros, and API docs can be represented in the text output.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-llmstxt
```

Config key:

```yaml
plugins:
  - llmstxt:
```

## Practical CP4CPP Use

- machine-readable index for CP4CPP docs
- curated learning sections for LLM tools
- full text bundle for selected stable docs

## Risks And Dependencies

- requires accurate `site_url` or `base_url`
- full output can become huge
- generated Markdown from HTML may need cleanup rules
- should not include drafts, tests, or private notes

## Decision

Candidate after content structure stabilizes. Start with a curated `llms.txt`,
not full-site output.
