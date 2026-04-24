# AI Rule MkDocs

Context:

- ESACVN uses MkDocs and Material.
- MkDocs config is split across yml files and regenerated into mkdocs.yml.
- Main research file is context/ai_research_mkdocs.md.
- Feature jobs live in context/ai_mkdocs_feature_jobs.md.

MUST:

- MUST inspect yml source files before changing mkdocs.yml.
- MUST keep mkdocs.yml treated as generated config.
- MUST keep plugin research under context during research tasks.
- MUST verify plugin facts from primary docs.
- MUST run run.py -refresh after source YAML or generator changes.
- MUST run run.py -check after build-impacting changes.

MAY:

- MAY add MkDocs research fragments under context/ai_research_mkdocs.
- MAY create feature jobs for disabled plugins.
- MAY propose lab pages before enabling plugins.
- MAY compare Material built-ins against third-party plugins.

SHOULD:

- SHOULD prefer MkDocs and Material built-ins first.
- SHOULD stage feature work through inventory, risk register, build modes,
  quality gates, and lab policy.
- SHOULD keep Windows, MSYS Python, CI, Cloudflare Pages, and offline output in
  scope.
- SHOULD keep experimental plugins away from public docs until lab checks pass.

AVOID:

- AVOID enabling plugins because they sound useful.
- AVOID strict quality gates before old testing-page warnings are sorted.
- AVOID adding native dependency risk during routine docs work.
- AVOID duplicating diagram or export systems.

Guide:

- Read yml files.
- Read research fragments.
- Decide feature role.
- Test in lab.
- Promote after checks.

Example:

- User asks for disabled plugin use.
- Create or update context feature plan.
- Delay config patch until implementation is requested.

TOML summary:

[summary]
rule = "mkdocs"
cave = "YML source first. Research in context. Plugin need job. Build need check."

[paths]
index = "context/ai_research_mkdocs.md"
jobs = "context/ai_mkdocs_feature_jobs.md"
config_source = "yml"
generated = "mkdocs.yml"
