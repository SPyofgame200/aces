# Rollback Matrix

| Wave | Main failure sign | First rollback move | Keep after rollback |
| --- | --- | --- | --- |
| Wave 0 | deploy guard blocks expected good output | narrow the guard rule, keep read-only mode | representative page list and explicit policy text |
| Wave 1 | feature pages lose Mermaid, Markmap, math, or tables | restore previous script include for the broken feature only | shared loader contract and page-marker audit |
| Wave 2 | layout or visual regressions after CSS changes | restore the previous CSS bundle order or bundle membership | CSS inventory and empty-file detection |
| Wave 3 | hidden QA content becomes inaccessible to maintainers | move content to lab or direct review path instead of public main nav | content classification and page budgets |
| Wave 4 | pointer or motion behavior becomes broken on supported pages | disable the new motion gate for the affected feature | reduced-motion coverage and listener fixes already proven |
| Wave 5 | custom domain, pages.dev, or preview review flow breaks | disable the canonical redirect and keep the working hostname live | explicit domain and preview policy notes |

## Rollback Rules

- revert one wave at a time
- prefer restoring feature access before restoring global loading
- keep diagnostic and guard files even if a feature patch rolls back
- never couple hosting rollback with content-governance rollback in the same move
