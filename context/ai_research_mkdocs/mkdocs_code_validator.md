# mkdocs-code-validator

Sources:

- https://oprypin.github.io/mkdocs-code-validator/
- https://pypi.org/project/mkdocs-code-validator/

## What It Does

`mkdocs-code-validator` checks Markdown code blocks against user-defined
validator commands. It requires `pymdownx.superfences` and validates code block
identifiers such as `bash`, `python`, or `cpp` through configured subprocesses.

## CP4CPP Status

Mentioned in older quality-check research, but not present in current
requirements or active config.

Install name:

```text
mkdocs-code-validator
```

Config key:

```yaml
plugins:
  - code-validator:
      identifiers:
        bash:
          validators:
            - shellcheck
```

## Practical CP4CPP Use

- Check command snippets before publishing.
- Add future C++ snippet validation rules for selected fenced blocks.
- Warn when code examples violate local style or safety constraints.

## Risks And Dependencies

- Validator commands must exist in CI.
- Running code validators can be slow and platform-specific.
- It should not execute untrusted snippets.
- It needs carefully scoped identifiers to avoid checking every code block.

## Decision

Candidate for CI after the code-example policy exists. Start with harmless
syntax or text validators, not arbitrary execution.
