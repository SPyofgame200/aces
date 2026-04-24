# AI Rule Research

Context:

- Research work belongs under context.
- Reusable multi-step research belongs under context/research.
- User shorthand `./content` means context/research for research artifacts in ESACVN.
- Autonomous research queue is context/ai_autonomous_research.md.
- MkDocs research entry point is context/ai_mkdocs_feature_jobs.md.
- MkDocs research index is context/ai_research_mkdocs.md.
- Prompt archive is context/trash.md.

MUST:

- MUST keep research-only output under context.
- MUST use context/research for new multi-step research tracks.
- MUST treat `./content` as context/research when the task is research-only.
- MUST separate facts from recommendations.
- MUST use primary sources for current package, API, and hosting facts.
- MUST record source links for web-backed claims.
- MUST mark assumptions clearly.
- MUST use context/ai_autonomous_research.md when the user asks for own research jobs.

MAY:

- MAY create research fragments.
- MAY create checklists, risk registers, and decision matrices.
- MAY update research indexes after adding fragments.
- MAY use web search for current technical facts.
- MAY expand autonomous jobs into variants and combinations.

SHOULD:

- SHOULD make research reusable for later agents.
- SHOULD include next jobs when research finds gaps.
- SHOULD reject weak options with reasons.
- SHOULD prefer stable official docs over random posts.
- SHOULD update research progress after each autonomous iteration.

AVOID:

- AVOID claiming latest facts from memory.
- AVOID copying credential-like strings.
- AVOID raw chat dumps when a compact archive works better.
- AVOID research that loses the ESACVN goal.

Guide:

- Define scope.
- Read local context.
- Verify current facts.
- Compare choices.
- Write durable output.
- Add next jobs.

Example:

- User asks for more MkDocs plugins.
- Read ai_mkdocs_feature_jobs.md and ai_research_mkdocs.md.
- Add fragments and jobs under context.

Example:

- User asks to continue performance research.
- Read context/research/job_context.md.
- Add the next job under context/research.

Example:

- User asks for own research while busy.
- Read ai_autonomous_research.md.
- Execute one queued job and update progress.

TOML summary:

[summary]
rule = "research"
cave = "Research live in context. Facts need source. Choice need reason."

[default_paths]
research_root = "context/research"
mkdocs_jobs = "context/ai_mkdocs_feature_jobs.md"
mkdocs_index = "context/ai_research_mkdocs.md"
autonomous = "context/ai_autonomous_research.md"
archive = "context/trash.md"
