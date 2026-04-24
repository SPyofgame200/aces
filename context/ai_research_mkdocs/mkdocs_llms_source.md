# mkdocs-llms-source

Sources:

- https://pypi.org/project/mkdocs-llms-source/

## What It Does

`mkdocs-llms-source` generates LLM-facing outputs from source Markdown:

- `/llms.txt`
- `/llms-full.txt`
- per-page Markdown files served alongside HTML paths

Its project description says it derives sections from MkDocs navigation and
uses source Markdown instead of converting rendered HTML back to Markdown.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-llms-source
```

Config key:

```yaml
plugins:
  - llms-source:
      full_output: true
      markdown_urls: true
```

## Practical CP4CPP Use

- Publish a machine-readable CP4CPP documentation map.
- Make stable docs easier to reuse in tutors, study tools, and local assistants.
- Keep generated LLM text closer to the author source than HTML-to-Markdown
  converters.

## Risks And Dependencies

- The plugin is very new in 2026, so long-term maintenance is not proven.
- Full output may be too large for a serious CP knowledge base.
- Drafts, testing pages, and old archive pages must be excluded.
- Source Markdown may contain snippets or macros that are less useful before
  render-time expansion.

## Decision

Candidate for a controlled experiment. Prefer a small curated section first,
not whole-site output. Compare against `mkdocs-llmstxt` before enabling.
