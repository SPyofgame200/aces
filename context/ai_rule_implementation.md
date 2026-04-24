# AI Rule Implementation

Context:

- Implementation means changing repo behavior, config, CI, deployment, or docs.
- The user gives explicit permission for implementation.
- ESACVN currently builds through run.py.

MUST:

- MUST confirm the request is implementation work.
- MUST inspect current files before patching.
- MUST use apply_patch for manual edits.
- MUST keep generated files aligned through run.py when needed.
- MUST run relevant checks after behavior changes.
- MUST preserve unrelated user changes.

MAY:

- MAY modify config after the user asks for setup or implementation.
- MAY run python run.py -refresh after YAML or Cloudflare generator changes.
- MAY run python run.py -check after build or deploy changes.
- MAY request approval for network, credentials, deployment, or risky commands.

SHOULD:

- SHOULD keep patches narrow.
- SHOULD update tests when generator behavior changes.
- SHOULD update context notes when implementation changes project facts.
- SHOULD include remaining warnings in the final report.

AVOID:

- AVOID editing README.md during research-only tasks.
- AVOID changing deployment targets by implication.
- AVOID deleting files that the user may still need.
- AVOID treating generated output as source of truth.

Guide:

- Source files drive generated files.
- Run refresh after source config changes.
- Run check after build-impacting changes.
- Report warnings that remain.

Example:

- Cloudflare config changes in py/cloudflare_config.py.
- Run run.py -refresh.
- Verify wrangler.toml, docs/_headers, and docs/_redirects.

TOML summary:

[summary]
rule = "implementation"
cave = "User ask build. Read file. Patch source. Refresh. Check."

[commands]
refresh = ".\\.venv\\bin\\python.exe run.py -refresh"
check = ".\\.venv\\bin\\python.exe run.py -check"
