# mkdocs-ask-ai

Sources:

- https://pypi.org/project/mkdocs-ask-ai/

## What It Does

`mkdocs-ask-ai` adds LLM-facing documentation outputs and reader UI. It can
generate `llms.txt`, serve Markdown URLs, and add a page menu for copying or
opening content in external assistant tools.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-ask-ai
```

Config key:

```yaml
plugins:
  - ask-ai:
```

## Practical CP4CPP Use

- direct Markdown access for docs pages
- generated LLM index files
- visitor copy actions for page content

## Risks And Dependencies

- adds reader-facing LLM UI before CP4CPP needs it
- external assistant links are product and privacy decisions
- extra UI can distract from educational reading
- overlaps with simpler `mkdocs-llmstxt`

## Decision

Reject for now. If CP4CPP wants LLM-readable output, evaluate
`mkdocs-llmstxt` first because it is narrower.
